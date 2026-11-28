<script lang="ts">
  import { chipVariants } from '@heroui/styles/components/chip';
  import { Link } from '@slink/ui/components/link';

  import Icon from '@iconify/svelte';

  import type { CollectionReference } from '@slink/api/Response/Collection/CollectionResponse';

  interface Props {
    collection: CollectionReference;
  }

  let { collection }: Props = $props();

  const chip = chipVariants({ color: 'default', variant: 'soft', size: 'sm' });
</script>

<Link href="/collection/{collection.id}" class="min-w-0 max-w-full">
  <span class="{chip.base()} max-w-full min-w-0">
    <span class="flex min-w-0 items-center gap-1.5">
      <Icon icon="ph:folder-simple" class="h-3 w-3 shrink-0" />
      <span class="min-w-0 truncate font-medium" title={collection.name}
        >{collection.name}</span
      >
    </span>
  </span>
</Link>
