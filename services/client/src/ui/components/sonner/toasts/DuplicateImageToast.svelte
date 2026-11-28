<script lang="ts">
  import { buttonVariants } from '@heroui/styles/components/button';
  import { chipVariants } from '@heroui/styles/components/chip';

  import { formatDate } from '#lib/utils/date.svelte.js';
  import { navigateToUrl } from '#lib/utils/navigation/navigate.js';
  import Icon from '@iconify/svelte';

  import { cn } from '@slink/utils/ui/index.js';

  import BaseToast from './BaseToast.svelte';

  interface DuplicateImageData {
    uploadedAt: string;
    existingImageUrl?: string;
  }

  interface Props {
    message?: string;
    data?: Record<string, unknown>;
    oncloseToast?: () => void;
  }

  let { message = '', data, oncloseToast }: Props = $props();

  let duplicateImageData = $derived(data as DuplicateImageData | undefined);

  let uploadedDate = $derived(
    duplicateImageData
      ? formatDate(duplicateImageData.uploadedAt).toLowerCase()
      : '',
  );

  const viewButton = buttonVariants({ variant: 'secondary', size: 'sm' });
  const badge = chipVariants({ variant: 'soft', size: 'sm' }).base();

  const viewExistingImage = () => {
    if (duplicateImageData?.existingImageUrl) {
      navigateToUrl(duplicateImageData.existingImageUrl);
    }
  };
</script>

<BaseToast variant="accent" icon="heroicons:document-duplicate" {oncloseToast}>
  <div class="flex min-w-0 flex-col gap-2">
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-sm font-medium [overflow-wrap:anywhere]">
        Image Already Exists
      </span>
      <span class={badge}>Duplicate</span>
    </div>

    {#if duplicateImageData}
      <div class="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm">
        <span class="min-w-0 [overflow-wrap:anywhere]">
          This image was already uploaded {uploadedDate}.
        </span>
        {#if duplicateImageData.existingImageUrl}
          <button
            type="button"
            onclick={viewExistingImage}
            class={cn(viewButton, 'group shrink-0 whitespace-nowrap')}
          >
            <span>View image</span>
            <Icon
              icon="ph:arrow-right"
              class="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </button>
        {/if}
      </div>
    {:else}
      <p class="text-sm [overflow-wrap:anywhere]">
        {@html message}
      </p>
    {/if}
  </div>
</BaseToast>
