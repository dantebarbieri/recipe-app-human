import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	RECIPE_DATA_DIR: { schema: (value) => value }
});
