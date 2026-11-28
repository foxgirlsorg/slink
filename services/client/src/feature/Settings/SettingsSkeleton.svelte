<script lang="ts">
  import { Skeleton } from '@slink/feature/Layout';

  import {
    settingsCardTheme,
    settingsFooterTheme,
    settingsRowsTheme,
  } from './SettingsSection/settings-list.theme';

  interface Props {
    sections?: number;
    itemsPerSection?: number;
  }

  let { sections = 2, itemsPerSection = 3 }: Props = $props();
</script>

<div class="space-y-6">
  {#each Array(sections) as _}
    <div class={settingsCardTheme()}>
      <div class="min-w-0 space-y-2 px-5 pt-5 pb-3">
        <Skeleton width="120px" height="16px" />
        <Skeleton width="220px" height="12px" />
      </div>

      <div class={settingsRowsTheme()}>
        {#each Array(itemsPerSection) as _}
          <div
            class="flex items-center justify-between gap-4 px-5 py-4 sm:gap-6"
          >
            <div class="min-w-0 flex-1 space-y-2">
              <Skeleton width="140px" height="14px" />
              <Skeleton width="200px" height="10px" />
            </div>
            <div class="shrink-0">
              <Skeleton width="44px" height="24px" rounded="full" />
            </div>
          </div>
        {/each}
      </div>

      <div class={settingsFooterTheme()}>
        <Skeleton width="64px" height="32px" rounded="lg" />
      </div>
    </div>
  {/each}
</div>
