<script lang="ts">
  import BaseToast from './BaseToast.svelte';

  interface Props {
    message?: string;
    oncloseToast?: () => void;
  }

  let { message = '', oncloseToast }: Props = $props();
</script>

<BaseToast variant="accent" icon="clarity:block-line" {oncloseToast}>
  <div class="flex min-w-0 flex-col gap-1">
    <div class="text-sm font-medium">Unsupported file format</div>
    <p class="text-sm [overflow-wrap:anywhere]">
      {#if message}
        {@html message}
      {:else}
        The file you're trying to upload is not supported. Please use one of the
        supported image formats.
      {/if}
    </p>
  </div>
</BaseToast>
