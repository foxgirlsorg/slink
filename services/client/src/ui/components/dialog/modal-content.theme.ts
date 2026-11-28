import { alertVariants } from '@heroui/styles/components/alert';
import { cva } from 'class-variance-authority';

export type NoticeVariant = 'info' | 'warning' | 'success';

const notice = {
  info: alertVariants({ status: 'accent' }),
  warning: alertVariants({ status: 'warning' }),
  success: alertVariants({ status: 'success' }),
} as const;

/** HeroUI alert surface for the in-dialog notice card. */
export const noticeContainer = cva('min-w-0 max-w-full', {
  variants: {
    variant: {
      info: notice.info.base(),
      warning: notice.warning.base(),
      success: notice.success.base(),
    },
  },
  defaultVariants: {
    variant: 'info',
  },
});

/** HeroUI alert indicator (icon bubble). */
export const noticeIconContainer = cva('', {
  variants: {
    variant: {
      info: notice.info.indicator(),
      warning: notice.warning.indicator(),
      success: notice.success.indicator(),
    },
  },
  defaultVariants: {
    variant: 'info',
  },
});

export const noticeIcon = cva(['[&>svg]:size-4 [&>svg]:shrink-0'], {
  variants: {
    variant: {
      info: '',
      warning: '',
      success: '',
    },
  },
  defaultVariants: {
    variant: 'info',
  },
});

export const noticeTitle = cva(
  [
    'text-sm font-semibold leading-tight mb-1 break-words [overflow-wrap:anywhere]',
  ],
  {
    variants: {
      variant: {
        info: notice.info.title(),
        warning: notice.warning.title(),
        success: notice.success.title(),
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  },
);

export const noticeText = cva(
  [
    'text-sm leading-relaxed text-foreground-muted break-words [overflow-wrap:anywhere]',
  ],
  {
    variants: {
      variant: {
        info: '',
        warning: '',
        success: '',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  },
);
