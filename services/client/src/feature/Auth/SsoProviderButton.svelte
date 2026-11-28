<script lang="ts" module>
  import { buttonVariants } from '@heroui/styles/components/button';
  import { tv } from 'tailwind-variants';

  // Provider buttons are HeroUI outline buttons. Brand colors live on the
  // provider icon only, so the button itself stays neutral in every theme.
  export const ssoButtonVariants = tv({
    base: buttonVariants({ variant: 'outline', size: 'lg', fullWidth: true }),
    variants: {
      provider: {
        google: '',
        authentik: '',
        keycloak: '',
        authelia: '',
        pocketid: '',
      },
    },
  });

  export const ssoButtonInnerVariants = tv({
    base: 'inline-flex min-w-0 items-center justify-center gap-2 whitespace-nowrap',
    variants: {
      provider: {
        google: '',
        authentik: '',
        keycloak: '',
        authelia: '',
        pocketid: '',
      },
    },
  });
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';

  import { type OAuthProvider } from '@slink/lib/auth/oauth';

  import { className } from '@slink/utils/ui/className';
  import { routes } from '@slink/utils/url';

  import ProviderIcon from './ProviderIcon/ProviderIcon.svelte';

  interface Props {
    provider: OAuthProvider;
    icon?: Snippet;
    label?: Snippet;
    onclick?: () => void;
    class?: string;
  }

  let { provider, icon, label, onclick, class: customClass }: Props = $props();

  let outerClasses = $derived(
    className(
      ssoButtonVariants({ provider: provider.slug as any }),
      'w-full max-w-full',
      customClass,
    ),
  );

  let innerClasses = $derived(
    ssoButtonInnerVariants({ provider: provider.slug as any }),
  );
</script>

<a
  data-slot="sso-button"
  href={routes.sso.login(provider.slug)}
  class={outerClasses}
  data-sveltekit-reload
  {onclick}
>
  <span class={innerClasses}>
    <span class="flex shrink-0 items-center">
      {#if icon}
        {@render icon()}
      {:else}
        <ProviderIcon {provider} class="size-5" branded={false} />
      {/if}
    </span>
    <span class="min-w-0 truncate">
      {#if label}
        {@render label()}
      {:else}
        Continue with {provider.name}
      {/if}
    </span>
  </span>
</a>
