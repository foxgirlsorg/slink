<script lang="ts">
  import { Link } from '@slink/ui/components/link';

  import type { ImageListingItem } from '@slink/api/Response';

  interface Props {
    item: ImageListingItem;
  }

  let { item }: Props = $props();
</script>

<Link
  href="/info/{item.id}"
  class="block max-w-full truncate text-sm font-medium text-foreground transition-colors hover:text-primary"
  title={item.attributes.fileName}
>
  {item.attributes.fileName}
</Link>
