<script lang="ts">
  import { searchFieldVariants } from '@heroui/styles/components/search-field';

  import Icon from '@iconify/svelte';

  interface Props {
    value?: string;
    placeholder?: string;
  }

  let { value = $bindable(''), placeholder = 'Search...' }: Props = $props();

  const field = searchFieldVariants({ fullWidth: true });
</script>

<div class="shrink-0 min-w-0 px-2.5 pt-2.5 pb-1.5">
  <div class={field.base()}>
    <div class={field.group()}>
      <Icon icon="ph:magnifying-glass" class={field.searchIcon()} />
      <input
        bind:value
        type="text"
        {placeholder}
        class={`${field.input()} min-w-0`}
      />
    </div>
  </div>
</div>
