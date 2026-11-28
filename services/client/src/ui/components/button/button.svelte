<script lang="ts" module>
  import { buttonVariants as heroButtonVariants } from '@heroui/styles/components/button';
  import type { Snippet } from 'svelte';
  import { type VariantProps, tv } from 'tailwind-variants';

  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from 'svelte/elements';

  import { type WithElementRef } from '@slink/utils/ui/index.js';

  type HeroButtonVariant =
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'outline'
    | 'ghost'
    | 'danger'
    | 'danger-soft';

  // HeroUI recipe class string (`button button--<variant>`) plus optional
  // tint classes built from HeroUI and app tokens.
  const hero = (variant: HeroButtonVariant, tint?: string): string =>
    tint
      ? `${heroButtonVariants({ variant })} ${tint}`
      : heroButtonVariants({ variant });

  const inverse =
    'bg-surface-inverse text-on-surface-inverse hover:bg-surface-inverse/90';

  // Legacy variant keys are kept so every existing call site keeps working.
  // Each one maps to a HeroUI look; tinted legacy colors use HeroUI tokens
  // (accent-soft, success-soft, warning-soft, danger-soft) where they exist.
  export const buttonVariants = tv({
    base: '',
    variants: {
      variant: {
        default: hero('outline'),
        primary: hero('primary'),
        secondary: hero('secondary'),
        dark: hero('primary', inverse),
        cta: hero('primary', inverse),
        invisible: hero('ghost'),
        outline: hero('outline'),
        link: hero('ghost', 'text-link underline-offset-4 hover:underline'),
        danger: hero('danger'),
        // Legacy decorative looks (glass, modern, toggle) are plain HeroUI
        // outline/secondary/tertiary buttons: no blur, gradients or shadows.
        modern: hero('outline'),
        glass: hero('outline'),
        'glass-dark': hero('secondary', 'text-on-surface-inverse'),
        'primary-dark': hero('primary'),
        'soft-violet': hero(
          'tertiary',
          'border border-decor-violet/20 bg-decor-violet/10 text-decor-violet-text hover:bg-decor-violet/20 hover:border-decor-violet/30',
        ),
        'soft-accent': hero(
          'tertiary',
          'border border-transparent bg-accent-soft text-accent-soft-foreground hover:bg-accent-soft-hover',
        ),
        'soft-blue': hero(
          'tertiary',
          'border border-transparent bg-accent-soft text-accent-soft-foreground hover:bg-accent-soft-hover',
        ),
        'soft-green': hero(
          'tertiary',
          'border border-transparent bg-success-soft text-success-soft-foreground hover:bg-success-soft-hover',
        ),
        'soft-red': hero('danger-soft'),
        'soft-amber': hero(
          'tertiary',
          'border border-transparent bg-warning-soft text-warning-soft-foreground hover:bg-warning-soft-hover',
        ),
        'outline-blue': hero(
          'outline',
          'border-info text-info-text hover:bg-info-wash',
        ),
        'outline-green': hero(
          'outline',
          'border-success text-success-text hover:bg-success-wash',
        ),
        'outline-accent': hero(
          'outline',
          'border-accent text-accent-text hover:bg-accent-wash',
        ),
        'outline-amber': hero(
          'outline',
          'border-warning text-warning-text hover:bg-warning-wash',
        ),
        'outline-danger': hero(
          'outline',
          'border-danger text-danger-text hover:bg-danger-wash',
        ),
        destructive: hero('danger'),
        ghost: hero('ghost'),
        transparent: hero(
          'ghost',
          'text-foreground-muted hover:bg-hover/50 hover:text-foreground-soft',
        ),
        toggle: hero('tertiary'),
      },
      // Size modifiers are literal HeroUI modifier classes: calling the
      // recipe with only a size would also add its default `button--primary`.
      size: {
        xs: 'button--sm h-7 px-2 text-xs',
        sm: 'button--sm',
        md: 'button--md',
        lg: 'button--lg',
        default: 'button--md',
        xl: 'button--lg h-12 px-6 text-base',
        icon: 'button--icon-only',
      },
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
      fontWeight: {
        light: 'font-light',
        medium: 'font-medium',
        bold: 'font-bold',
      },
      motion: {
        none: '',
        subtle: 'hover:scale-105 active:scale-95',
        'hover:opacity':
          'transition-opacity duration-300 ease-in-out opacity-75 hover:opacity-100',
        'hover:scale':
          'transition-transform duration-300 ease-in-out transform hover:scale-110',
        'hover:translate':
          'transition-transform duration-300 ease-in-out transform hover:translate-y-1',
        'hover:rotate':
          'transition-transform duration-300 ease-in-out transform hover:rotate-180',
      },
      padding: {
        none: 'p-0',
        xs: 'px-0.5 py-0.5',
        sm: 'p-1',
        md: 'p-1.5',
        lg: 'p-2',
      },
      status: {
        active: '',
        disabled: 'cursor-not-allowed pointer-events-none opacity-70',
      },
    },
    defaultVariants: {
      variant: 'default',
      motion: 'none',
      fontWeight: 'medium',
      status: 'active',
    },
  });

  // Inner wrapper: lays out icon and label, never wraps the label.
  export const buttonInnerVariants = tv({
    base: 'flex h-full w-full min-w-0 items-center justify-center whitespace-nowrap',
    variants: {
      spacing: {
        tight: 'gap-1',
        normal: 'gap-2',
        relaxed: 'gap-3',
        wide: 'gap-4',
      },
    },
    defaultVariants: {
      spacing: 'normal',
    },
  });

  export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
  export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
  export type ButtonSpacing = VariantProps<
    typeof buttonInnerVariants
  >['spacing'];
  export type ButtonRounded = VariantProps<typeof buttonVariants>['rounded'];
  export type ButtonFontWeight = VariantProps<
    typeof buttonVariants
  >['fontWeight'];
  export type ButtonMotion = VariantProps<typeof buttonVariants>['motion'];
  export type ButtonPadding = VariantProps<typeof buttonVariants>['padding'];
  export type ButtonStatus = VariantProps<typeof buttonVariants>['status'];

  export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
    WithElementRef<HTMLAnchorAttributes> & {
      variant?: ButtonVariant;
      size?: ButtonSize;
      spacing?: ButtonSpacing;
      rounded?: ButtonRounded;
      fontWeight?: ButtonFontWeight;
      motion?: ButtonMotion;
      padding?: ButtonPadding;
      status?: ButtonStatus;
      loading?: boolean;
      loadingVariant?: 'spinner' | 'dots';
      justify?: 'between' | 'center';
      leftIcon?: Snippet<[]>;
      rightIcon?: Snippet<[]>;
      loadingIcon?: Snippet<[]>;
    };
</script>

<script lang="ts">
  import { className } from '@slink/utils/ui/className';

  import ButtonContent from './button-content.svelte';

  let {
    class: customClass,
    variant = 'default',
    size = 'default',
    spacing = 'normal',
    rounded,
    fontWeight = 'medium',
    motion = 'none',
    padding,
    status = 'active',
    loading = false,
    loadingVariant,
    justify,
    leftIcon,
    rightIcon,
    loadingIcon,
    ref = $bindable(null),
    href = undefined,
    target,
    type = 'button',
    disabled,
    children,
    onclick,
    ...restProps
  }: ButtonProps = $props();

  let currentStatus = $derived(disabled ? 'disabled' : status);
  let isButtonDisabled = $derived(disabled || loading);

  let classes = $derived(
    className(
      buttonVariants({
        variant,
        size,
        rounded,
        fontWeight,
        motion,
        padding,
        status: currentStatus,
      }),
      customClass,
    ),
  );

  let innerClasses = $derived(buttonInnerVariants({ spacing }));

  const handleClick = (e: any) => {
    if (isButtonDisabled) {
      return;
    }
    onclick?.(e);
  };
</script>

{#if href}
  <a
    bind:this={ref}
    data-slot="button"
    class={classes}
    href={disabled ? undefined : href}
    {target}
    aria-disabled={disabled}
    role={disabled ? 'link' : undefined}
    tabindex={disabled ? -1 : undefined}
    {...restProps}
  >
    <div class={innerClasses}>
      <ButtonContent
        {loading}
        {loadingVariant}
        {justify}
        {leftIcon}
        {rightIcon}
        {loadingIcon}
        {children}
      />
    </div>
  </a>
{:else}
  <button
    bind:this={ref}
    data-slot="button"
    class={classes}
    {type}
    disabled={isButtonDisabled}
    onclick={handleClick}
    {...restProps}
  >
    <div class={innerClasses}>
      <ButtonContent
        {loading}
        {loadingVariant}
        {justify}
        {leftIcon}
        {rightIcon}
        {loadingIcon}
        {children}
      />
    </div>
  </button>
{/if}
