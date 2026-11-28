import { cva } from 'class-variance-authority';

export const dropzoneInputTheme = cva([
  'relative flex w-full min-w-0 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl',
  'outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background',
]);

export const dropzoneOverlayTheme = cva(
  'transition-opacity duration-200 motion-reduce:transition-none',
  {
    variants: {
      visible: {
        true: 'opacity-100',
        false: 'opacity-0',
      },
    },
    defaultVariants: {
      visible: false,
    },
  },
);
