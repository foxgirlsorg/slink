<script lang="ts">
  import { HashtagText } from '@slink/feature/Text';

  interface Props {
    text: string;
    onClose?: () => void;
  }

  let { text = '', onClose }: Props = $props();
</script>

<div
  class="text-sm leading-relaxed text-foreground-muted [overflow-wrap:anywhere]"
>
  <HashtagText {text} variant="glass" onBeforeNavigate={onClose} />
</div>
