<script lang="ts">
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { Button } from '#lib/components/ui/button/index.js';

	interface Props {
		year: number;
		month: number;
	}

	let { year = $bindable(), month = $bindable() }: Props = $props();

	const label = $derived(
		new Date(year, month).toLocaleDateString('en', { month: 'long', year: 'numeric' })
	);

	function shiftMonth(offset: number) {
		const date = new Date(year, month + offset);
		year = date.getFullYear();
		month = date.getMonth();
	}
</script>

<div class="flex items-center gap-2">
	<Button variant="outline" size="icon" aria-label="Previous month" onclick={() => shiftMonth(-1)}>
		<ChevronLeftIcon />
	</Button>
	<span class="w-36 text-center font-medium" aria-live="polite">{label}</span>
	<Button variant="outline" size="icon" aria-label="Next month" onclick={() => shiftMonth(1)}>
		<ChevronRightIcon />
	</Button>
</div>
