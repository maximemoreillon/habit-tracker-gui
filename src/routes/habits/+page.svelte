<script lang="ts">
	import HabitsTable from '#lib/components/HabitsTable.svelte';
	import MonthSelector from '#lib/components/MonthSelector.svelte';
	import NewHabitDialog from '#lib/components/NewHabitDialog.svelte';
	import * as Empty from '#lib/components/ui/empty/index.js';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
	import { watchHabits } from '#lib/habits.js';
	import { getUid } from '#lib/session.svelte.js';
	import type { Habit } from '#lib/types.js';

	const uid = getUid();
	let habits = $state.raw<Habit[]>();
	let year = $state(new Date().getFullYear());
	let month = $state(new Date().getMonth());

	$effect(() =>
		watchHabits(uid, (result) => {
			habits = result;
		})
	);
</script>

<div class="grid gap-6">
	<div class="flex items-center justify-between">
		<h1 class="text-2xl font-semibold">My habits</h1>
		<NewHabitDialog />
	</div>

	<MonthSelector bind:year bind:month />

	{#if !habits}
		<Spinner class="mx-auto size-8" />
	{:else if habits.length}
		<HabitsTable {habits} {year} {month} />
	{:else}
		<Empty.Root>
			<Empty.Header>
				<Empty.Title>No habits yet</Empty.Title>
				<Empty.Description>Create one to get started.</Empty.Description>
			</Empty.Header>
		</Empty.Root>
	{/if}
</div>
