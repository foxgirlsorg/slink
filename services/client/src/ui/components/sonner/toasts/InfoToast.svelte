<script lang="ts">
  import BaseToast from './BaseToast.svelte';

  interface Props {
    message?: string;
    oncloseToast?: () => void;
  }

  let { message = '', oncloseToast }: Props = $props();
</script>

<BaseToast variant="info" icon="heroicons:information-circle" {oncloseToast}>
  <p class="text-sm [overflow-wrap:anywhere]">
    {@html message}
  </p>
</BaseToast>
