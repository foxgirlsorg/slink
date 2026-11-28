<script lang="ts">
  import { cardVariants } from '@heroui/styles/components/card';
  import { UserAvatar } from '@slink/feature/User';
  import { UserActions } from '@slink/feature/User';
  import { UserStatusCell } from '@slink/feature/User';
  import { UserRoleCell } from '@slink/feature/User';

  import { type User } from '#lib/auth/Type/User.js';

  interface Props {
    user?: User;
    loggedInUser?: User | null;
    on?: {
      userDelete: (id: string) => void;
    };
  }

  let {
    user = $bindable({} as User),
    loggedInUser = null,
    on,
  }: Props = $props();

  let isCurrentUser = $derived(user.id === loggedInUser?.id);

  const handleUserUpdate = (updatedUser: User) => {
    user = updatedUser;
  };
</script>

<div
  class={[
    cardVariants(),
    'group relative h-full min-w-0 gap-3 border border-border p-4 transition-colors duration-200 hover:border-border-strong',
  ]}
>
  <div class="flex min-w-0 items-start gap-3">
    <UserAvatar {user} size="lg" class="shrink-0" />

    <div class="flex min-w-0 flex-1 items-start justify-between gap-2">
      <div class="min-w-0 flex-1">
        <div class="mb-3 min-w-0">
          <h3
            class="truncate text-base font-semibold leading-tight text-foreground"
            title={user.displayName}
          >
            {user.displayName}
          </h3>
          <p
            class="mt-1 truncate text-sm text-foreground-muted"
            title={user.email}
          >
            {user.email}
          </p>
        </div>

        <div class="flex min-w-0 flex-wrap items-center gap-2">
          <UserRoleCell {user} />
          <UserStatusCell {user} {isCurrentUser} />
        </div>
      </div>

      <div class="relative shrink-0">
        <UserActions
          {user}
          {loggedInUser}
          onDelete={on?.userDelete}
          onUserUpdate={handleUserUpdate}
        />
      </div>
    </div>
  </div>
</div>
