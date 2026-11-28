<script lang="ts">
  import { emptyStateVariants } from '@heroui/styles/components/empty-state';
  import { ProviderIcon } from '@slink/feature/Auth';
  import { Badge } from '@slink/feature/Text';
  import {
    ActionsMenu,
    DropdownSimpleGroup,
    DropdownSimpleItem,
    SortableList,
  } from '@slink/ui/components';
  import { Switch } from '@slink/ui/components/switch';
  import type { Snippet } from 'svelte';

  import Icon from '@iconify/svelte';

  import type { OAuthProviderDetails } from '@slink/api/Resources/OAuthResource';

  import { OAuthProviderConfig } from '@slink/lib/auth/oauth';

  import { cn } from '@slink/utils/ui/index.js';

  import {
    settingsCardTheme,
    settingsListTheme,
  } from '../SettingsSection/settings-list.theme';
  import OAuthProviderDeleteConfirmation from './OAuthProviderDeleteConfirmation.svelte';
  import { OAuthProviderListState } from './OAuthProviderListState.svelte';

  interface Props {
    providers: OAuthProviderDetails[];
    onEdit: (provider: OAuthProviderDetails) => void;
    footer?: Snippet<[OAuthProviderDetails[]]>;
  }

  let { providers, onEdit, footer }: Props = $props();

  const listState = new OAuthProviderListState(providers);
</script>

{#if listState.providers.length === 0}
  <div class={settingsCardTheme()}>
    <div
      data-slot="empty-state"
      class={cn(
        emptyStateVariants(),
        'flex flex-col items-center justify-center px-5 py-10 text-center',
      )}
    >
      <div
        class="mb-4 flex size-12 items-center justify-center rounded-xl bg-default"
      >
        <Icon icon="ph:key" class="size-6 text-foreground-subtle" />
      </div>
      <p class="text-sm text-foreground-muted">
        No SSO providers configured yet
      </p>
    </div>
  </div>
{:else}
  <div class={settingsListTheme()}>
    <SortableList
      items={listState.providers}
      key={(provider) => provider.id}
      onReorder={(id, index) => listState.reorder(id, index)}
      class="divide-y divide-separator"
    >
      {#snippet row({ item: provider, handle })}
        {@const preset = OAuthProviderConfig.resolve(provider.slug)}
        <div
          class="flex items-center justify-between gap-3 px-5 py-4 transition-colors duration-150 hover:bg-default/50 sm:gap-4"
        >
          <div class="flex min-w-0 flex-1 items-center gap-3">
            {#if listState.providers.length > 1}
              <button
                type="button"
                aria-label="Drag to reorder"
                class="shrink-0 cursor-grab active:cursor-grabbing text-border-strong hover:text-foreground-subtle transition-colors duration-150"
                {...handle}
              >
                <Icon icon="ph:dots-six-vertical" class="w-4 h-4" />
              </button>
            {/if}
            <div
              class="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0"
            >
              <ProviderIcon provider={preset} class="w-5 h-5" />
            </div>

            <div class="min-w-0">
              <div class="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                <span
                  class="min-w-0 truncate text-sm font-medium text-foreground"
                  title={provider.name}
                >
                  {provider.name}
                </span>
                <span class="shrink-0 text-xs text-foreground-subtle font-mono">
                  {provider.slug}
                </span>
                {#if provider.registrationPolicy === 'allowed'}
                  <Badge variant="emerald" size="xs" class="shrink-0">
                    Open registration
                  </Badge>
                {:else if provider.registrationPolicy === 'blocked'}
                  <Badge variant="slate" size="xs" class="shrink-0">
                    Sign-in only
                  </Badge>
                {/if}
              </div>
              <p
                class="mt-0.5 max-w-full truncate text-xs text-foreground-subtle"
                title={provider.discoveryUrl}
              >
                {provider.discoveryUrl}
              </p>
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-3">
            <Switch
              checked={provider.enabled}
              onCheckedChange={(checked) => listState.toggle(provider, checked)}
            />

            <ActionsMenu tone="ghost" label="Provider actions">
              <DropdownSimpleGroup>
                {#if listState.deleteConfirmId !== provider.id}
                  <DropdownSimpleItem on={{ click: () => onEdit(provider) }}>
                    {#snippet icon()}
                      <Icon icon="ph:note-pencil" class="h-4 w-4" />
                    {/snippet}
                    <span>Edit</span>
                  </DropdownSimpleItem>
                  <DropdownSimpleItem
                    danger={true}
                    on={{ click: () => listState.requestDelete(provider) }}
                    closeOnSelect={false}
                  >
                    {#snippet icon()}
                      <Icon icon="heroicons:trash" class="h-4 w-4" />
                    {/snippet}
                    <span>Delete</span>
                  </DropdownSimpleItem>
                {:else}
                  <OAuthProviderDeleteConfirmation
                    {provider}
                    {preset}
                    loading={listState.isDeleting(provider.id)}
                    onConfirm={() => listState.confirmDelete(provider)}
                    onCancel={() => listState.cancelDelete()}
                  />
                {/if}
              </DropdownSimpleGroup>
            </ActionsMenu>
          </div>
        </div>
      {/snippet}
    </SortableList>
    {@render footer?.(listState.providers)}
  </div>
{/if}
