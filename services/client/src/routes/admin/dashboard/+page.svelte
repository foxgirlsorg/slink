<script lang="ts">
  import {
    ImageAnalytics,
    LatestUsers,
    UserAnalytics,
  } from '@slink/feature/Analytics';
  import { Subtitle, Title } from '@slink/feature/Text';

  import { page } from '$app/state';
  import { fade } from 'svelte/transition';

  const globalSettings = $derived(page.data.globalSettings);
  const siteName = $derived(globalSettings?.customization?.siteName || 'Slink');
</script>

<svelte:head>
  <title>Dashboard | {siteName}</title>
</svelte:head>

<section in:fade={{ duration: 300 }} class="relative h-full min-w-0 grow">
  <div class="min-w-0 px-4 py-6 sm:px-6">
    <header class="mb-8 min-w-0">
      <Title>Dashboard</Title>
      <Subtitle>Overview of key metrics and activity</Subtitle>
    </header>

    <div
      class="grid h-full min-w-0 grid-cols-1 content-start gap-4 md:grid-cols-5"
    >
      <div class="col-span-1 h-96 min-w-0 md:col-span-3 xl:h-[40rem]">
        <ImageAnalytics />
      </div>
      <div class="col-span-1 h-96 min-w-0 md:col-span-2 xl:h-[40rem]">
        <UserAnalytics />
      </div>

      <div class="col-span-1 min-w-0 md:col-span-5">
        <LatestUsers />
      </div>
    </div>
  </div>
</section>
