<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import { className } from '#lib/utils/ui/className.js';
  import Icon from '@iconify/svelte';

  import { BannerActionTheme } from './Banner.theme';

  interface Props {
    variant?:
      | 'default'
      | 'neutral'
      | 'warning'
      | 'info'
      | 'success'
      | 'error'
      | 'purple'
      | 'violet';
    href?: string;
    text: string;
    icon?: string;
    onclick?: () => void;
    class?: string;
  }

  let {
    variant = 'default',
    href,
    text,
    icon = 'ph:arrow-right',
    onclick,
    class: customClass,
  }: Props = $props();

  let actionClasses = $derived(
    className(BannerActionTheme({ variant }), customClass),
  );
</script>

<Button
  {href}
  {onclick}
  variant="outline"
  size="sm"
  rounded="full"
  motion="subtle"
  class={actionClasses}
>
  {text}
  <Icon {icon} class="ml-1 size-3 shrink-0" />
</Button>
