<script lang="ts">
	import { signInWithEmailAndPassword } from 'firebase/auth';
	import { ALLOW_REGISTRATION } from '$app/env/public';
	import { resolve } from '$app/paths';
	import AuthForm from '#lib/components/AuthForm.svelte';
	import { auth } from '#lib/firebase.js';
</script>

{#snippet registerLink()}
	No account yet? <a href={resolve('/(auth)/register')} class="underline">Register</a>
{/snippet}

<AuthForm
	title="Login"
	footer={ALLOW_REGISTRATION ? registerLink : undefined}
	authenticate={(email, password) => signInWithEmailAndPassword(auth, email, password)}
/>
