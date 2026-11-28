<script lang="ts">
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.DayProps = $props();
</script>

<!-- The state colors live on the cell (td, HeroUI .calendar__cell). The day only carries focus. -->
<CalendarPrimitive.Day
  bind:ref
  class={cn(
    'flex size-full select-none items-center justify-center rounded-3xl outline-none',
    'focus-visible:ring-focus focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    className,
  )}
  {...restProps}
/>
