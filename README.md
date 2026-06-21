# Aalto Lysværk

Working portfolio for Søren Aalto, architectural lighting designer. The design intent follows the supplied brief: bright off-white ground, near-black text, one lumen accent, typography as the primary visual material, and GSAP-led motion with reduced-motion exits.

## Install

```bash
corepack enable
corepack prepare pnpm@9.15.9 --activate
pnpm install
```

## Development

```bash
pnpm dev
pnpm build
```

Use `pnpm preview` after a build to inspect the production output.

## Environment

Create `.env` if the contact form should submit to Formspree:

```bash
PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your-id
```

Without this value, the form points to a replacement endpoint so the field structure remains visible during review.

## Content

Work case studies live in `src/content/work`. Journal posts live in `src/content/journal`. Add new MDX files there and keep the existing frontmatter shape so the index pages, case-study template, gallery, fact strip, and technical table render automatically.

Placeholder imagery uses Unsplash URLs and is marked with `data-placeholder="true"` in rendered image elements. Production images should replace those URLs in the MDX frontmatter.

## Press Kit

The downloadable press kit is `public/press-kit.zip`. Its source placeholder files are in `public/press-kit-source`.

## Design Intent

This is a small monograph, not a CV. The site is built for architecture project leads who need to skim quickly and journalists who need images and a concise studio bio without asking. Motion is slow, structural, and optional; content remains readable without JavaScript.
