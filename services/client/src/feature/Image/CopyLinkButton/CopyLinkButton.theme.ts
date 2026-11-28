import { tv } from 'tailwind-variants';
import type { VariantProps } from 'tailwind-variants';

// Button chrome comes from HeroUI's buttonVariants (see CopyLinkButton.svelte).
// These slots only size the icons and add the overlay hover motion.
export const copyLinkIconVariants = tv({
  slots: {
    icon: 'size-4 shrink-0 transition-transform duration-200',
    caretIcon: 'size-3 shrink-0',
  },
  variants: {
    variant: {
      toolbar: {},
      overlay: {
        icon: 'group-hover:scale-110',
      },
    },
  },
  defaultVariants: {
    variant: 'toolbar',
  },
});

export type CopyLinkButtonVariant = NonNullable<
  VariantProps<typeof copyLinkIconVariants>['variant']
>;
