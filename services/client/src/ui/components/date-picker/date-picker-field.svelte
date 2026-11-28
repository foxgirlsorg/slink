<script lang="ts">
  import type { Snippet } from 'svelte';

  import { cn } from '@slink/utils/ui/index.js';

  import DatePicker from './date-picker.svelte';

  interface Props {
    value?: Date | null;
    label?: string;
    placeholder?: string;
    error?: string;
    disabled?: boolean;
    leftIcon?: Snippet<[]>;
    class?: string;
    id?: string;
    name?: string;
    required?: boolean;
  }

  let {
    value = $bindable(),
    label,
    placeholder = 'Select a date',
    error = undefined,
    disabled = false,
    leftIcon,
    class: classNameProp = '',
    id,
    name,
    required = false,
    ...restProps
  }: Props = $props();
</script>

<div class="flex min-w-0 flex-col gap-2">
  {#if label}
    <label for={id} class="text-foreground block text-sm font-medium">
      {label}
      {#if required}
        <span class="text-danger ml-1">*</span>
      {/if}
    </label>
  {/if}

  <DatePicker
    bind:value
    {placeholder}
    {disabled}
    {id}
    {name}
    {leftIcon}
    class={cn('min-w-0', classNameProp)}
    aria-describedby={error ? `${id}-error` : undefined}
    aria-invalid={!!error}
    {...restProps}
  />

  {#if error}
    <p id={error ? `${id}-error` : undefined} class="text-danger text-sm">
      {error}
    </p>
  {/if}
</div>
