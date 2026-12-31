<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Card from '#lib/components/ui/card/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { showError } from '#lib/errors.js';

	interface Props {
		title: string;
		/** Whether to choose a new password, which must then be confirmed */
		newPassword?: boolean;
		/** The root layout redirects to the habits once this has logged the user in */
		authenticate: (email: string, password: string) => Promise<unknown>;
		footer?: Snippet;
	}

	let { title, newPassword = false, authenticate, footer }: Props = $props();

	const id = $props.id();
	const autocomplete = $derived(newPassword ? 'new-password' : 'current-password');
	let email = $state('');
	let password = $state('');
	let passwordConfirm = $state('');
	let loading = $state(false);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (loading) return;
		if (newPassword && password !== passwordConfirm) {
			showError('Passwords do not match');
			return;
		}
		loading = true;
		try {
			await authenticate(email, password);
		} catch (error) {
			showError(error);
		} finally {
			loading = false;
		}
	}
</script>

<Card.Root class="mx-auto w-full max-w-sm">
	<Card.Header>
		<Card.Title><h1>{title}</h1></Card.Title>
	</Card.Header>
	<Card.Content>
		<form onsubmit={submit}>
			<Field.Group>
				<Field.Field>
					<Field.Label for="{id}-email">E-mail</Field.Label>
					<Input id="{id}-email" type="email" autocomplete="email" bind:value={email} required />
				</Field.Field>
				<Field.Field>
					<Field.Label for="{id}-password">Password</Field.Label>
					<Input id="{id}-password" type="password" {autocomplete} bind:value={password} required />
				</Field.Field>
				{#if newPassword}
					<Field.Field>
						<Field.Label for="{id}-confirm">Confirm password</Field.Label>
						<Input
							id="{id}-confirm"
							type="password"
							{autocomplete}
							bind:value={passwordConfirm}
							required
						/>
					</Field.Field>
				{/if}
				<Button type="submit" disabled={loading}>{title}</Button>
			</Field.Group>
		</form>
	</Card.Content>
	{#if footer}
		<Card.Footer class="text-sm text-muted-foreground">
			<p>{@render footer()}</p>
		</Card.Footer>
	{/if}
</Card.Root>
