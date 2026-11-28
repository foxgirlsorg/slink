<script lang="ts" module>
  import { buttonVariants as heroButtonVariants } from '@heroui/styles/components/button';
  import { buttonGroupVariants as heroButtonGroupVariants } from '@heroui/styles/components/button-group';
  import type { Snippet } from 'svelte';
  import { type VariantProps, tv } from 'tailwind-variants';

  import type { HTMLAttributes } from 'svelte/elements';

  import { type WithElementRef } from '@slink/utils/ui/index.js';

  export const buttonGroupVariants = tv({
    base: heroButtonGroupVariants({ orientation: 'horizontal' }).base(),
    variants: {
      variant: {
        default: 'bg-card border border-border',
        glass: 'bg-card border border-border',
        ghost: 'bg-transparent',
        solid: 'bg-muted',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
        xl: '',
      },
      gap: {
        none: 'gap-0',
        xs: 'gap-0.5',
        sm: 'gap-1',
        md: 'gap-1.5',
      },
      padding: {
        none: 'p-0',
        xs: 'p-0.5',
        sm: 'p-1',
        md: 'p-1.5',
        lg: 'p-2',
      },
    },
    defaultVariants: {
      variant: 'default',
      rounded: 'lg',
      size: 'md',
      gap: 'none',
      padding: 'sm',
    },
  });

  // Items are HeroUI buttons (`.button`), so the group's edge-radius and
  // focus rules from @heroui/styles apply to them.
  export const buttonGroupItemVariants = tv({
    base: 'whitespace-nowrap',
    variants: {
      variant: {
        default: `${heroButtonVariants({ variant: 'ghost' })} text-foreground-muted hover:text-foreground`,
        primary: heroButtonVariants({ variant: 'primary' }),
        'primary-outline': `${heroButtonVariants({ variant: 'outline' })} border-info text-info-text hover:bg-info-wash`,
        secondary: heroButtonVariants({ variant: 'tertiary' }),
        ghost: heroButtonVariants({ variant: 'ghost' }),
        destructive: `${heroButtonVariants({ variant: 'ghost' })} text-foreground-muted hover:text-danger-text hover:bg-danger-wash`,
      },
      size: {
        sm: 'h-7 min-w-7 px-2 text-xs',
        md: 'h-8 min-w-8 px-2.5 text-sm',
        lg: 'h-9 min-w-9 px-3 text-sm',
        xl: 'h-10 min-w-10 px-3.5 text-base',
      },
      active: {
        true: 'bg-muted',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      active: false,
    },
  });

  export type ButtonGroupVariant = VariantProps<
    typeof buttonGroupVariants
  >['variant'];
  export type ButtonGroupSize = VariantProps<
    typeof buttonGroupVariants
  >['size'];
  export type ButtonGroupRounded = VariantProps<
    typeof buttonGroupVariants
  >['rounded'];
  export type ButtonGroupGap = VariantProps<typeof buttonGroupVariants>['gap'];
  export type ButtonGroupPadding = VariantProps<
    typeof buttonGroupVariants
  >['padding'];

  export type ButtonGroupItemVariant = VariantProps<
    typeof buttonGroupItemVariants
  >['variant'];

  export type ButtonGroupProps = WithElementRef<
    HTMLAttributes<HTMLDivElement>
  > & {
    variant?: ButtonGroupVariant;
    size?: ButtonGroupSize;
    rounded?: ButtonGroupRounded;
    gap?: ButtonGroupGap;
    padding?: ButtonGroupPadding;
  };
</script>

<script lang="ts">
  import { cn } from '@slink/utils/ui';

  let {
    class: customClass,
    variant = 'default',
    size = 'md',
    rounded = 'lg',
    gap = 'none',
    padding = 'sm',
    ref = $bindable(null),
    children,
    ...restProps
  }: ButtonGroupProps & { children?: Snippet } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  class={cn(
    buttonGroupVariants({ variant, size, rounded, gap, padding }),
    customClass,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
