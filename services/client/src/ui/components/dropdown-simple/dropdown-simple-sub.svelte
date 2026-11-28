<script lang="ts">
  import { menuItemVariants } from '@heroui/styles/components/menu-item';
  import { DropdownMenu } from 'bits-ui';
  import type { Snippet } from 'svelte';

  import Icon from '@iconify/svelte';

  import {
    type DropdownSimpleContentVariant,
    type DropdownSimpleItemVariant,
    dropdownSimpleContentTheme,
    dropdownSimpleItemIconTheme,
    dropdownSimpleItemTextTheme,
    dropdownSimpleItemTheme,
  } from './dropdown-simple-item.theme';

  type Props = DropdownMenu.SubProps & {
    variant?: DropdownSimpleItemVariant;
    contentVariant?: DropdownSimpleContentVariant;
    icon?: Snippet;
    label?: Snippet;
    children?: Snippet;
  };

  let {
    variant = 'default',
    contentVariant = 'default',
    icon,
    label,
    children,
    ...props
  }: Props = $props();

  const submenu = menuItemVariants();
</script>

<DropdownMenu.Sub {...props}>
  <DropdownMenu.SubTrigger
    data-has-submenu="true"
    class={dropdownSimpleItemTheme({ variant })}
  >
    <div class={dropdownSimpleItemIconTheme()}>
      {@render icon?.()}
    </div>
    <span class={dropdownSimpleItemTextTheme()}>
      {@render label?.()}
    </span>
    <span class={submenu.indicator()} aria-hidden="true">
      <Icon icon="lucide:chevron-right" class="size-4" />
    </span>
  </DropdownMenu.SubTrigger>
  <DropdownMenu.SubContent
    sideOffset={4}
    class={dropdownSimpleContentTheme({ variant: contentVariant })}
  >
    {@render children?.()}
  </DropdownMenu.SubContent>
</DropdownMenu.Sub>
