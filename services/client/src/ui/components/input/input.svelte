<script lang="ts">
  import { inputVariants } from '@heroui/styles/components/input';

  import type {
    HTMLInputAttributes,
    HTMLInputTypeAttribute,
  } from 'svelte/elements';

  import { type WithElementRef, cn } from '@slink/utils/ui/index.js';

  type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

  type Props = WithElementRef<
    Omit<HTMLInputAttributes, 'type'> &
      (
        | { type: 'file'; files?: FileList }
        | { type?: InputType; files?: undefined }
      )
  >;

  let {
    ref = $bindable(null),
    value = $bindable(),
    type,
    files = $bindable(),
    class: className,
    ...restProps
  }: Props = $props();

  // HeroUI styles key on data-invalid, so bridge aria-invalid to it.
  const invalid = $derived(
    restProps['aria-invalid'] === true || restProps['aria-invalid'] === 'true',
  );

  const fieldClass = $derived(
    cn(
      inputVariants(),
      'w-full min-w-0',
      type === 'file' &&
        'file:mr-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground',
      className,
    ),
  );
</script>

{#if type === 'file'}
  <input
    bind:this={ref}
    data-slot="input"
    data-invalid={invalid ? 'true' : undefined}
    class={fieldClass}
    type="file"
    bind:files
    bind:value
    {...restProps}
  />
{:else}
  <input
    bind:this={ref}
    data-slot="input"
    data-invalid={invalid ? 'true' : undefined}
    class={fieldClass}
    {type}
    bind:value
    {...restProps}
  />
{/if}
