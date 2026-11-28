import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

export const commentListItemTheme = cva(
  'group flex min-w-0 gap-3 rounded-xl p-3 transition-colors',
  {
    variants: {
      deleted: {
        true: 'opacity-60',
        false: '',
      },
      editing: {
        true: 'border-l-2 border-primary bg-accent-soft',
        false: 'hover:bg-surface-secondary',
      },
    },
    defaultVariants: {
      deleted: false,
      editing: false,
    },
  },
);

export type CommentListItemVariants = VariantProps<typeof commentListItemTheme>;
