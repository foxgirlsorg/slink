<script lang="ts">
  import { chipVariants } from '@heroui/styles/components/chip';

  import { UserStatus } from '#lib/auth/Type/User.js';

  import { className as cn } from '@slink/utils/ui/className';

  import { getUserStatusLabel } from './userStatus.language';

  interface Props {
    status?: UserStatus;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    class?: string;
  }

  let { status, size = 'sm', class: customClass }: Props = $props();

  // HeroUI chips have no xs size; xs callers get the sm chip.
  const chipSize = $derived(size === 'md' || size === 'lg' ? size : 'sm');

  let color = $derived.by((): 'success' | 'warning' | 'danger' | 'default' => {
    if (status === UserStatus.Active) return 'success';
    if (status === UserStatus.Suspended) return 'warning';
    if (status === UserStatus.Banned) return 'danger';
    return 'default';
  });
</script>

{#if status}
  <span
    class={cn(
      chipVariants({ color, variant: 'soft', size: chipSize }),
      'whitespace-nowrap',
      customClass,
    )}
  >
    <span class="min-w-0">{getUserStatusLabel(status)}</span>
  </span>
{/if}
