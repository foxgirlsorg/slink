<script lang="ts">
  import { skeletonVariants } from '@heroui/styles/components/skeleton';

  import { className } from '#lib/utils/ui/className.js';

  interface Props {
    class?: string;
    height?: string;
    width?: string;
    rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
    animation?: 'pulse' | 'wave' | 'none';
  }

  let {
    class: customClass = '',
    height = 'auto',
    width = 'auto',
    rounded = 'md',
    animation = 'pulse',
    ...rest
  }: Props = $props();

  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };

  // HeroUI skeleton animations: `wave` maps to the shimmer sweep.
  const animationTypes = {
    pulse: 'pulse',
    wave: 'shimmer',
    none: 'none',
  } as const;

  const skeletonClasses = $derived(
    className(
      skeletonVariants({ animationType: animationTypes[animation] }),
      roundedClasses[rounded],
      customClass,
    ),
  );
</script>

<div class={skeletonClasses} style:height style:width {...rest}></div>
