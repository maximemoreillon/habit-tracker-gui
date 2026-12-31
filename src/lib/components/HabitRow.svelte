<script lang="ts">
	import { resolve } from '$app/paths';
	import * as Table from '#lib/components/ui/table/index.js';
	import { getMonthDays, isToday } from '#lib/dates.js';
	import { watchAchievements } from '#lib/habits.js';
	import { getUid } from '#lib/session.svelte.js';
	import type { Achievement, Habit } from '#lib/types.js';
	import AchievementCheckbox from './AchievementCheckbox.svelte';

	interface Props {
		habit: Habit;
		year: number;
		month: number;
		showTitle: boolean;
	}

	let { habit, year, month, showTitle }: Props = $props();

	const uid = getUid();
	const habitId = $derived(habit.id);
	let achievements = $state.raw<Map<number, Achievement[]>>();

	$effect(() => {
		// Do not show the achievements of the previous month while loading
		achievements = undefined;
		return watchAchievements(uid, habitId, year, month, (result) => {
			achievements = result;
		});
	});
</script>

<Table.Row>
	{#if showTitle}
		<Table.Head scope="row" class="sticky left-0 z-10 max-w-40 truncate bg-background sm:max-w-64">
			<a
				href={resolve('/habits/[id]', { id: habit.id })}
				title={habit.title}
				class="underline-offset-4 hover:underline"
			>
				{habit.title}
			</a>
		</Table.Head>
	{/if}
	{#each getMonthDays(year, month) as day (day)}
		<Table.Cell class={['p-1', isToday(year, month, day) && 'bg-primary/15']}>
			<AchievementCheckbox
				{habit}
				{year}
				{month}
				{day}
				achievements={achievements && (achievements.get(day) ?? [])}
			/>
		</Table.Cell>
	{/each}
</Table.Row>
