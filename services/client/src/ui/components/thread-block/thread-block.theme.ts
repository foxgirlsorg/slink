import { type VariantProps, tv } from 'tailwind-variants';

const control =
  'group relative inline-flex w-fit max-w-full items-center gap-1 self-start rounded-sm text-xs font-medium text-foreground-muted outline-none hover:text-foreground before:absolute before:inset-x-0 before:-inset-y-3.5 before:content-[""] focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const rail = 'border-l-2 border-border pl-3 pr-3';

export const threadBlock = tv({
  slots: {
    root: 'flex min-w-0 flex-col gap-2.5',
    row: 'min-w-0 text-[13px] text-foreground-muted [overflow-wrap:anywhere]',
    content:
      'overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none',
    panel: 'flex min-w-0 flex-col gap-2.5',
    trigger: control,
    more: control,
    chevron:
      'size-3.5 shrink-0 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none',
    moreChevron: 'size-3.5 shrink-0',
  },
  variants: {
    latest: {
      true: { root: rail },
      false: { panel: rail },
    },
  },
  defaultVariants: {
    latest: true,
  },
});

export type ThreadBlockVariants = VariantProps<typeof threadBlock>;
