<script lang="ts">
  import { calendarVariants } from '@heroui/styles/components/calendar';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.GridProps = $props();
</script>

<CalendarPrimitive.Grid
  bind:ref
  class={cn(calendarVariants().grid(), 'mt-4 gap-y-1', className)}
  {...restProps}
/>
