<script lang="ts">
	import PlusIcon from '@lucide/svelte/icons/plus';
	import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
	import * as Dialog from '#lib/components/ui/dialog/index.js';
	import { showError } from '#lib/errors.js';
	import { createHabit } from '#lib/habits.js';
	import { getUid } from '#lib/session.svelte.js';
	import { DEFAULT_COLOR } from '#lib/types.js';
	import HabitFields, { trimFields } from './HabitFields.svelte';

	const uid = getUid();
	const emptyFields = () => ({ title: '', category: '', description: '', color: DEFAULT_COLOR });
	let open = $state(false);
	let saving = $state(false);
	let fields = $state(emptyFields());

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (saving || !fields.title.trim()) return;
		saving = true;
		try {
			await createHabit(uid, trimFields(fields));
			open = false;
			fields = emptyFields();
		} catch (error) {
			showError(error);
		} finally {
			saving = false;
		}
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger class={buttonVariants()}>
		<PlusIcon /> New habit
	</Dialog.Trigger>
	<Dialog.Content>
		<form onsubmit={submit} class="grid gap-6">
			<Dialog.Header>
				<Dialog.Title>New habit</Dialog.Title>
				<Dialog.Description>What would you like to keep track of?</Dialog.Description>
			</Dialog.Header>
			<HabitFields bind:fields />
			<Dialog.Footer>
				<Button type="submit" disabled={saving || !fields.title.trim()}>Create</Button>
			</Dialog.Footer>
		</form>
	</Dialog.Content>
</Dialog.Root>
