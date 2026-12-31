import { FirebaseError } from 'firebase/app';
import { toast } from 'svelte-sonner';

const messages: Record<string, string> = {
	'auth/email-already-in-use': 'An account already exists for this e-mail',
	'auth/invalid-credential': 'Wrong e-mail or password',
	'auth/invalid-email': 'Invalid e-mail',
	'auth/network-request-failed': 'Network error, please try again',
	'auth/too-many-requests': 'Too many attempts, please try again later',
	'auth/user-disabled': 'This account has been disabled',
	'auth/user-not-found': 'Wrong e-mail or password',
	'auth/weak-password': 'Password must be at least 6 characters',
	'auth/wrong-password': 'Wrong e-mail or password',
	'permission-denied': 'You do not have access to this data',
	unavailable: 'The server cannot be reached, please check your connection'
};

export function showError(error: unknown) {
	console.error(error);
	const known = error instanceof FirebaseError ? messages[error.code] : undefined;
	toast.error(known ?? (error instanceof Error ? error.message : String(error)));
}
