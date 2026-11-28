import { spinnerVariants } from '@heroui/styles/components/spinner';
import { cva } from 'class-variance-authority';

// HeroUI spinner (`spinner` + colour modifier). Sizes are utilities on top of
// the spinner base size (size-6). Colours come from the HeroUI accent token or
// `currentColor`, so the loader follows the surrounding text colour when asked.
const base = spinnerVariants({ color: 'current' });

export const LoaderTheme = cva(base, {
  variants: {
    variant: {
      default: 'text-primary',
      simple: 'text-current',
      subtle: 'text-current opacity-80',
      minimal: 'text-current',
      modern: 'text-primary',
    },
    size: {
      xs: 'size-3.5',
      sm: 'size-4',
      md: 'size-6',
      lg: 'size-8',
      xl: 'size-10',
    },
    speed: {
      default: 'animate-spin',
      slow: 'animate-spin-slow',
      smooth: 'animate-spin duration-1000 ease-in-out',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'sm',
    speed: 'default',
  },
});
