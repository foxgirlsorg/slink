<script lang="ts">
  import { Version } from '@slink/feature/Settings/Version';

  interface Props {
    className?: string;
  }

  let { className = '' }: Props = $props();
</script>

<footer
  data-slot="app-footer"
  class={`flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-border/60 px-4 py-3 sm:px-6 text-foreground-muted ${className}`}
>
  <Version
    showUpdateIndicator={true}
    className="text-foreground-muted/80 opacity-80 hover:opacity-100"
  />
</footer>
