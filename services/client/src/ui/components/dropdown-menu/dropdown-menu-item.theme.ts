import { menuVariants } from '@heroui/styles/components/menu';
import { menuItemVariants } from '@heroui/styles/components/menu-item';
import { menuSectionVariants } from '@heroui/styles/components/menu-section';
import { popoverVariants } from '@heroui/styles/components/popover';
import { cva } from 'class-variance-authority';

const heroMenuItem = menuItemVariants();

/** Menu panel: HeroUI popover surface plus HeroUI menu layout. */
export const dropdownMenuContentClass = [
  popoverVariants().base(),
  menuVariants(),
].join(' ');

export const dropdownMenuSectionClass = menuSectionVariants();

/**
 * Menu row. HeroUI `menu-item` supplies height, radius, focus ring and the
 * hover/selected/disabled look. bits-ui sets `data-highlighted` (keyboard and
 * pointer highlight) and `data-disabled`, so those are bridged to utilities here.
 * Labels truncate (the label wrapper is `min-w-0 truncate`); shortcuts and icons never shrink.
 */
export const dropdownMenuItemTheme = cva(
  [
    heroMenuItem.item(),
    'min-w-0 max-w-full gap-2 px-2 py-1.5 text-sm font-normal text-foreground',
    'data-highlighted:bg-default data-highlighted:text-foreground',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
  ],
  {
    variants: {
      variant: {
        default: menuItemVariants({ variant: 'default' }).item(),
        destructive: [
          menuItemVariants({ variant: 'danger' }).item(),
          'data-highlighted:bg-danger-soft data-highlighted:text-danger-soft-foreground',
        ],
      },
      inset: {
        true: 'data-[inset]:ps-8',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      inset: false,
    },
  },
);

/** Label wrapper inside a menu row: takes the spare width and truncates. */
export const dropdownMenuLabelClass = 'min-w-0 flex-1 truncate text-start';

/** Shortcut text: never shrinks, sits at the end of the row. */
export const dropdownMenuShortcutClass =
  'ms-auto shrink-0 whitespace-nowrap text-xs tracking-widest text-foreground-muted';

export const dropdownMenuItemIconTheme = cva(
  'shrink-0 transition-colors duration-150',
  {
    variants: {
      variant: {
        default: 'text-foreground-muted',
        destructive: 'text-danger',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);
