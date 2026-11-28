import { type VariantProps, cva } from 'class-variance-authority';

export const scrollAreaViewportTheme = cva(
  'size-full min-w-0 rounded-[inherit] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-focus',
  {
    variants: {
      maxHeight: {
        none: '',
        sm: 'max-h-60',
        md: 'max-h-64',
        lg: 'max-h-[32.5rem]',
      },
    },
    defaultVariants: {
      maxHeight: 'none',
    },
  },
);

export const scrollAreaScrollbarTheme = cva(
  'flex touch-none select-none bg-transparent transition-colors',
  {
    variants: {
      orientation: {
        vertical: 'h-full w-2 p-0.5',
        horizontal: 'h-2 p-0.5 flex-col',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  },
);

export type ScrollAreaViewportVariants = VariantProps<
  typeof scrollAreaViewportTheme
>;
