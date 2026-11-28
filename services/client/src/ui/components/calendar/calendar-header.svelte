<script lang="ts">
  import { calendarVariants } from '@heroui/styles/components/calendar';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.HeaderProps = $props();
</script>

<!-- Side padding keeps the caption clear of the absolute nav buttons (see calendar-nav). -->
<CalendarPrimitive.Header
  bind:ref
  class={cn(calendarVariants().header(), 'h-6 px-8 pb-0', className)}
  {...restProps}
/>
