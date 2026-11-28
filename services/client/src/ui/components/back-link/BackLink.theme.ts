import { linkVariants } from '@heroui/styles/components/link';
import { tv } from 'tailwind-variants';

// HeroUI link, in muted text with the arrow nudging left on hover.
export const backLinkVariants = tv({
  slots: {
    base: `${linkVariants().base()} group max-w-full min-w-0 gap-1.5 text-sm text-foreground-muted no-underline hover:text-foreground hover:no-underline`,
    icon: 'size-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5',
  },
});
