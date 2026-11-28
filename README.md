# Slink (foxgirls.org fork)

[![Build](https://img.shields.io/github/actions/workflow/status/foxgirlsorg/slink/deploy.yml?branch=main&logo=github&label=build)](https://github.com/foxgirlsorg/slink/actions/workflows/deploy.yml)
[![License](https://img.shields.io/github/license/foxgirlsorg/slink?color=blue)](LICENSE)

A self-hosted image sharing platform: upload, organise and share images without relying on third-party services. Built with [Symfony](https://symfony.com/) and [SvelteKit](https://svelte.dev/docs/kit).

This is the foxgirls.org fork of [Slink](https://github.com/andrii-kryvoviaz/slink) by Andrii Kryvoviaz. It keeps all of the original's features and adds a rebuilt web UI, post pages for short links, and its own build pipeline. See [How this fork differs](#how-this-fork-differs).

## How this fork differs

| | Original Slink | This fork |
|---|---|---|
| **Web UI** | Custom Slink components | Rebuilt on [HeroUI](https://heroui.com) styles: consistent components, a new settings layout with section navigation, short pages (empty states, login, errors) centred on screen |
| **Themes** | Built-in themes | Adds **Dev Dark**, based on the [devdark](https://github.com/devdarktheme) palette |
| **Short links** (`/i/{code}`) | Always redirect to the image file | Opening a link in a browser tab shows a **post page** with the image, details and comments. Embeds (`<img src>`, CSS) still get the image file, and `?raw` always returns the file |
| **Shared images** | Only the owner can load an image's details by ID; comments work on public images and shared collections | Anyone who can open a public or shared image can load its details, and comments also work on images shared on their own |
| **Sidebar** | Includes Help & FAQ and GitHub links | Those links are hidden |
| **Container image** | `anirdev/slink` on Docker Hub | `ghcr.io/foxgirlsorg/slink` on GitHub Container Registry |
| **CI** | GitHub-hosted runners | [Blacksmith](https://blacksmith.sh) runners |

## Features

### Sharing and access control
- **Private by default**: shares are private; only people with the link can view.
- **Password-protected and expiring shares**: require a password, or revoke a share automatically after a set time.
- **Share management**: list, edit, publish or revoke your shares from one page.
- **Short links**: shorter image URLs that open a post page in the browser and still work as embeds.
- **Collections**: group images and share a whole collection with one link.
- **Explore**: browse images other users have made public.

### Uploads and media
- **Formats**: _PNG_, _JPG_, _WEBP_, _SVG_, _BMP_, _ICO_, _GIF_, _AVIF_, _HEIC\*_ and _TIFF\*_.
- **Multi-file upload**: parallel uploads with progress and per-file errors.
- **Compression and deduplication**: smaller files, and a warning when you upload a duplicate.
- **Guest uploads**: optionally let visitors upload without an account.
- **ShareX integration**: upload screenshots straight from ShareX.

### Organisation and community
- **Nested tags**, **upload history** (list and grid views) and **bookmarks**.
- **Comments** and **notifications** on images.

### Accounts and API
- Email/password accounts, with optional **admin approval** for new users.
- **SSO / OIDC**: Google, Authentik, Keycloak, Authelia, Pocket ID and custom OIDC providers.
- **API keys** and a **public API** for integrations.

### Personalisation
- UI in English, German, Spanish, French, Italian, Japanese, Polish, Ukrainian and Chinese.
- Light and dark mode, plus built-in themes including Dev Dark.

### Administration
- Dashboard with usage statistics and storage tracking.
- User, settings and image moderation tools.
- Storage on the _local_ disk, _SMB_ or _AWS S3_.

## Running it

Images are published to `ghcr.io/foxgirlsorg/slink`:

- `nightly`: built from every push to `main` after the tests pass.
- `v<version>` (for example `v1.2.3`) and `latest`: built for tagged releases. Pre-releases don't move `latest`.

A minimal `docker-compose.yaml`:

```yaml
services:
  slink:
    image: ghcr.io/foxgirlsorg/slink:nightly
    container_name: slink
    restart: always
    ports:
      - "3000:3000"
    environment:
      - ORIGIN=https://images.example.com # the public URL people will use
      - TZ=UTC
    volumes:
      - slink_data:/app/var/data
      - slink_images:/app/slink/images
      - slink_cache:/app/slink/cache

volumes:
  slink_data:
  slink_images:
  slink_cache:
```

For all configuration options, storage providers and security settings, see the original project's [documentation](https://docs.slinkapp.io/). It applies to this fork; use `ghcr.io/foxgirlsorg/slink` wherever it says `anirdev/slink`.

## Development

You need Docker with Buildx.

- `make run` builds the production image and starts it. It expects a local `docker/docker-compose.prod.yaml` (not committed) with your ports, `ORIGIN` and volumes, like the example above.
- `make run-dev` starts the development container. `make run-dev-host` runs the API in Docker and the web client on your machine.
- `make test-e2e` runs the Playwright end-to-end tests against a fresh container.

Pull requests run the test suite (PHPStan, PHPUnit, storage integration tests, ESLint and Playwright). Pushes to `main` run the tests and then publish the `nightly` image.

## Contributing

Issues and pull requests are welcome at [foxgirlsorg/slink](https://github.com/foxgirlsorg/slink/issues). For larger changes, please open an issue first to discuss them.

## Contact

[contact@foxgirls.org](mailto:contact@foxgirls.org). To report a security issue, see [SECURITY.md](SECURITY.md).

## License

AGPLv3. See [LICENSE](LICENSE).

Based on [Slink](https://github.com/andrii-kryvoviaz/slink) by Andrii Kryvoviaz, also licensed under the AGPLv3.
