import { tv } from 'tailwind-variants';

export const accentIcon = tv({
  base: 'flex items-center justify-center shrink-0 rounded-full bg-accent-soft text-accent-soft-foreground',
  variants: {
    size: {
      md: 'h-10 w-10',
      lg: 'h-12 w-12',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
