import { buttonVariants } from '@heroui/styles/components/button';
import { chipVariants } from '@heroui/styles/components/chip';
import { closeButtonVariants } from '@heroui/styles/components/close-button';
import { inputGroupVariants } from '@heroui/styles/components/input-group';
import { listboxItemVariants } from '@heroui/styles/components/list-box-item';
import { popoverVariants } from '@heroui/styles/components/popover';
import { separatorVariants } from '@heroui/styles/components/separator';
import { surfaceVariants } from '@heroui/styles/components/surface';
import { type VariantProps, tv } from 'tailwind-variants';

// HeroUI input group frame. `primary` is the default field fill, `secondary` the tonal fill.
const fieldFrame = (variant: 'primary' | 'secondary') =>
  inputGroupVariants({ variant }).base();

// Container: a HeroUI input group that can also wrap its chips onto new lines.
export const filterContainerVariants = tv({
  base: 'relative flex min-w-0 max-w-full items-center gap-2 transition-colors duration-200',
  variants: {
    variant: {
      default: fieldFrame('primary'),
      neon: [
        fieldFrame('primary'),
        'focus-within:ring-2 focus-within:ring-focus/30',
      ],
      minimal: fieldFrame('primary'),
      subtle: fieldFrame('secondary'),
      pill: fieldFrame('primary'),
    },
    size: {
      sm: 'min-h-8 px-2 text-xs',
      md: 'min-h-9 px-3 text-sm',
      lg: 'min-h-11 px-4 text-base',
    },
    rounded: {
      md: 'rounded-md',
      lg: 'rounded-field',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
    disabled: {
      true: 'cursor-not-allowed opacity-50',
      false: '',
    },
    open: {
      true: '',
      false: '',
    },
    wrap: {
      true: 'h-auto flex-wrap py-1.5',
      false: 'flex-nowrap',
    },
    hasActiveSummary: {
      true: 'rounded-b-none border-b-0',
      false: '',
    },
  },
  compoundVariants: [
    {
      variant: 'pill',
      open: true,
      class: 'ring-2 ring-focus/30',
    },
  ],
  defaultVariants: {
    variant: 'default',
    size: 'md',
    rounded: 'lg',
    disabled: false,
    open: false,
    wrap: false,
    hasActiveSummary: false,
  },
});

export const filterIconBoxVariants = tv({
  base: 'flex size-7 shrink-0 items-center justify-center rounded-lg',
  variants: {
    variant: {
      default: 'bg-default text-foreground-muted',
      neon: 'bg-accent-soft text-accent-soft-foreground',
      minimal: 'bg-default text-foreground-muted',
      subtle: 'bg-transparent text-foreground-muted',
      pill: 'bg-default text-foreground-muted',
    },
  },
  defaultVariants: {
    variant: 'neon',
  },
});

export const filterIconGlyphVariants = tv({
  base: 'size-3.5 transition-colors',
  variants: {
    variant: {
      default: 'text-foreground-muted',
      neon: 'text-accent-soft-foreground',
      minimal: 'text-foreground-muted',
      subtle: 'text-foreground-subtle',
      pill: 'text-foreground-muted',
    },
  },
  defaultVariants: {
    variant: 'neon',
  },
});

export const filterLeadingIconVariants = tv({
  base: 'shrink-0 transition-colors',
  variants: {
    variant: {
      default: 'text-foreground-muted',
      neon: 'text-accent-soft-foreground',
      minimal: 'text-foreground-muted',
      subtle: 'text-foreground-subtle',
      pill: 'text-foreground-subtle',
    },
    size: {
      sm: 'size-3.5',
      md: 'size-4',
      lg: 'size-5',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export const filterFieldVariants = tv({
  base: 'min-w-0 flex-1 border-0 bg-transparent text-foreground outline-none placeholder:text-foreground-muted',
  variants: {
    size: {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
    },
    variant: {
      default: '',
      neon: '',
      minimal: '',
      subtle: '',
      pill: 'text-foreground-soft',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export const filterClearButtonVariants = tv({
  base: [closeButtonVariants({ variant: 'default' }), 'shrink-0'],
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
    },
    variant: {
      default: '',
      neon: 'text-accent-soft-foreground/70 hover:text-accent-soft-foreground',
      minimal: '',
      subtle: '',
      pill: 'text-foreground-subtle hover:text-foreground-soft',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});

export const filterDividerVariants = tv({
  variants: {
    orientation: {
      vertical: [
        separatorVariants({ orientation: 'vertical' }),
        'mx-0.5 h-4 shrink-0',
      ],
      horizontal: [
        separatorVariants({ orientation: 'horizontal' }),
        'w-full shrink-0',
      ],
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

// Groups wrap their items, so each item keeps its own width on narrow screens.
export const filterGroupVariants = tv({
  base: 'flex min-w-0 max-w-full flex-wrap items-center',
  variants: {
    direction: {
      row: 'flex-row',
      col: 'w-full flex-col',
      responsive: 'w-full flex-col',
    },
    breakpoint: {
      sm: '',
      md: '',
      lg: '',
    },
    gap: {
      none: 'gap-0',
      sm: 'gap-2',
      md: 'gap-3',
      lg: 'gap-4',
    },
    grow: {
      true: 'flex-1',
      false: '',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      none: '',
    },
  },
  compoundVariants: [
    {
      direction: 'responsive',
      breakpoint: 'sm',
      class: 'sm:w-auto sm:flex-row sm:items-center',
    },
    {
      direction: 'responsive',
      breakpoint: 'md',
      class: 'md:w-auto md:flex-row md:items-center',
    },
    {
      direction: 'responsive',
      breakpoint: 'lg',
      class: 'lg:w-auto lg:flex-row lg:items-center',
    },
  ],
  defaultVariants: {
    direction: 'row',
    breakpoint: 'lg',
    gap: 'md',
    grow: false,
    align: 'center',
  },
});

export const filterChipVariants = tv({
  base: 'min-w-0 max-w-full text-xs',
  variants: {
    tone: {
      muted: chipVariants({
        variant: 'tertiary',
        color: 'default',
        size: 'sm',
      }).base(),
      accent: chipVariants({
        variant: 'soft',
        color: 'accent',
        size: 'sm',
      }).base(),
    },
  },
  defaultVariants: {
    tone: 'muted',
  },
});

export const filterChipValueVariants = tv({
  base: 'min-w-0 truncate font-medium',
  variants: {
    maxWidth: {
      sm: 'max-w-[120px]',
      md: 'max-w-[160px]',
      lg: 'max-w-[240px]',
      none: '',
    },
  },
  defaultVariants: {
    maxWidth: 'md',
  },
});

export const filterContentVariants = tv({
  base: [
    popoverVariants().base(),
    'z-50 w-(--bits-popover-anchor-width) max-w-[calc(100vw-1.5rem)] overflow-hidden p-1',
  ],
  variants: {
    variant: {
      default: 'border border-border/80',
      neon: 'border border-border/60 ring-1 ring-focus/20',
      minimal: 'border border-border/60',
      subtle: 'border border-border/60',
      pill: 'rounded-3xl border border-border/60',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const filterItemVariants = tv({
  base: [
    listboxItemVariants({ variant: 'default' }).item(),
    'w-full cursor-pointer select-none text-sm font-medium',
  ],
  variants: {
    variant: {
      default:
        'data-[selected]:bg-accent-soft data-[selected]:text-accent-soft-foreground',
      neon: 'data-[selected]:bg-accent-soft data-[selected]:text-accent-soft-foreground',
      minimal:
        'text-foreground-soft data-[selected]:bg-default data-[selected]:text-foreground',
      subtle:
        'text-foreground-soft data-[selected]:bg-default data-[selected]:text-foreground',
      pill: 'data-[selected]:bg-accent-soft data-[selected]:text-accent-soft-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const filterItemIconVariants = tv({
  base: 'size-4 shrink-0',
  variants: {
    variant: {
      default: 'text-foreground-muted',
      neon: 'text-accent-soft-foreground',
      minimal: 'text-foreground-muted',
      subtle: 'text-foreground-subtle',
      pill: 'text-foreground-muted',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const filterItemCountVariants = tv({
  base: 'shrink-0 rounded-md px-2 py-0.5 text-xs font-medium',
  variants: {
    variant: {
      default: 'bg-accent-soft text-accent-soft-foreground',
      neon: 'bg-accent-soft text-accent-soft-foreground',
      minimal: 'border border-border/50 bg-default text-foreground-muted',
      subtle: 'text-foreground-subtle',
      pill: 'bg-accent-soft text-accent-soft-foreground',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const filterScrollVariants = tv({
  base: [
    'overflow-x-hidden overflow-y-auto',
    '[scrollbar-width:thin]',
    '[scrollbar-color:var(--color-border-strong)_transparent]',
    '[&::-webkit-scrollbar]:w-1.5',
    '[&::-webkit-scrollbar-track]:bg-transparent',
    '[&::-webkit-scrollbar-thumb]:rounded-full',
    '[&::-webkit-scrollbar-thumb]:bg-border-strong',
    'hover:[&::-webkit-scrollbar-thumb]:bg-ring',
  ],
  variants: {
    maxHeight: {
      sm: 'max-h-[240px]',
      md: 'max-h-[320px]',
      lg: 'max-h-[400px]',
      xl: 'max-h-[520px]',
    },
  },
  defaultVariants: {
    maxHeight: 'lg',
  },
});

export const filterSummaryVariants = tv({
  slots: {
    root: [
      surfaceVariants({ variant: 'secondary' }),
      'flex min-w-0 max-w-full flex-wrap items-center gap-x-2 gap-y-1.5 rounded-b-lg border border-t-0 border-border/60 px-3 py-2 text-sm',
    ],
    leadIcon: 'size-3.5 shrink-0 text-primary',
    summary: 'min-w-0 text-foreground-soft',
    summaryLabel: 'hidden sm:inline',
    summaryCount: 'font-semibold text-primary',
    clearButton: [
      buttonVariants({ variant: 'ghost', size: 'sm' }),
      'ml-auto shrink-0 whitespace-nowrap text-foreground-subtle hover:text-danger',
    ],
  },
});

export type FilterVariant = NonNullable<
  VariantProps<typeof filterContainerVariants>['variant']
>;
export type FilterSize = NonNullable<
  VariantProps<typeof filterContainerVariants>['size']
>;
export type FilterRounded = NonNullable<
  VariantProps<typeof filterContainerVariants>['rounded']
>;
export type FilterScrollMaxHeight = NonNullable<
  VariantProps<typeof filterScrollVariants>['maxHeight']
>;
