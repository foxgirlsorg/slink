<script lang="ts">
  import { comboBoxVariants } from '@heroui/styles/components/combo-box';
  import { inputVariants } from '@heroui/styles/components/input';
  import { listboxItemVariants } from '@heroui/styles/components/list-box-item';
  import CheckIcon from '@lucide/svelte/icons/check';
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
  import LoaderCircleIcon from '@lucide/svelte/icons/loader-circle';
  import XIcon from '@lucide/svelte/icons/x';
  import { Combobox } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import { cn } from '@slink/utils/ui/index.js';

  export type ComboboxItem = {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
  };

  interface Props {
    items: ComboboxItem[];
    value?: string;
    placeholder?: string;
    onValueChange?: (value: string) => void;
    onSearch?: (query: string) => void;
    loading?: boolean;
    class?: string;
    disabled?: boolean;
    error?: string;
    emptyMessage?: string;
    clearable?: boolean;
    itemRenderer?: Snippet<[{ item: ComboboxItem; selected: boolean }]>;
    size?: 'sm' | 'md' | 'lg';
  }

  let {
    items,
    value = $bindable(),
    placeholder = 'Search...',
    onValueChange,
    onSearch,
    loading = false,
    class: className,
    disabled = false,
    error,
    emptyMessage = 'No items found.',
    clearable = true,
    itemRenderer,
    size = 'md',
  }: Props = $props();

  const combo = comboBoxVariants({ fullWidth: true });
  const option = listboxItemVariants({ variant: 'default' });

  const sizeClass = {
    sm: 'h-8 py-1 text-xs',
    md: 'h-9 text-sm',
    lg: 'h-11 px-4 text-base',
  } as const;

  let searchValue = $state('');

  const filteredItems = $derived.by(() => {
    if (onSearch || !searchValue) return items;

    const query = searchValue.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query),
    );
  });

  const handleSearchInput = (query: string) => {
    searchValue = query;

    if (onSearch) {
      onSearch(query);
    }
  };

  const selectedItem = $derived(
    value ? items.find((item) => item.value === value) : null,
  );

  const handleSelect = (itemValue: string) => {
    value = itemValue;
    onValueChange?.(itemValue);
  };

  const handleClear = (e: Event) => {
    e.stopPropagation();
    value = '';
    searchValue = '';
    onValueChange?.('');
  };

  const handleOpenChange = (open: boolean) => {
    if (open) {
      if (onSearch && items.length === 0) {
        onSearch(searchValue);
      }
    } else {
      searchValue = selectedItem?.label || '';
    }
  };
</script>

<div class={cn(combo.base(), 'relative', className)}>
  <Combobox.Root
    type="single"
    {value}
    inputValue={searchValue}
    onValueChange={(newValue: string | undefined) => {
      if (newValue) {
        handleSelect(newValue);
      }
    }}
    onOpenChange={handleOpenChange}
    {disabled}
  >
    <div class={combo.inputGroup()}>
      <Combobox.Input
        data-slot="input"
        data-invalid={error ? 'true' : undefined}
        oninput={(e) => handleSearchInput(e.currentTarget.value)}
        {placeholder}
        data-size={size}
        class={cn(
          inputVariants({ fullWidth: true }),
          'min-w-0 pe-10',
          sizeClass[size],
        )}
      />
      <div
        class="absolute end-2 top-1/2 flex -translate-y-1/2 items-center gap-1"
      >
        {#if selectedItem && clearable}
          <button
            type="button"
            onclick={handleClear}
            class="cursor-pointer rounded-md p-0.5 text-foreground-muted transition-colors hover:bg-default"
            aria-label="Clear selection"
          >
            <XIcon class="h-3 w-3" />
          </button>
        {/if}
        <Combobox.Trigger class="group flex items-center text-foreground-muted">
          {#if loading}
            <LoaderCircleIcon class="size-4 animate-spin" />
          {:else}
            <ChevronDownIcon
              class="size-4 transition-transform duration-150 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
            />
          {/if}
        </Combobox.Trigger>
      </div>
    </div>
    <Combobox.Portal>
      <Combobox.Content
        sideOffset={4}
        class={cn(
          combo.popover(),
          'z-50 w-(--bits-combobox-anchor-width) min-w-[8rem] max-w-[min(28rem,calc(100vw-1rem))] max-h-[var(--bits-combobox-content-available-height)] origin-[var(--bits-combobox-content-transform-origin)]',
        )}
      >
        <Combobox.Viewport
          data-slot="list-box"
          class="min-h-0 overflow-y-auto p-1.5"
        >
          {#each filteredItems as item (item.value)}
            <Combobox.Item
              data-slot="list-box-item"
              value={item.value}
              label={item.label}
              disabled={item.disabled}
              class={cn(
                option.item(),
                'data-[highlighted]:bg-default data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
                'min-w-0 max-w-full cursor-default text-sm font-medium text-foreground-soft',
              )}
            >
              {#snippet children({ selected })}
                {#if selected}
                  <span
                    data-slot="list-box-item-indicator"
                    class={cn(option.indicator(), 'size-4')}
                  >
                    <CheckIcon
                      data-slot="list-box-item-indicator--checkmark"
                      class="size-4"
                    />
                  </span>
                {/if}
                {#if itemRenderer}
                  <span class="min-w-0 flex-1 truncate">
                    {@render itemRenderer({ item, selected })}
                  </span>
                {:else}
                  <span class="min-w-0 flex-1 truncate" title={item.label}>
                    {item.label}
                  </span>
                  {#if item.description}
                    <span
                      class="ms-1 min-w-0 shrink truncate text-xs text-foreground-subtle"
                    >
                      ({item.description})
                    </span>
                  {/if}
                {/if}
              {/snippet}
            </Combobox.Item>
          {:else}
            <div class="px-3 py-2 text-sm text-foreground-muted">
              {emptyMessage}
            </div>
          {/each}
        </Combobox.Viewport>
      </Combobox.Content>
    </Combobox.Portal>
  </Combobox.Root>

  {#if error}
    <p class="mt-1 px-1 text-xs text-danger">
      {error}
    </p>
  {/if}
</div>
