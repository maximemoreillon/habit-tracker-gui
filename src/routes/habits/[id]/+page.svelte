<script lang="ts">
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';
	import { toast } from 'svelte-sonner';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import HabitFields, { trimFields } from '#lib/components/HabitFields.svelte';
	import HabitsTable from '#lib/components/HabitsTable.svelte';
	import MonthSelector from '#lib/components/MonthSelector.svelte';
	import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
	import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
	import { showError } from '#lib/errors.js';
	import { deleteHabit, getHabit, updateHabit } from '#lib/habits.js';
	import { getUid } from '#lib/session.svelte.js';
	import { DEFAULT_COLOR, type Habit } from '#lib/types.js';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();

	const uid = getUid();
	const getFields = (habit?: Habit | null) => ({
		title: habit?.title ?? '',
		category: habit?.category ?? '',
		description: habit?.description ?? '',
		color: habit?.color || DEFAULT_COLOR
	});

	// undefined: loading, null: not found
	let habit = $state.raw<Habit | null>();
	let fields = $state(getFields());
	let busy = $state(false);
	let year = $state(new Date().getFullYear());
	let month = $state(new Date().getMonth());

	$effect(() => {
		let cancelled = false;
		habit = undefined;
		getHabit(uid, params.id)
			.then((result) => {
				if (cancelled) return;
				habit = result;
				fields = getFields(result);
			})
			.catch(showError);
		return () => {
			cancelled = true;
		};
	});

	async function save(event: SubmitEvent) {
		event.preventDefault();
		if (busy || !habit || !fields.title.trim()) return;
		busy = true;
		try {
			const updated = { id: habit.id, ...trimFields(fields) };
			await updateHabit(uid, updated);
			habit = updated;
			toast.success('Habit updated');
		} catch (error) {
			showError(error);
		} finally {
			busy = false;
		}
	}

	async function remove() {
		if (busy || !habit) return;
		busy = true;
		try {
			await deleteHabit(uid, habit.id);
			toast.success('Habit deleted');
			await goto(resolve('/habits'), { replace: true });
		} catch (error) {
			showError(error);
		} finally {
			busy = false;
		}
	}
</script>

{#if habit === undefined}
	<Spinner class="mx-auto size-8" />
{:else if habit === null}
	<p>
		This habit does not exist. <a href={resolve('/habits')} class="underline">Back to habits</a>
	</p>
{:else}
	<div class="grid gap-6">
		<Button variant="ghost" href={resolve('/habits')} class="justify-self-start">
			<ArrowLeftIcon /> My habits
		</Button>

		<h1 class="text-2xl font-semibold break-words">{habit.title}</h1>

		<form onsubmit={save} class="grid max-w-md gap-4">
			<HabitFields bind:fields />
			<div class="flex gap-2">
				<Button type="submit" disabled={busy || !fields.title.trim()}>Save</Button>
				<AlertDialog.Root>
					<AlertDialog.Trigger class={buttonVariants({ variant: 'destructive' })} disabled={busy}>
						Delete
					</AlertDialog.Trigger>
					<AlertDialog.Content>
						<AlertDialog.Header>
							<AlertDialog.Title>Delete this habit?</AlertDialog.Title>
							<AlertDialog.Description>
								The habit and all of its achievements will be permanently deleted.
							</AlertDialog.Description>
						</AlertDialog.Header>
						<AlertDialog.Footer>
							<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
							<AlertDialog.Action variant="destructive" onclick={remove}>Delete</AlertDialog.Action>
						</AlertDialog.Footer>
					</AlertDialog.Content>
				</AlertDialog.Root>
			</div>
		</form>

		<h2 class="text-lg font-semibold">Achievements</h2>
		<MonthSelector bind:year bind:month />
		<HabitsTable habits={[habit]} {year} {month} showTitles={false} categorize={false} />
	</div>
{/if}
