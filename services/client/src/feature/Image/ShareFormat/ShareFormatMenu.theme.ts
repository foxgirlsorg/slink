import { tv } from 'tailwind-variants';
import type { VariantProps } from 'tailwind-variants';

export const shareFormatMenuTheme = tv({
  slots: {
    content: 'min-w-[180px]',
    item: 'pl-8!',
  },
  variants: {
    tone: {
      default: {},
      dark: {
        content: 'border-border bg-foreground text-background',
        item: 'text-background hover:bg-background/10 data-highlighted:bg-background/10 data-highlighted:text-background',
      },
    },
  },
  defaultVariants: {
    tone: 'default',
  },
});

export type ShareFormatMenuTone = NonNullable<
  VariantProps<typeof shareFormatMenuTheme>['tone']
>;
