import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

// Option cards in a radio group. Built from HeroUI tokens: card surface, field
// border, accent (or danger) soft fill when checked. bits-ui reports the
// selection as data-state, so the checked styles use group-data-[state=checked].
export const RadioGroupCardTheme = cva(
  [
    'group w-full cursor-pointer text-left',
    'flex items-start gap-3 rounded-field border border-border bg-card p-3',
    'outline-none transition-colors duration-150',
    'focus-visible:ring-[3px] focus-visible:ring-focus/50',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'data-[state=unchecked]:hover:bg-default-soft',
  ],
  {
    variants: {
      tone: {
        default:
          'data-[state=checked]:border-primary data-[state=checked]:bg-accent-soft',
        danger:
          'data-[state=checked]:border-danger data-[state=checked]:bg-danger-soft',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
);

export const RadioGroupCardIndicatorTheme = cva(
  [
    'mt-0.5 flex aspect-square size-4 shrink-0 items-center justify-center',
    'rounded-full border border-field-border bg-field shadow-field transition-colors',
  ],
  {
    variants: {
      tone: {
        default:
          'group-data-[state=checked]:border-transparent group-data-[state=checked]:bg-primary',
        danger:
          'group-data-[state=checked]:border-transparent group-data-[state=checked]:bg-danger',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
);

export const RadioGroupCardDotTheme = cva('size-2 fill-current', {
  variants: {
    tone: {
      default: 'text-accent-foreground',
      danger: 'text-danger-foreground',
    },
  },
  defaultVariants: {
    tone: 'default',
  },
});

export const RadioGroupCardBodyTheme = cva('min-w-0 flex-1 space-y-0.5');

export const RadioGroupCardTitleTheme = cva(
  'block text-sm font-medium text-foreground',
  {
    variants: {
      tone: {
        default: '',
        danger: 'group-data-[state=checked]:text-danger',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
);

export const RadioGroupCardDescriptionTheme = cva(
  'block text-xs text-foreground-muted',
);

export type RadioGroupCardTone = NonNullable<
  VariantProps<typeof RadioGroupCardTheme>['tone']
>;
