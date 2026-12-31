import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from './firebase.js';

// undefined: not known yet, null: logged out
let user = $state.raw<User | null | undefined>(undefined);

onAuthStateChanged(auth, (newUser) => {
	user = newUser;
});

export const session = {
	get user() {
		return user;
	}
};

/** For components that the root layout only renders when a user is logged in */
export function getUid(): string {
	if (!auth.currentUser) throw new Error('Not logged in');
	return auth.currentUser.uid;
}
