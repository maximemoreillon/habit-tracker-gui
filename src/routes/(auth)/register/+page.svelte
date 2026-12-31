<script lang="ts">
	import { createUserWithEmailAndPassword } from 'firebase/auth';
	import { ALLOW_REGISTRATION } from '$app/env/public';
	import { resolve } from '$app/paths';
	import AuthForm from '#lib/components/AuthForm.svelte';
	import { auth } from '#lib/firebase.js';
</script>

{#if ALLOW_REGISTRATION}
	<AuthForm
		title="Register"
		newPassword
		authenticate={(email, password) => createUserWithEmailAndPassword(auth, email, password)}
	>
		{#snippet footer()}
			Already have an account? <a href={resolve('/(auth)/login')} class="underline">Login</a>
		{/snippet}
	</AuthForm>
{:else}
	<p>
		Registration is disabled. <a href={resolve('/(auth)/login')} class="underline">Back to login</a>
	</p>
{/if}
