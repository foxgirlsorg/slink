import { cva } from 'class-variance-authority';

export const TitleTheme = cva(
  'text-foreground tracking-tight [overflow-wrap:anywhere]',
  {
    variants: {
      size: {
        sm: 'text-xl',
        md: 'text-2xl sm:text-3xl',
        lg: 'text-3xl',
        xl: 'text-4xl',
      },
      weight: {
        semibold: 'font-semibold',
        bold: 'font-bold',
      },
    },
    defaultVariants: {
      size: 'lg',
      weight: 'semibold',
    },
  },
);
