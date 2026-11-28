import { menuVariants } from '@heroui/styles/components/menu';
import { menuItemVariants } from '@heroui/styles/components/menu-item';
import { popoverVariants } from '@heroui/styles/components/popover';
import { cva } from 'class-variance-authority';

const heroItem = menuItemVariants();

/** Panel: HeroUI popover surface with the HeroUI menu layout. Never wider than the viewport. */
export const dropdownSimpleContentTheme = cva(
  [
    popoverVariants().base(),
    menuVariants(),
    'z-50 flex w-fit min-w-48 max-w-[calc(100vw-1rem)] origin-top flex-col overflow-x-hidden overflow-y-auto break-words p-1',
  ],
  {
    variants: {
      variant: {
        default: 'bg-overlay text-overlay-foreground',
        dark: 'bg-foreground text-background',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

/**
 * Row. HeroUI `menu-item` for layout, radius and focus. Hover, disabled and
 * loading states are bridged from the attributes and classes used here.
 */
export const dropdownSimpleItemTheme = cva(
  [
    heroItem.item(),
    'min-w-0 w-full max-w-full cursor-pointer gap-3 px-2 py-1.5 text-start text-sm font-normal',
  ],
  {
    variants: {
      variant: {
        default:
          'text-foreground data-highlighted:bg-default data-highlighted:text-foreground hover:bg-default hover:text-foreground',
        dark: 'text-background/80 data-highlighted:bg-background/10 data-highlighted:text-background hover:bg-background/10 hover:text-background',
      },
      danger: {
        true: 'text-danger hover:bg-danger-soft hover:text-danger-soft-foreground',
        false: '',
      },
      disabled: {
        true: 'pointer-events-none cursor-not-allowed opacity-50',
        false: '',
      },
      state: {
        normal: '',
        loading: 'pointer-events-none opacity-70',
      },
    },
    defaultVariants: {
      variant: 'default',
      danger: false,
      disabled: false,
      state: 'normal',
    },
  },
);

export const dropdownSimpleItemIconTheme = cva(
  'flex h-4 w-4 shrink-0 items-center justify-center',
);

/** Label: takes the spare width and truncates. */
export const dropdownSimpleItemTextTheme = cva('min-w-0 flex-1 truncate');

export type DropdownSimpleContentVariant = NonNullable<
  Parameters<typeof dropdownSimpleContentTheme>[0]
>['variant'];

export type DropdownSimpleItemVariant = NonNullable<
  Parameters<typeof dropdownSimpleItemTheme>[0]
>['variant'];
