<script lang="ts">
  import { Button } from '@slink/ui/components/button';

  import { page } from '$app/state';
</script>

<div
  class="flex flex-1 w-full min-w-0 flex-col items-center justify-center gap-6 px-4 py-12 text-center sm:px-6"
>
  <div class="flex max-w-xl min-w-0 flex-col items-center gap-2">
    <h1
      class="text-7xl font-semibold tracking-tight text-foreground sm:text-8xl"
    >
      {page.status}
    </h1>
    <h2
      class="text-lg font-medium text-foreground-muted [overflow-wrap:anywhere] sm:text-xl"
    >
      {page.error?.message}
    </h2>
  </div>

  <Button
    variant="primary"
    size="md"
    rounded="lg"
    target="_self"
    href={page.error?.button?.href || '/'}
    >{page.error?.button?.text || 'Take me Home'}</Button
  >
</div>
