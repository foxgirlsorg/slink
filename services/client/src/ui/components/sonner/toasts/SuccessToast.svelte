<script lang="ts">
  import BaseToast from './BaseToast.svelte';

  interface Props {
    message?: string;
    oncloseToast?: () => void;
  }

  let { message = '', oncloseToast }: Props = $props();
</script>

<BaseToast variant="success" icon="heroicons:check-circle" {oncloseToast}>
  <p class="text-sm [overflow-wrap:anywhere]">
    {@html message}
  </p>
</BaseToast>
