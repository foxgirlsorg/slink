<script lang="ts">
  import { alertVariants } from '@heroui/styles/components/alert';

  import Icon from '@iconify/svelte';

  import { cn } from '@slink/utils/ui/index.js';

  import {
    ALERT_META,
    ALERT_STATUS,
    type AlertType,
  } from './markdown-alert.theme.js';

  type Props = {
    type: AlertType;
    content: string;
  };

  let { type, content }: Props = $props();

  let meta = $derived(ALERT_META[type]);
  let slots = $derived(alertVariants({ status: ALERT_STATUS[type] }));
</script>

<div class={cn(slots.base(), 'my-3 min-w-0')}>
  <span class={slots.indicator()} aria-hidden="true">
    <Icon icon={meta.icon} class="size-4" />
  </span>
  <div class={cn(slots.content(), 'min-w-0 gap-1')}>
    <h4 class={slots.title()}>
      {meta.label}
    </h4>
    <p
      class={cn(
        slots.description(),
        'whitespace-pre-line [overflow-wrap:anywhere]',
      )}
    >
      {content}
    </p>
  </div>
</div>
