import {
	addDoc,
	collection,
	deleteDoc,
	doc,
	getDoc,
	getDocs,
	onSnapshot,
	query,
	setDoc,
	Timestamp,
	updateDoc,
	where,
	writeBatch,
	type Unsubscribe
} from 'firebase/firestore';
import { auth, firestore } from './firebase.js';
import { showError } from './errors.js';
import type { Achievement, Habit } from './types.js';

const MAX_BATCH_SIZE = 500;

const habitsRef = (uid: string) => collection(firestore, 'users', uid, 'habits');
const habitRef = (uid: string, habitId: string) => doc(habitsRef(uid), habitId);
const achievementsRef = (uid: string, habitId: string) =>
	collection(habitRef(uid, habitId), 'achievements');

function onListenError(error: unknown) {
	// Listeners get rejected while logging out, which is expected
	if (auth.currentUser) showError(error);
}

export function watchHabits(uid: string, callback: (habits: Habit[]) => void): Unsubscribe {
	return onSnapshot(
		habitsRef(uid),
		({ docs }) => {
			const habits = docs.map((doc) => ({ ...doc.data(), id: doc.id }) as Habit);
			callback(habits.sort((a, b) => a.title.localeCompare(b.title)));
		},
		onListenError
	);
}

export async function getHabit(uid: string, habitId: string): Promise<Habit | null> {
	const snapshot = await getDoc(habitRef(uid, habitId));
	return snapshot.exists() ? ({ ...snapshot.data(), id: snapshot.id } as Habit) : null;
}

export async function createHabit(uid: string, habit: Omit<Habit, 'id'>) {
	await addDoc(habitsRef(uid), habit);
}

export async function updateHabit(uid: string, { id, ...fields }: Habit) {
	await updateDoc(habitRef(uid, id), fields);
}

export async function deleteHabit(uid: string, habitId: string) {
	// Firestore does not delete subcollections along with their parent document
	const { docs } = await getDocs(achievementsRef(uid, habitId));
	for (let i = 0; i < docs.length; i += MAX_BATCH_SIZE) {
		const batch = writeBatch(firestore);
		for (const { ref } of docs.slice(i, i + MAX_BATCH_SIZE)) batch.delete(ref);
		await batch.commit();
	}
	await deleteDoc(habitRef(uid, habitId));
}

/** Calls back with the achievements of a month, grouped by day of the month */
export function watchAchievements(
	uid: string,
	habitId: string,
	year: number,
	month: number,
	callback: (achievements: Map<number, Achievement[]>) => void
): Unsubscribe {
	const monthQuery = query(
		achievementsRef(uid, habitId),
		where('time', '>=', Timestamp.fromDate(new Date(year, month, 1))),
		where('time', '<', Timestamp.fromDate(new Date(year, month + 1, 1)))
	);

	return onSnapshot(
		monthQuery,
		({ docs }) => {
			const achievements = docs.map((doc) => ({ ...doc.data(), id: doc.id }) as Achievement);
			callback(Map.groupBy(achievements, ({ time }) => time.toDate().getDate()));
		},
		onListenError
	);
}

export async function createAchievement(
	uid: string,
	habitId: string,
	year: number,
	month: number,
	day: number
) {
	// One ID per day, so that a day cannot be achieved twice
	const pad = (value: number) => String(value).padStart(2, '0');
	const id = `${year}-${pad(month + 1)}-${pad(day)}`;
	// Noon rather than midnight, so that small timezone changes do not shift the day
	const time = Timestamp.fromDate(new Date(year, month, day, 12));
	await setDoc(doc(achievementsRef(uid, habitId), id), { time });
}

export async function deleteAchievements(
	uid: string,
	habitId: string,
	achievements: Achievement[]
) {
	await Promise.all(
		achievements.map(({ id }) => deleteDoc(doc(achievementsRef(uid, habitId), id)))
	);
}
