<script lang="ts">
  import { type LoaderProps, LoaderTheme } from '@slink/feature/Layout/index';
  import type { Snippet } from 'svelte';

  import { className } from '#lib/utils/ui/className.js';

  interface Props extends LoaderProps {
    class?: string;
    children?: Snippet;
  }

  let {
    variant = 'default',
    size = 'sm',
    speed = 'default',
    children,
    ...props
  }: Props = $props();

  const defaultOuterClasses = 'flex min-w-0 items-center justify-center gap-4';

  let innerClasses = $derived(className(LoaderTheme({ variant, size, speed })));
  let outerClasses = $derived(className(defaultOuterClasses, props.class));
</script>

<div data-slot="loader" class={outerClasses}>
  <svg
    {...props}
    class={innerClasses}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      stroke-width="3"
      stroke-opacity="0.25"
    />
    <path
      d="M21 12a9 9 0 0 0-9-9"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
    />
  </svg>
  {@render children?.()}
</div>
