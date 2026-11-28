import { buttonVariants as heroButtonVariants } from '@heroui/styles/components/button';
import { type VariantProps, tv } from 'tailwind-variants';

// HeroUI ghost icon-only button, compact 32px square for row actions.
export const actionsMenuTriggerTheme = tv({
  base: `${heroButtonVariants({ variant: 'ghost', isIconOnly: true })} h-8 w-8 rounded-md`,
  variants: {
    tone: {
      ghost: 'text-foreground-subtle hover:bg-muted hover:text-foreground-soft',
      dark: 'text-on-surface-inverse/40 hover:bg-on-surface-inverse/5 hover:text-on-surface-inverse/70 focus-visible:ring-on-surface-inverse/30',
    },
  },
  defaultVariants: {
    tone: 'ghost',
  },
});

type ThemeTone = VariantProps<typeof actionsMenuTriggerTheme>['tone'];

export type ActionsMenuTone = ThemeTone | 'surface';
