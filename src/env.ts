import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	ALLOW_REGISTRATION: {
		description: 'Whether new users can register: "true" or "false" (default). Set at build time.',
		public: true,
		static: true,
		schema: (value) => {
			if (value && value !== 'true' && value !== 'false') {
				throw new Error('expected "true" or "false"');
			}
			return value === 'true';
		}
	}
});
