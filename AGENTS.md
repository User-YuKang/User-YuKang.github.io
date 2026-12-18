## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Site goals

Build a personal website that presents engineering work alongside other interests and writing. Leave room for playful, unconventional, or unhinged content without making the whole site feel inconsistent.

Approach the design with the care expected of a good website designer: clear hierarchy, thoughtful typography, responsive layouts, and an experience that feels personal rather than generic.

## Design coherence

The site owner values a coherent experience across pages. Reuse the site's established typography, colors, header behavior, content widths, borders, and responsive patterns when adding or changing a page.

Check related pages whenever a shared design element changes. Keep repeated elements aligned in size, position, and interaction, and put shared rules in one place where practical. Let individual projects and interests add personality without making the surrounding interface feel inconsistent.

## Code organization

- Keep the site modular, readable, and easy for another developer to pick up.
- Split pages into focused components and keep content, layout, and styling organized by their roles. Avoid putting the whole site in one file.
- Use clear names and straightforward patterns. Prefer simple, maintainable code over abstractions that make the site harder to understand.
- Make it easy to add future engineering projects and other kinds of content without restructuring the site.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
