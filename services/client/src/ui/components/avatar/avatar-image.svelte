<script lang="ts">
  import { avatarVariants } from '@heroui/styles/components/avatar';
  import { Avatar as AvatarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AvatarPrimitive.ImageProps = $props();
</script>

<AvatarPrimitive.Image
  bind:ref
  data-slot="avatar-image"
  class={cn(avatarVariants().image(), 'aspect-square size-full', className)}
  {...restProps}
/>
