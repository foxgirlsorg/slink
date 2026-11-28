<script lang="ts" module>
  import { chipVariants } from '@heroui/styles/components/chip';
  import { type VariantProps, cva } from 'class-variance-authority';

  // HeroUI soft chips. `indigo` and `blue` use the HeroUI accent (brand) tint;
  // `slate` uses the neutral default tint.
  const soft = (
    color: 'accent' | 'success' | 'warning' | 'danger' | 'default',
  ) => chipVariants({ color, variant: 'soft' }).base();

  const pillVariants = cva(
    'group inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50',
    {
      variants: {
        variant: {
          indigo: soft('accent'),
          blue: soft('accent'),
          emerald: soft('success'),
          amber: soft('warning'),
          rose: soft('danger'),
          slate: soft('default'),
        },
      },
      defaultVariants: {
        variant: 'indigo',
      },
    },
  );

  export type PillVariant = VariantProps<typeof pillVariants>['variant'];
</script>

<script lang="ts">
  import Icon from '@iconify/svelte';

  interface Props {
    label: string;
    icon?: string;
    variant?: PillVariant;
    disabled?: boolean;
    onRemove?: () => void;
  }

  let {
    label,
    icon,
    variant = 'indigo',
    disabled = false,
    onRemove,
  }: Props = $props();
</script>

<span
  class={pillVariants({ variant })}
  class:opacity-50={disabled}
  class:cursor-not-allowed={disabled}
>
  {#if icon}
    <Icon {icon} class="w-3.5 h-3.5 shrink-0" />
  {/if}
  <span class="min-w-0 truncate font-medium">{label}</span>
  <button
    type="button"
    onclick={onRemove}
    {disabled}
    class="-mr-1 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors hover:bg-foreground/10 disabled:pointer-events-none"
  >
    <Icon
      icon="ph:x"
      class="h-3 w-3 opacity-50 transition-opacity group-hover:opacity-100"
    />
  </button>
</span>
