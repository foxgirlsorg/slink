import { alertDialogVariants } from '@heroui/styles/components/alert-dialog';
import { closeButtonVariants } from '@heroui/styles/components/close-button';
import { modalVariants } from '@heroui/styles/components/modal';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

export type ModalVariant =
  'blue' | 'green' | 'purple' | 'amber' | 'neutral' | 'danger';
export type ModalBackdrop = 'enabled' | 'subtle' | 'disabled';
export type ModalAnimation = 'fade' | 'slide' | 'none';
export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type ModalBackground = 'glass' | 'frosted' | 'solid';

/** HeroUI modal slots (`modal__*` classes). Shared by every overlay dialog. */
const heroModal = modalVariants({ size: 'md', scroll: 'inside' });

/**
 * Backdrop behind dialogs. HeroUI `modal__backdrop` + tone. Animation uses the
 * `data-state` attributes that bits-ui emits.
 */
export const modalOverlayVariants = cva('z-50', {
  variants: {
    backdrop: {
      enabled: heroModal.backdrop({ variant: 'opaque' }),
      subtle: heroModal.backdrop({ variant: 'opaque' }),
      disabled: heroModal.backdrop({ variant: 'transparent' }),
    },
    animation: {
      fade: 'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-300',
      slide:
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-300',
      none: '',
    },
  },
  defaultVariants: { backdrop: 'enabled', animation: 'fade' },
});

/** Width steps kept from the app scale; HeroUI supplies surface, radius and padding. */
const dialogWidth: Record<ModalSize, string> = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
  '2xl': 'sm:max-w-6xl',
};

/**
 * Dialog panel (bits-ui content). Fits a 320px phone: width is capped to the
 * viewport minus 2rem, height is capped and the panel scrolls internally.
 */
export const modalContentVariants = cva(
  [
    heroModal.dialog(),
    'group fixed left-[50%] top-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] max-h-[calc(100dvh-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 overflow-y-auto overflow-x-hidden p-6 break-words',
  ],
  {
    variants: {
      size: dialogWidth,
      animation: {
        fade: [
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[state=closed]:duration-200 data-[state=open]:duration-300',
        ],
        slide: [
          'data-[state=open]:animate-in data-[state=closed]:animate-out',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:slide-out-to-bottom-4 data-[state=open]:slide-in-from-bottom-4',
          'data-[state=closed]:duration-200 data-[state=open]:duration-300',
        ],
        none: '',
      },
      background: {
        glass: 'bg-overlay',
        frosted: 'bg-overlay',
        solid: 'bg-overlay',
      },
    },
    defaultVariants: { size: 'md', animation: 'fade', background: 'frosted' },
  },
);

export const modalAccentVariants = cva('', {
  variants: {
    variant: {
      blue: '',
      green: '',
      purple: '',
      amber: '',
      neutral: '',
      danger: '',
    },
  },
  defaultVariants: { variant: 'blue' },
});

/** Legacy modal color -> HeroUI alert-dialog status. */
export const modalStatus: Record<
  ModalVariant,
  'accent' | 'success' | 'warning' | 'default' | 'danger'
> = {
  blue: 'accent',
  green: 'success',
  purple: 'accent',
  amber: 'warning',
  neutral: 'default',
  danger: 'danger',
};

/** Header icon bubble, HeroUI `alert-dialog__icon` in the matching status. */
export const modalHeaderIconContainerVariants = cva('', {
  variants: {
    variant: {
      blue: alertDialogVariants({ status: modalStatus.blue }).icon(),
      green: alertDialogVariants({ status: modalStatus.green }).icon(),
      purple: alertDialogVariants({ status: modalStatus.purple }).icon(),
      amber: alertDialogVariants({ status: modalStatus.amber }).icon(),
      neutral: alertDialogVariants({ status: modalStatus.neutral }).icon(),
      danger: alertDialogVariants({ status: modalStatus.danger }).icon(),
    },
  },
  defaultVariants: { variant: 'blue' },
});

export const modalHeaderIconVariants = cva(
  ['flex shrink-0 items-center justify-center [&>svg]:size-5'],
  {
    variants: {
      variant: {
        blue: '',
        green: '',
        purple: '',
        amber: '',
        neutral: '',
        danger: '',
      },
    },
    defaultVariants: {
      variant: 'blue',
    },
  },
);

/** HeroUI header, heading, footer and body slot classes for dialog parts. */
export const modalHeaderClass = heroModal.header();
export const modalHeadingClass = heroModal.heading();
export const modalFooterClass = heroModal.footer();

/** Dialog close (X) button, HeroUI close-button, positioned top-right. */
export const modalCloseButtonClass = [
  closeButtonVariants({ variant: 'default' }),
  'absolute end-4 top-4 size-8 rounded-full',
].join(' ');

export const modalFooterSubmitVariants = cva(['flex-1'], {
  variants: {
    variant: {
      default: '',
      success: '',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const buttonVariantMap: Record<ModalVariant, string> = {
  blue: 'outline-blue',
  green: 'outline-green',
  purple: 'outline-accent',
  amber: 'outline-amber',
  neutral: 'outline-blue',
  danger: 'outline-danger',
};

export type ModalOverlayVariants = VariantProps<typeof modalOverlayVariants>;
export type ModalContentVariants = VariantProps<typeof modalContentVariants>;
export type ModalAccentVariants = VariantProps<typeof modalAccentVariants>;
export type ModalHeaderIconContainerVariants = VariantProps<
  typeof modalHeaderIconContainerVariants
>;
export type ModalHeaderIconVariants = VariantProps<
  typeof modalHeaderIconVariants
>;
