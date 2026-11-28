<script lang="ts">
  import { calendarVariants } from '@heroui/styles/components/calendar';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.HeadCellProps = $props();
</script>

<CalendarPrimitive.HeadCell
  bind:ref
  class={cn(calendarVariants().headerCell(), 'p-0', className)}
  {...restProps}
/>
