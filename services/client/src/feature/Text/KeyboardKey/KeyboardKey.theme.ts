import { kbdVariants } from '@heroui/styles/components/kbd';
import { cva } from 'class-variance-authority';

// HeroUI kbd look: `kbd` (filled `--default` tone) and `kbd--light` (transparent).
// Legacy variant keys below keep their names and map onto those two.
const kbdFilled = kbdVariants({ variant: 'default' }).base();
const kbdLight = kbdVariants({ variant: 'light' }).base();

export const KeyboardKeyTheme = cva(
  'whitespace-nowrap font-mono transition-colors duration-200',
  {
    variants: {
      variant: {
        default: kbdFilled,
        subtle: `${kbdFilled} border border-border`,
        modern: `${kbdFilled} border border-border`,
        glass: `${kbdLight} border border-border`,
        minimal: `${kbdLight} border border-border`,
      },
      size: {
        xs: 'px-2 h-6 min-w-[1.5rem] text-xs',
        sm: 'px-2.5 h-7 min-w-[1.75rem] text-xs',
        md: 'px-3 h-8 min-w-[2rem] text-sm',
        lg: 'px-4 h-10 min-w-[2.5rem] text-base',
        xl: 'px-5 h-12 min-w-[3rem] text-lg',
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
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
      },
      shadow: {
        none: '',
        sm: 'shadow-surface',
        md: 'shadow-surface',
        lg: 'shadow-surface',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      rounded: 'md',
      fontWeight: 'medium',
      shadow: 'none',
    },
  },
);
