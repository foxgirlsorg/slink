<script lang="ts">
  import { chipVariants } from '@heroui/styles/components/chip';
  import { UserStatus } from '@slink/feature/User';

  import type { User } from '#lib/auth/Type/User.js';
  import Icon from '@iconify/svelte';

  interface Props {
    user: User;
    isCurrentUser: boolean;
  }

  let { user, isCurrentUser }: Props = $props();
</script>

{#if isCurrentUser}
  <span
    class="{chipVariants({
      color: 'warning',
      variant: 'soft',
      size: 'sm',
    })} gap-1 whitespace-nowrap"
  >
    <Icon icon="heroicons:user" class="size-3 shrink-0" />
    You
  </span>
{:else}
  <UserStatus status={user.status} size="xs" />
{/if}
