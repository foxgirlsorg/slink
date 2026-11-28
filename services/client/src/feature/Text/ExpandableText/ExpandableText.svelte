<script lang="ts">
  import { HashtagText } from '@slink/feature/Text';

  interface Props {
    text?: string;
    maxLines?: number;
  }

  let { text = '', maxLines = 1 }: Props = $props();

  // Literal class names so Tailwind generates the line-clamp utilities.
  const clampClass: Record<number, string> = {
    1: 'line-clamp-1',
    2: 'line-clamp-2',
    3: 'line-clamp-3',
    4: 'line-clamp-4',
    5: 'line-clamp-5',
    6: 'line-clamp-6',
  };

  let showButton = $derived(text?.split('').length > 100);
  let isExpanded = $state(false);

  function toggle(e: MouseEvent) {
    e.stopPropagation();
    isExpanded = !isExpanded;
  }
</script>

{#if text}
  <div class="group text-sm text-inherit [overflow-wrap:anywhere]">
    <span class={isExpanded ? '' : (clampClass[maxLines] ?? 'line-clamp-1')}>
      <HashtagText {text} />
    </span>
    {#if showButton}
      <button
        type="button"
        class="text-current opacity-0 group-hover:opacity-50 hover:opacity-100! cursor-pointer transition-opacity"
        onclick={toggle}
        >{#if isExpanded}less{:else}more{/if}</button
      >
    {/if}
  </div>
{/if}
