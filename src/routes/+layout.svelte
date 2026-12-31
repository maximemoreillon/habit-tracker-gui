<script lang="ts">
	import './layout.css';
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import { signOut } from 'firebase/auth';
	import { ModeWatcher } from 'mode-watcher';
	import { goto } from '$app/navigation';
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Toaster } from '#lib/components/ui/sonner/index.js';
	import { Spinner } from '#lib/components/ui/spinner/index.js';
	import { showError } from '#lib/errors.js';
	import { auth } from '#lib/firebase.js';
	import { session } from '#lib/session.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const user = $derived(session.user);
	const needsUser = $derived(!!page.route.id?.startsWith('/habits'));
	const needsNoUser = $derived(!!page.route.id?.startsWith('/(auth)'));

	$effect(() => {
		if (user === null && needsUser)
			goto(resolve('/(auth)/login'), { replace: true }).catch(showError);
		if (user && needsNoUser) goto(resolve('/habits'), { replace: true }).catch(showError);
	});

	async function logout() {
		try {
			await signOut(auth);
		} catch (error) {
			showError(error);
		}
	}
</script>

<ModeWatcher />
<Toaster />

<header class="border-b">
	<div class="mx-auto flex h-14 max-w-7xl items-center gap-2 px-4">
		<a href={resolve('/habits')} class="mr-auto flex items-center gap-2 font-semibold">
			<img
				src={asset('logo.png')}
				alt=""
				class="size-9 motion-safe:animate-[spin_60s_linear_infinite]"
			/>
			Habit tracker
		</a>
		{#if user}
			<span class="hidden text-sm text-muted-foreground sm:inline">{user.email}</span>
			<Button variant="outline" onclick={logout}><LogOutIcon /> Logout</Button>
		{:else if user === null}
			<Button variant="outline" href={resolve('/(auth)/login')}>Login</Button>
		{/if}
	</div>
</header>

<main class="mx-auto max-w-7xl px-4 py-6">
	{#if user === undefined || (needsUser && !user) || (needsNoUser && user)}
		<Spinner class="mx-auto size-8" />
	{:else}
		{#key user?.uid}
			{@render children()}
		{/key}
	{/if}
</main>
