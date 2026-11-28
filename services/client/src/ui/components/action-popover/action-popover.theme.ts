import { closeButtonVariants } from '@heroui/styles/components/close-button';
import { popoverVariants } from '@heroui/styles/components/popover';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

// HeroUI popover surface: overlay background, overlay radius and shadow.
const popoverBase = popoverVariants().base();

export const ActionPopoverContentTheme = cva(
  [
    popoverBase,
    'z-50 border outline-none',
    'data-[state=open]:animate-in data-[state=closed]:animate-out',
    'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
    'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
    'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
    'origin-(--bits-popover-content-transform-origin)',
  ],
  {
    variants: {
      tone: {
        default: 'border-border/80 text-foreground',
        success: 'border-success-border/80 text-foreground',
        danger: 'border-danger-border/80 text-foreground',
      },
      size: {
        sm: 'p-3',
        md: 'p-4',
        lg: 'p-5',
      },
    },
    defaultVariants: {
      tone: 'default',
      size: 'md',
    },
  },
);

export const ActionPopoverHeaderTheme = cva(
  'flex items-start justify-between gap-3',
);

export const ActionPopoverIconBoxTheme = cva(
  [
    'flex h-10 w-10 shrink-0 items-center justify-center',
    'rounded-full shadow-sm',
  ],
  {
    variants: {
      tone: {
        default: 'bg-accent-soft text-accent-soft-foreground',
        success: 'bg-success-soft text-success-soft-foreground',
        danger: 'bg-danger-soft text-danger-soft-foreground',
      },
    },
    defaultVariants: {
      tone: 'default',
    },
  },
);

export const ActionPopoverTitleBlockTheme = cva('flex min-w-0 flex-col');

export const ActionPopoverTitleTheme = cva(
  'text-sm font-semibold text-foreground',
);

export const ActionPopoverDescriptionTheme = cva(
  'text-xs text-foreground-muted',
);

export const ActionPopoverActionsTheme = cva(
  'flex shrink-0 items-center gap-1',
);

// HeroUI close button, sized to sit in the popover header.
export const ActionPopoverCloseTheme = cva(
  `${closeButtonVariants()} h-7 w-7 cursor-pointer`,
);

export const ActionPopoverBodyTheme = cva('', {
  variants: {
    hasHeader: {
      true: 'mt-4',
      false: '',
    },
  },
  defaultVariants: {
    hasHeader: false,
  },
});

export const ActionPopoverFooterTheme = cva('mt-4 flex items-center gap-2');

export const ActionPopoverArrowTheme = cva('fill-current text-popover');

export type ActionPopoverTone = NonNullable<
  VariantProps<typeof ActionPopoverContentTheme>['tone']
>;
export type ActionPopoverSize = NonNullable<
  VariantProps<typeof ActionPopoverContentTheme>['size']
>;
