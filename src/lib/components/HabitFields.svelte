<script lang="ts" module>
	import type { Habit } from '#lib/types.js';

	export type HabitFieldValues = Required<Omit<Habit, 'id'>>;

	export const trimFields = (fields: HabitFieldValues): HabitFieldValues => ({
		title: fields.title.trim(),
		category: fields.category.trim(),
		description: fields.description.trim(),
		color: fields.color
	});
</script>

<script lang="ts">
	import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import * as Field from '#lib/components/ui/field/index.js';
	import { DEFAULT_COLOR } from '#lib/types.js';

	let { fields = $bindable() }: { fields: HabitFieldValues } = $props();
	const id = $props.id();
</script>

<Field.Group>
	<Field.Field>
		<Field.Label for="{id}-title">Title</Field.Label>
		<Input id="{id}-title" bind:value={fields.title} required />
	</Field.Field>
	<Field.Field>
		<Field.Label for="{id}-category">Category</Field.Label>
		<Input id="{id}-category" bind:value={fields.category} />
	</Field.Field>
	<Field.Field>
		<Field.Label for="{id}-description">Description</Field.Label>
		<Input id="{id}-description" bind:value={fields.description} />
	</Field.Field>
	<Field.Field>
		<Field.Label for="{id}-color">Color</Field.Label>
		<div class="flex gap-2">
			<Input id="{id}-color" type="color" class="w-16 p-1" bind:value={fields.color} />
			<Button
				variant="ghost"
				size="icon"
				aria-label="Reset color"
				disabled={fields.color === DEFAULT_COLOR}
				onclick={() => (fields.color = DEFAULT_COLOR)}
			>
				<RotateCcwIcon />
			</Button>
		</div>
	</Field.Field>
</Field.Group>
