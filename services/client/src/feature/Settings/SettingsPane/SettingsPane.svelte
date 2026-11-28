<script lang="ts">
  import { Loader } from '@slink/feature/Layout';
  import { SettingsSection } from '@slink/feature/Settings';
  import { Button } from '@slink/ui/components/button';
  import type { Snippet } from 'svelte';

  import type { SettingCategory } from '#lib/settings/Type/GlobalSettings.js';

  import { useSettingsPage } from '@slink/lib/state/SettingsPage.svelte';

  interface Props {
    category: SettingCategory;
    loading?: boolean;
    title?: Snippet;
    description?: Snippet;
    children?: Snippet<[Record<string, string>]>;
    actions?: Snippet;
    on?: {
      save: (event: {
        category: SettingCategory;
        data: Record<string, string | File>;
      }) => void;
    };
  }

  let {
    category,
    loading = false,
    title,
    description,
    children,
    actions,
    on,
  }: Props = $props();

  const settingsPage = useSettingsPage();

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();

    const formData = new FormData(event.target as HTMLFormElement);
    const formDataEntries = Object.fromEntries(formData.entries());

    on?.save({ category, data: formDataEntries });
  };
</script>

<SettingsSection {title} {description}>
  {#snippet body(content: Snippet)}
    <form method="POST" onsubmit={handleSubmit}>
      {@render content()}
    </form>
  {/snippet}

  {#snippet footer()}
    {#if loading}
      <div class="flex items-center gap-2 text-sm text-foreground-muted">
        <Loader variant="minimal" size="xs" />
        <span>Saving...</span>
      </div>
    {/if}

    {#if actions}
      {@render actions?.()}
    {/if}

    <Button type="submit" variant="primary" size="md" disabled={loading}>
      Save Changes
    </Button>
  {/snippet}

  {@render children?.(settingsPage.errors)}
</SettingsSection>
