<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import { Calendar as CalendarPrimitive } from 'bits-ui';

  import { type WithoutChildrenOrChild, cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    ...restProps
  }: WithoutChildrenOrChild<CalendarPrimitive.YearSelectProps> = $props();
</script>

<span
  class={cn(
    'calendar-select relative inline-flex rounded-field transition-colors hover:bg-default focus-within:ring-focus focus-within:ring-2',
    className,
  )}
>
  <CalendarPrimitive.YearSelect
    bind:ref
    class="absolute inset-0 opacity-0"
    {...restProps}
  >
    {#snippet child({ props, yearItems, selectedYearItem })}
      <select {...props} {value}>
        {#each yearItems as yearItem (yearItem.value)}
          <option
            value={yearItem.value}
            selected={value !== undefined
              ? yearItem.value === value
              : yearItem.value === selectedYearItem.value}
          >
            {yearItem.label}
          </option>
        {/each}
      </select>
      <span
        class="text-foreground flex h-7 select-none items-center gap-1 rounded-field pr-1 pl-2 text-sm font-medium"
        aria-hidden="true"
      >
        {yearItems.find((item) => item.value === value)?.label ||
          selectedYearItem.label}
        <ChevronDownIcon class="text-foreground-muted size-4 shrink-0" />
      </span>
    {/snippet}
  </CalendarPrimitive.YearSelect>
</span>
