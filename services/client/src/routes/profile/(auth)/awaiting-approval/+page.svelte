<script lang="ts">
  import {
    Banner,
    BannerAction,
    BannerContainer,
    BannerContent,
    BannerIcon,
  } from '@slink/feature/Layout';
  import { CopyableText } from '@slink/feature/Text';
  import * as Card from '@slink/ui/components/card';

  import { page } from '$app/state';
  import Icon from '@iconify/svelte';
  import { fly } from 'svelte/transition';

  import type { PageServerData } from './$types';

  interface Props {
    data: PageServerData;
  }

  let { data }: Props = $props();

  const globalSettings = $derived(page.data.globalSettings);
  const siteName = $derived(globalSettings?.customization?.siteName || 'Slink');
</script>

<svelte:head>
  <title
    >{data.status === 'active' ? 'Account Approved' : 'Awaiting Approval'} | {siteName}</title
  >
</svelte:head>

{#if data.status === 'inactive' || data.status === 'suspended'}
  <div
    class="mx-auto my-auto w-full max-w-4xl min-w-0 px-4 py-8 sm:px-6"
    in:fly={{ y: 20, duration: 500, delay: 100 }}
  >
    <div class="mb-8 flex min-w-0 items-center justify-start gap-4 sm:gap-6">
      <div
        class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-warning-soft text-warning-soft-foreground"
      >
        <Icon icon="lucide:hourglass" class="size-7" />
      </div>
      <div class="min-w-0 text-left">
        <h1
          class="mb-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Review in Progress
        </h1>
        <p class="text-base text-foreground-muted [overflow-wrap:anywhere]">
          Your account is currently under review
        </p>
      </div>
    </div>

    <div class="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
      <Card.Root
        class="h-full min-w-0 rounded-2xl p-5 sm:p-6"
        elevation="raised"
        fadeIn
      >
        <div class="flex min-w-0 items-start gap-4">
          <div
            class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-foreground"
          >
            <Icon icon="lucide:clock" class="size-6" />
          </div>
          <div class="min-w-0 flex-1">
            <h3
              class="mb-2 text-lg font-semibold tracking-tight text-foreground"
            >
              What happens next?
            </h3>
            <p
              class="leading-relaxed text-foreground-muted [overflow-wrap:anywhere]"
            >
              Your account is being reviewed and will be activated once
              approved. Please check back later for updates on your account
              status.
            </p>
          </div>
        </div>
      </Card.Root>

      <Card.Root
        class="h-full min-w-0 rounded-2xl p-5 sm:p-6"
        elevation="raised"
        fadeIn
      >
        <div class="flex min-w-0 items-start gap-4">
          <div
            class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-foreground"
          >
            <Icon icon="lucide:help-circle" class="size-6" />
          </div>
          <div class="min-w-0 flex-1">
            <h3
              class="mb-2 text-lg font-semibold tracking-tight text-foreground"
            >
              Need help?
            </h3>
            <p
              class="leading-relaxed text-foreground-muted [overflow-wrap:anywhere]"
            >
              Contact the administrator if you have questions about your account
              or the review process.
            </p>
          </div>
        </div>
      </Card.Root>
    </div>

    <BannerContainer class="mt-8">
      <Banner variant="info">
        {#snippet icon()}
          <BannerIcon variant="info" icon="lucide:id-card" />
        {/snippet}
        {#snippet content()}
          <BannerContent
            title="Your Account Reference"
            description="Provide this ID when contacting the administrator"
          />
        {/snippet}
        {#snippet action()}
          <div class="flex min-w-0 max-w-full items-center">
            <CopyableText
              text={data.userId}
              class="min-w-0 max-w-full text-sm font-mono font-semibold [overflow-wrap:anywhere]"
            />
          </div>
        {/snippet}
      </Banner>

      {#if page.data.globalSettings?.access?.allowUnauthenticatedAccess}
        <Banner variant="neutral">
          {#snippet icon()}
            <BannerIcon variant="neutral" icon="lucide:home" />
          {/snippet}
          {#snippet content()}
            <BannerContent
              title="Explore while you wait"
              description="Browse the platform features"
            />
          {/snippet}
          {#snippet action()}
            <BannerAction variant="neutral" href="/explore" text="Explore" />
          {/snippet}
        </Banner>
      {/if}
    </BannerContainer>
  </div>
{/if}

{#if data.status === 'active'}
  <div
    class="mx-auto my-auto w-full max-w-4xl min-w-0 px-4 py-8 sm:px-6"
    in:fly={{ y: 20, duration: 500, delay: 100 }}
  >
    <div class="mb-8 flex min-w-0 items-center justify-start gap-4 sm:gap-6">
      <div
        class="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-success-soft text-success-soft-foreground"
      >
        <Icon icon="lucide:check-circle" class="size-7" />
      </div>
      <div class="min-w-0 text-left">
        <h1
          class="mb-1 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Welcome Aboard
        </h1>
        <p class="text-base text-foreground-muted [overflow-wrap:anywhere]">
          Your account has been approved and activated
        </p>
      </div>
    </div>

    <div class="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
      <Card.Root
        class="h-full min-w-0 rounded-2xl p-5 sm:p-6"
        elevation="raised"
        fadeIn
      >
        <div class="flex min-w-0 items-start gap-4">
          <div
            class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-success-soft text-success-soft-foreground"
          >
            <Icon icon="lucide:sparkles" class="size-6" />
          </div>
          <div class="min-w-0 flex-1">
            <h3
              class="mb-2 text-lg font-semibold tracking-tight text-foreground"
            >
              All Features Unlocked
            </h3>
            <p
              class="leading-relaxed text-foreground-muted [overflow-wrap:anywhere]"
            >
              Upload, share, and manage your content with full access to all
              platform features. Start creating and sharing your content.
            </p>
          </div>
        </div>
      </Card.Root>

      <Card.Root
        class="h-full min-w-0 rounded-2xl p-5 sm:p-6"
        elevation="raised"
        fadeIn
      >
        <div class="flex min-w-0 items-start gap-4">
          <div
            class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-soft-foreground"
          >
            <Icon icon="lucide:rocket" class="size-6" />
          </div>
          <div class="min-w-0 flex-1">
            <h3
              class="mb-2 text-lg font-semibold tracking-tight text-foreground"
            >
              Ready to get started?
            </h3>
            <p
              class="leading-relaxed text-foreground-muted [overflow-wrap:anywhere]"
            >
              Sign in to your account to begin using all the platform features
              or explore the public gallery to see what others are sharing.
            </p>
          </div>
        </div>
      </Card.Root>
    </div>

    <BannerContainer class="mt-8">
      <Banner variant="info">
        {#snippet icon()}
          <BannerIcon variant="info" icon="lucide:log-in" />
        {/snippet}
        {#snippet content()}
          <BannerContent
            title="Ready to continue"
            description="Sign in to access all platform features"
          />
        {/snippet}
        {#snippet action()}
          <BannerAction
            variant="info"
            href={page.data.gatewayUrl}
            text="Sign In"
          />
        {/snippet}
      </Banner>
    </BannerContainer>
  </div>
{/if}
