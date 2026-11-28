<script lang="ts">
  import CopyableText from '@slink/feature/Text/CopyableText/CopyableText.svelte';
  import { UserAvatar } from '@slink/feature/User';

  import type { User } from '#lib/auth/Type/User.js';

  interface Props {
    user: User;
  }

  let { user }: Props = $props();
</script>

<div class="flex min-w-0 items-center gap-3">
  <UserAvatar {user} size="md" class="shrink-0" />
  <div class="min-w-0 flex-1">
    <div class="truncate font-medium text-foreground" title={user.displayName}>
      {user.displayName}
    </div>
    <div class="truncate text-sm text-foreground-muted">
      <CopyableText text={user.email} />
    </div>
  </div>
</div>
