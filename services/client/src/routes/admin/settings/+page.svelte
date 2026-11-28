<script lang="ts">
  import { Subtitle, Title } from '@slink/feature/Text';

  import { page } from '$app/state';
  import Icon from '@iconify/svelte';
  import { fade } from 'svelte/transition';

  const globalSettings = $derived(page.data.globalSettings);
  const siteName = $derived(globalSettings?.customization?.siteName || 'Slink');

  const categories = [
    {
      title: 'Image Settings',
      description:
        'Configure image uploads, processing options, and URL sharing preferences',
      href: '/admin/settings/image',
      icon: 'solar:gallery-linear',
    },
    {
      title: 'Storage Configuration',
      description:
        'Configure storage providers, cache settings, and data management',
      href: '/admin/settings/storage',
      icon: 'solar:database-linear',
    },
    {
      title: 'Security Settings',
      description:
        'Manage user registration, access control, and authentication policies',
      href: '/admin/settings/security',
      icon: 'solar:shield-check-linear',
    },
    {
      title: 'Single Sign-On',
      description:
        'Manage SSO/OIDC identity providers for external authentication',
      href: '/admin/settings/sso',
      icon: 'solar:key-linear',
    },
    {
      title: 'Customization',
      description: 'Customize the site name, description, logo, and branding',
      href: '/admin/settings/customization',
      icon: 'solar:palette-linear',
    },
  ];
</script>

<svelte:head>
  <title>Settings | {siteName}</title>
</svelte:head>

<div class="flex w-full min-w-0 flex-col" in:fade={{ duration: 300 }}>
  <header class="mb-8 min-w-0">
    <Title>Settings</Title>
    <Subtitle
      >Configure your application preferences and manage system behavior</Subtitle
    >
  </header>

  <nav
    class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(16rem,1fr))]"
    aria-label="Settings categories"
  >
    {#each categories as category}
      <a
        href={category.href}
        class="group flex min-w-0 flex-col gap-4 rounded-3xl bg-surface p-5 shadow-surface transition-colors duration-200 hover:bg-surface-secondary"
      >
        <div class="flex min-w-0 items-start justify-between gap-3">
          <div
            class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-default transition-transform duration-300 group-hover:scale-105"
          >
            <Icon icon={category.icon} class="size-5 text-foreground" />
          </div>
          <Icon
            icon="ph:arrow-right"
            class="size-5 shrink-0 text-foreground-muted transition-all duration-300 opacity-0 -translate-x-2 group-hover:translate-x-0 group-hover:opacity-100"
          />
        </div>

        <div class="min-w-0">
          <h3
            class="mb-1 text-base font-semibold text-foreground [overflow-wrap:anywhere]"
          >
            {category.title}
          </h3>

          <p class="text-sm text-foreground-muted [overflow-wrap:anywhere]">
            {category.description}
          </p>
        </div>
      </a>
    {/each}
  </nav>
</div>
