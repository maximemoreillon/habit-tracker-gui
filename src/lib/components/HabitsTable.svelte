<script lang="ts">
	import * as Table from '#lib/components/ui/table/index.js';
	import { getMonthDays, isToday } from '#lib/dates.js';
	import type { Habit } from '#lib/types.js';
	import HabitRow from './HabitRow.svelte';

	interface Props {
		habits: Habit[];
		year: number;
		month: number;
		showTitles?: boolean;
		categorize?: boolean;
	}

	let { habits, year, month, showTitles = true, categorize = true }: Props = $props();

	const days = $derived(getMonthDays(year, month));

	// Sorted by name, with uncategorized habits last. A single unnamed group if there are no categories
	const groups = $derived.by(() => {
		if (!categorize || !habits.some(({ category }) => category)) return [{ name: '', habits }];
		return [...Map.groupBy(habits, ({ category }) => category || '')]
			.sort(([a], [b]) => (a && b ? a.localeCompare(b) : a ? -1 : 1))
			.map(([category, habits]) => ({ name: category || 'Uncategorized', habits }));
	});

	let table = $state<HTMLTableElement | null>(null);

	// Scroll to the current day
	$effect(() => {
		const container = table?.parentElement;
		if (!container) return;
		const today = days.some((day) => isToday(year, month, day))
			? container.querySelector<HTMLElement>('[aria-current=date]')
			: null;
		container.scrollLeft = today ? today.offsetLeft - container.clientWidth / 2 : 0;
	});

	const getWeekday = (day: number) =>
		new Date(year, month, day).toLocaleDateString('en', { weekday: 'short' });
</script>

<div class="overflow-hidden rounded-lg border">
	<Table.Root bind:ref={table}>
		<Table.Header>
			<Table.Row>
				{#if showTitles}
					<Table.Head class="sticky left-0 z-10 bg-background">Habit</Table.Head>
				{/if}
				{#each days as day (day)}
					<Table.Head
						aria-current={isToday(year, month, day) ? 'date' : undefined}
						class={[
							'min-w-8 px-0 text-center',
							isToday(year, month, day) && 'bg-primary text-primary-foreground'
						]}
					>
						{day}
						<div class="text-xs font-normal">{getWeekday(day)}</div>
					</Table.Head>
				{/each}
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each groups as group (group.name)}
				{#if group.name}
					<Table.Row>
						<Table.Head scope="rowgroup" colspan={days.length + 1} class="text-muted-foreground">
							<span class="sticky left-2">{group.name}</span>
						</Table.Head>
					</Table.Row>
				{/if}
				{#each group.habits as habit (habit.id)}
					<HabitRow {habit} {year} {month} showTitle={showTitles} />
				{/each}
			{/each}
		</Table.Body>
	</Table.Root>
</div>
