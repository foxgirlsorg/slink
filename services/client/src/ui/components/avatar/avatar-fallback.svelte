<script lang="ts">
  import { avatarVariants } from '@heroui/styles/components/avatar';
  import { Avatar as AvatarPrimitive } from 'bits-ui';

  import { cn } from '@slink/utils/ui/index.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AvatarPrimitive.FallbackProps = $props();
</script>

<AvatarPrimitive.Fallback
  bind:ref
  data-slot="avatar-fallback"
  class={cn(
    avatarVariants({ color: 'default' }).fallback(),
    'flex size-full items-center justify-center',
    className,
  )}
  {...restProps}
/>
