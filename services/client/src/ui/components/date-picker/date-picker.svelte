<script lang="ts">
  import { calendarVariants } from '@heroui/styles/components/calendar';
  import { dateInputGroupVariants } from '@heroui/styles/components/date-input-group';
  import { datePickerVariants } from '@heroui/styles/components/date-picker';
  import {
    DateFormatter,
    getLocalTimeZone,
    parseDate,
    today,
  } from '@internationalized/date';
  import type { DateValue } from '@internationalized/date';
  import {
    Popover,
    PopoverContent,
    PopoverTrigger,
  } from '@slink/ui/components/popover';
  import { DatePicker as DatePickerPrimitive } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { getLocale } from '#lib/utils/date.svelte.js';
  import Icon from '@iconify/svelte';

  import { cn } from '@slink/utils/ui/index.js';

  import * as Calendar from '../calendar/index.js';

  interface Props {
    value?: Date | null;
    placeholder?: string;
    disabled?: boolean;
    class?: string;
    id?: string;
    name?: string;
    'aria-describedby'?: string;
    'aria-invalid'?: boolean;
    leftIcon?: Snippet<[]>;
  }

  let {
    value = $bindable(),
    placeholder = 'Pick a date',
    disabled = false,
    class: className,
    id,
    name,
    'aria-describedby': ariaDescribedby,
    'aria-invalid': ariaInvalid,
    leftIcon,
    ...restProps
  }: Props = $props();

  const toDateValue = (d: Date | null | undefined): DateValue | undefined => {
    if (!d) {
      return undefined;
    }

    const pad = (n: number) => String(n).padStart(2, '0');
    return parseDate(
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    );
  };

  const sameCalendarDay = (
    a: DateValue | undefined,
    b: DateValue | undefined,
  ): boolean => {
    if (!a && !b) {
      return true;
    }

    if (!a || !b) {
      return false;
    }

    return a.compare(b) === 0;
  };

  let open = $state(false);
  let calendarValue: DateValue | undefined = $state(toDateValue(value));

  $effect(() => {
    const next = toDateValue(value);

    if (!sameCalendarDay(next, calendarValue)) {
      calendarValue = next;
    }
  });

  const handleValueChange = (next: DateValue | undefined): void => {
    value = next ? new Date(next.year, next.month - 1, next.day) : null;
    open = false;
  };

  const locale = $derived(getLocale());
  const df = $derived(
    new DateFormatter(locale, {
      dateStyle: 'medium',
    }),
  );

  const minValue = today(getLocalTimeZone());

  const picker = datePickerVariants();
  const inputGroup = dateInputGroupVariants({
    variant: 'primary',
    fullWidth: true,
  });
  const calendar = calendarVariants();
</script>

<Popover bind:open>
  <PopoverTrigger class="block w-full min-w-0">
    <button
      type="button"
      class={cn(
        picker.trigger(),
        inputGroup.base(),
        'h-auto min-h-9 w-full min-w-0 justify-start gap-2 px-3 py-1.5 text-left font-normal',
        'cursor-pointer disabled:cursor-not-allowed',
        className,
      )}
      data-invalid={ariaInvalid ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
      {disabled}
      {id}
      aria-describedby={ariaDescribedby}
      {...restProps}
    >
      <span class={cn(inputGroup.prefix(), 'text-foreground-muted')}>
        {#if leftIcon}
          {@render leftIcon()}
        {:else}
          <Icon icon="lucide:calendar" class="size-4" />
        {/if}
      </span>
      <span
        class={cn(
          'min-w-0 flex-1 truncate text-sm',
          calendarValue ? 'text-foreground' : 'text-foreground-muted',
        )}
      >
        {calendarValue
          ? df.format(calendarValue.toDate(getLocalTimeZone()))
          : placeholder}
      </span>
      <span class={cn(picker.triggerIndicator(), 'text-foreground-muted')}>
        <Icon icon="lucide:chevron-down" class="size-4" />
      </span>
    </button>
  </PopoverTrigger>
  <PopoverContent
    class={cn(picker.popover(), 'w-auto max-w-full')}
    align="start"
  >
    <DatePickerPrimitive.Root
      bind:value={calendarValue}
      weekdayFormat="short"
      fixedWeeks={true}
      {disabled}
      {minValue}
      {locale}
      onValueChange={handleValueChange}
    >
      <DatePickerPrimitive.Calendar class={calendar.base()}>
        {#snippet children({ months, weekdays })}
          <DatePickerPrimitive.Header class={calendar.header()}>
            <DatePickerPrimitive.PrevButton class={calendar.navButton()}>
              <Icon
                icon="lucide:chevron-left"
                class={calendar.navButtonIcon()}
              />
            </DatePickerPrimitive.PrevButton>
            <DatePickerPrimitive.Heading class={calendar.heading()} />
            <DatePickerPrimitive.NextButton class={calendar.navButton()}>
              <Icon
                icon="lucide:chevron-right"
                class={calendar.navButtonIcon()}
              />
            </DatePickerPrimitive.NextButton>
          </DatePickerPrimitive.Header>

          {#each months as month (month.value)}
            <DatePickerPrimitive.Grid class={calendar.grid()}>
              <DatePickerPrimitive.GridHead class={calendar.gridHeader()}>
                <DatePickerPrimitive.GridRow class={calendar.gridRow()}>
                  {#each weekdays as day (day)}
                    <Calendar.HeadCell>
                      <div>{day.slice(0, 2)}</div>
                    </Calendar.HeadCell>
                  {/each}
                </DatePickerPrimitive.GridRow>
              </DatePickerPrimitive.GridHead>
              <DatePickerPrimitive.GridBody class={calendar.gridBody()}>
                {#each month.weeks as weekDates (weekDates)}
                  <DatePickerPrimitive.GridRow class={calendar.gridRow()}>
                    {#each weekDates as date (date)}
                      <Calendar.Cell {date} month={month.value}>
                        <Calendar.Day />
                      </Calendar.Cell>
                    {/each}
                  </DatePickerPrimitive.GridRow>
                {/each}
              </DatePickerPrimitive.GridBody>
            </DatePickerPrimitive.Grid>
          {/each}
        {/snippet}
      </DatePickerPrimitive.Calendar>
    </DatePickerPrimitive.Root>
  </PopoverContent>
</Popover>

{#if name}
  <input type="hidden" {name} value={value?.toISOString() ?? ''} />
{/if}
