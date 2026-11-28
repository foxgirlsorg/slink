<script lang="ts">
  import { calendarVariants } from '@heroui/styles/components/calendar';
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    // Legacy prop kept for API compatibility. HeroUI draws every calendar nav button the same way.
    variant: _variant,
    ...restProps
  }: CalendarPrimitive.NextButtonProps & {
    variant?: string;
  } = $props();

  const nav = calendarVariants();
</script>

{#snippet Fallback()}
  <ChevronRightIcon class={nav.navButtonIcon()} />
{/snippet}

<CalendarPrimitive.NextButton
  bind:ref
  class={cn(nav.navButton(), 'select-none', className)}
  children={children || Fallback}
  {...restProps}
/>
