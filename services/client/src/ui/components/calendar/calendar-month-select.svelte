<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    onchange,
    ...restProps
  }: WithoutChildrenOrChild<CalendarPrimitive.MonthSelectProps> = $props();
</script>

<span
  class={cn(
    'calendar-select relative inline-flex rounded-field transition-colors hover:bg-default focus-within:ring-focus focus-within:ring-2',
    className,
  )}
>
  <CalendarPrimitive.MonthSelect
    bind:ref
    class="absolute inset-0 opacity-0"
    {...restProps}
  >
    {#snippet child({ props, monthItems, selectedMonthItem })}
      <select {...props} {value} {onchange}>
        {#each monthItems as monthItem (monthItem.value)}
          <option
            value={monthItem.value}
            selected={value !== undefined
              ? monthItem.value === value
              : monthItem.value === selectedMonthItem.value}
          >
            {monthItem.label}
          </option>
        {/each}
      </select>
      <span
        class="text-foreground flex h-7 select-none items-center gap-1 rounded-field pr-1 pl-2 text-sm font-medium"
        aria-hidden="true"
      >
        {monthItems.find((item) => item.value === value)?.label ||
          selectedMonthItem.label}
        <ChevronDownIcon class="text-foreground-muted size-4 shrink-0" />
      </span>
    {/snippet}
  </CalendarPrimitive.MonthSelect>
</span>
