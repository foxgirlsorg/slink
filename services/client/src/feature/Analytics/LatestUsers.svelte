<script lang="ts">
  import { cardVariants } from '@heroui/styles/components/card';
  import { inputVariants } from '@heroui/styles/components/input';
  import { ApiClient } from '@slink/api';
  import { RefreshButton } from '@slink/feature/Action';
  import {
    UserActions,
    UserAvatar,
    UserRoleBadge,
    UserStatus as UserStatusBadge,
  } from '@slink/feature/User';
  import { onMount } from 'svelte';

  import { formatDate } from '#lib/utils/date.svelte.js';
  import Icon from '@iconify/svelte';
  import { fade, fly } from 'svelte/transition';

  import { ReactiveState } from '@slink/api/ReactiveState';
  import type { UserListFilter } from '@slink/api/Request/UserRequest';
  import type { UserListingResponse } from '@slink/api/Response';

  const {
    run: fetchUsers,
    data: response,
    isLoading,
    status,
  } = ReactiveState<UserListingResponse>(
    (filter: UserListFilter) => {
      return ApiClient.user.getUsers(1, filter);
    },
    { debounce: 300 },
  );

  let filterParams: UserListFilter = $state({
    orderBy: 'createdAt',
    order: 'desc',
    limit: 6,
  });

  onMount(() => {
    fetchUsers(filterParams);
  });

  const handleSearch = (event: Event) => {
    const target = event.target as HTMLInputElement;
    searchValue = target.value;

    filterParams = {
      ...filterParams,
      searchTerm: target.value,
    };

    fetchUsers(filterParams);
  };

  const clearSearch = () => {
    searchValue = '';
    filterParams = {
      ...filterParams,
      searchTerm: '',
    };
    fetchUsers(filterParams);
  };

  let isEmpty = $derived(!$response?.data.length);
  let isLoaded = $derived($status === 'finished' && !isEmpty);
  let isInitialLoading = $derived(
    $status === 'idle' || ($isLoading && !$response),
  );
  let searchValue = $state('');

  let users = $state<any[]>([]);

  $effect(() => {
    if ($response?.data) {
      users = [...$response.data];
    }
  });

  const handleUserUpdate = (updatedUser: any) => {
    users = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
  };

  const handleUserDelete = (id: string) => {
    users = users.filter((u) => u.id !== id);
  };

  const searchInput = inputVariants({ variant: 'secondary' });
</script>

<div class={[cardVariants(), 'h-full']}>
  <div
    class="mb-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
  >
    <div class="min-w-0">
      <h2 class="text-lg font-semibold tracking-tight text-foreground">
        Latest Users
      </h2>
      <p class="mt-0.5 text-sm text-foreground-muted">
        Recently joined members
      </p>
    </div>

    <div
      class="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:flex-nowrap"
    >
      <RefreshButton
        size="sm"
        loading={$isLoading}
        onclick={() => fetchUsers(filterParams)}
      />
      <div class="relative min-w-0 flex-1 sm:w-44 sm:flex-none">
        <div
          class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
        >
          <Icon
            icon="heroicons:magnifying-glass"
            class="size-3.5 text-foreground-subtle"
          />
        </div>
        <input
          type="text"
          placeholder="Search..."
          bind:value={searchValue}
          class={[searchInput, 'w-full rounded-full py-1.5 pl-9 pr-8 text-sm']}
          oninput={handleSearch}
          aria-label="Search users"
        />
        {#if searchValue}
          <button
            type="button"
            onclick={clearSearch}
            class="absolute inset-y-0 right-0 flex items-center pr-2.5 text-foreground-subtle transition-colors hover:text-foreground-muted"
            aria-label="Clear search"
          >
            <Icon icon="heroicons:x-mark" class="size-3.5" />
          </button>
        {/if}
      </div>
    </div>
  </div>

  <div class="mt-4">
    {#if isInitialLoading}
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {#each Array(6) as _, index}
          <div
            class="flex animate-pulse items-center gap-3 rounded-xl bg-surface-secondary p-3"
            style="animation-delay: {index * 50}ms"
          >
            <div class="size-10 shrink-0 rounded-full bg-default"></div>
            <div class="min-w-0 flex-1 space-y-2">
              <div class="h-3.5 w-20 rounded bg-default"></div>
              <div class="flex flex-wrap items-center gap-1.5">
                <div class="h-4 w-10 rounded-full bg-default"></div>
                <div class="h-4 w-12 rounded-full bg-default"></div>
                <div class="h-3 w-14 rounded bg-default"></div>
              </div>
            </div>
          </div>
        {/each}
      </div>
    {:else if isEmpty}
      <div
        class="flex flex-col items-center justify-center py-12 text-center"
        in:fade={{ duration: 200 }}
      >
        <div
          class="mb-4 flex size-14 items-center justify-center rounded-full bg-default"
        >
          <Icon icon="heroicons:users" class="size-7 text-foreground-subtle" />
        </div>
        <h3 class="mb-1 text-base font-medium text-foreground">
          No users found
        </h3>
        <p class="max-w-xs text-sm text-foreground-muted">
          {filterParams.searchTerm
            ? 'Try adjusting your search terms'
            : 'Users will appear here once they join'}
        </p>
      </div>
    {:else if isLoaded && $response}
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {#each users as user, index (user.id)}
          <div
            class="group flex min-w-0 items-center gap-3 rounded-xl bg-surface-secondary p-3 transition-colors duration-200 hover:bg-default"
            in:fly={{ y: 10, duration: 200, delay: index * 30 }}
          >
            <UserAvatar {user} size="md" class="shrink-0" />

            <div class="min-w-0 flex-1">
              <div class="flex min-w-0 items-center justify-between gap-2">
                <p
                  class="min-w-0 truncate text-sm font-medium text-foreground"
                  title={user.displayName}
                >
                  {user.displayName}
                </p>
                <div
                  class="shrink-0 opacity-100 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100"
                >
                  <UserActions
                    {user}
                    onUserUpdate={handleUserUpdate}
                    onDelete={handleUserDelete}
                  />
                </div>
              </div>
              <div
                class="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1"
              >
                <span
                  class="inline-flex shrink-0 items-center gap-1 whitespace-nowrap"
                >
                  <UserRoleBadge
                    roles={user.roles}
                    size="xs"
                    class="shrink-0 whitespace-nowrap"
                  />
                </span>
                <UserStatusBadge
                  status={user.status}
                  size="xs"
                  class="shrink-0 whitespace-nowrap"
                />
                <span
                  class="inline-flex shrink-0 items-center gap-1 whitespace-nowrap"
                >
                  <span class="text-foreground-subtle" aria-hidden="true"
                    >·</span
                  >
                  <span class="whitespace-nowrap text-xs text-foreground-muted">
                    {formatDate(user.createdAt.formattedDate)}
                  </span>
                </span>
              </div>
            </div>
          </div>
        {/each}
      </div>

      {#if $response.meta.total > (filterParams.limit || 6)}
        <div class="mt-4 border-t border-border pt-4">
          <a
            href="/admin/user"
            class="group/link -mx-1 flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-foreground-muted transition-colors duration-200 hover:bg-default hover:text-foreground"
          >
            <span class="min-w-0 truncate font-medium">View all users</span>
            <span class="flex shrink-0 items-center gap-2">
              <span class="whitespace-nowrap text-foreground-subtle"
                >{$response.meta.total} total</span
              >
              <Icon
                icon="heroicons:arrow-right"
                class="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              />
            </span>
          </a>
        </div>
      {/if}
    {/if}
  </div>
</div>
