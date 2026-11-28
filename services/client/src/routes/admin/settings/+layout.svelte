<script lang="ts">
  import type { Snippet } from 'svelte';

  import { page } from '$app/state';
  import Icon from '@iconify/svelte';

  import { useSettingsPage } from '@slink/lib/state/SettingsPage.svelte';

  let { data, children }: { data: any; children: Snippet } = $props();

  useSettingsPage(data.adminSettings);

  // Same titles, hrefs and icons as the category grid on the index page.
  const navItems = [
    {
      title: 'Image Settings',
      href: '/admin/settings/image',
      icon: 'solar:gallery-linear',
    },
    {
      title: 'Storage Configuration',
      href: '/admin/settings/storage',
      icon: 'solar:database-linear',
    },
    {
      title: 'Security Settings',
      href: '/admin/settings/security',
      icon: 'solar:shield-check-linear',
    },
    {
      title: 'Single Sign-On',
      href: '/admin/settings/sso',
      icon: 'solar:key-linear',
    },
    {
      title: 'Customization',
      href: '/admin/settings/customization',
      icon: 'solar:palette-linear',
    },
  ];

  const pathname = $derived(page.url.pathname.replace(/\/$/, ''));
  const isIndex = $derived(pathname === '/admin/settings');

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
</script>

<div
  class="mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10 lg:py-8"
>
  {#if !isIndex}
    <nav
      aria-label="Settings"
      class="min-w-0 lg:sticky lg:top-20 lg:w-56 lg:shrink-0 lg:self-start"
    >
      <ul class="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {#each navItems as item (item.href)}
          {@const active = isActive(item.href)}
          <li class="shrink-0">
            <a
              href={item.href}
              aria-current={active ? 'page' : undefined}
              class="flex h-9 items-center gap-2 whitespace-nowrap rounded-xl px-3 text-sm transition-colors duration-150 {active
                ? 'bg-default font-medium text-foreground'
                : 'text-foreground-muted hover:bg-default/60 hover:text-foreground'}"
            >
              <Icon icon={item.icon} class="size-4 shrink-0" />
              <span>{item.title}</span>
            </a>
          </li>
        {/each}
      </ul>
    </nav>
  {/if}

  <div class={isIndex ? 'min-w-0 w-full' : 'min-w-0 flex-1 max-w-3xl'}>
    {@render children()}
  </div>
</div>
