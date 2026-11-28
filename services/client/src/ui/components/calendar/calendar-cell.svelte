<script lang="ts">
  import { calendarVariants } from '@heroui/styles/components/calendar';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CalendarPrimitive.CellProps = $props();

  const cellClass = calendarVariants().cell();

  // bits-ui sets empty data-* flags. HeroUI's calendar CSS matches data-*="true" on the cell.
  const flag = (props: Record<string, unknown>, key: string) =>
    props[key] === undefined ? undefined : 'true';
</script>

<CalendarPrimitive.Cell bind:ref {...restProps}>
  {#snippet child({ props, ...snippetProps })}
    <td
      {...props}
      class={cn(cellClass, 'p-0 text-center', className)}
      data-today={flag(props, 'data-today')}
      data-selected={flag(props, 'data-selected')}
      data-outside-month={flag(props, 'data-outside-month')}
      data-disabled={flag(props, 'data-disabled')}
      data-unavailable={flag(props, 'data-unavailable')}
    >
      {@render children?.(snippetProps)}
    </td>
  {/snippet}
</CalendarPrimitive.Cell>
