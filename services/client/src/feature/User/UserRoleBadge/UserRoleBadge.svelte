<script lang="ts">
  import { chipVariants } from '@heroui/styles/components/chip';

  import { UserRole } from '#lib/auth/Type/User.js';
  import Icon from '@iconify/svelte';

  import { className as cn } from '@slink/utils/ui/className';

  interface Props {
    roles?: string[];
    size?: 'xs' | 'sm' | 'md' | 'lg';
    class?: string;
  }

  let { roles, size = 'sm', class: customClass }: Props = $props();

  const isAdmin = $derived(roles?.includes(UserRole.Admin));

  // HeroUI chips have no xs size; xs callers get the sm chip.
  const chipSize = $derived(size === 'md' || size === 'lg' ? size : 'sm');
</script>

{#if isAdmin}
  <span
    class={cn(
      chipVariants({ color: 'accent', variant: 'soft', size: chipSize }),
      'inline-flex items-center gap-1 whitespace-nowrap',
      customClass,
    )}
  >
    <Icon icon="heroicons:shield-check-solid" class="shrink-0 size-3" />
    <span class="min-w-0">Admin</span>
  </span>
{:else}
  <span
    class={cn(
      chipVariants({ color: 'default', variant: 'secondary', size: chipSize }),
      'inline-flex items-center gap-1 whitespace-nowrap',
      customClass,
    )}
  >
    <Icon icon="heroicons:user-solid" class="shrink-0 size-3" />
    <span class="min-w-0">User</span>
  </span>
{/if}
