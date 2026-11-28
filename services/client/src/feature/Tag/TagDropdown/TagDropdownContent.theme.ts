import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

// Tag dropdown surface: a plain HeroUI overlay (popover tone, border, overlay elevation).
const surface =
  'z-50 w-(--bits-popover-anchor-width) rounded-xl border border-border bg-overlay text-overlay-foreground shadow-overlay data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95';

export const tagDropdownContentVariants = cva(surface, {
  variants: {
    variant: {
      default: '',
      neon: '',
      minimal: '',
      subtle: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const tagDropdownDividerVariants = cva(
  'mx-3 my-1.5 border-t border-border',
  {
    variants: {
      variant: {
        default: '',
        neon: '',
        minimal: '',
        subtle: '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type TagDropdownContentVariants = VariantProps<
  typeof tagDropdownContentVariants
>;
export type TagDropdownDividerVariants = VariantProps<
  typeof tagDropdownDividerVariants
>;
