<script lang="ts">
	import { Checkbox } from '#lib/components/ui/checkbox/index.js';
	import { showError } from '#lib/errors.js';
	import { createAchievement, deleteAchievements } from '#lib/habits.js';
	import { getUid } from '#lib/session.svelte.js';
	import { DEFAULT_COLOR, type Achievement, type Habit } from '#lib/types.js';

	interface Props {
		habit: Habit;
		year: number;
		month: number;
		day: number;
		/** Achievements of that day, undefined while loading */
		achievements: Achievement[] | undefined;
	}

	let { habit, year, month, day, achievements }: Props = $props();

	const uid = getUid();
	const date = $derived(new Date(year, month, day).toLocaleDateString('en', { dateStyle: 'long' }));

	async function setAchieved(achieved: boolean) {
		try {
			if (achieved) await createAchievement(uid, habit.id, year, month, day);
			else await deleteAchievements(uid, habit.id, achievements ?? []);
		} catch (error) {
			showError(error);
		}
	}
</script>

<!-- No tick, only the color of the habit. The enlarged click area (after) would overlap other days -->
<Checkbox
	aria-label="{habit.title}, {date}"
	class="mx-auto size-6 rounded-md border-ring bg-background after:hidden [&_svg]:hidden"
	style="--primary: {habit.color || DEFAULT_COLOR}"
	disabled={!achievements}
	bind:checked={() => !!achievements?.length, setAchieved}
/>
