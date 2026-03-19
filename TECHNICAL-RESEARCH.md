# Astro Theme Technical Research

## Scope

This document captures the implementation guidance for COD-8:

- reusable Astro theme architecture
- publishing requirements for npm and Astro theme listings
- GSAP integration constraints
- local dev and validation workflow
- component modularity strategy for selling full themes and individual blocks

## Recommended Architecture

- Keep source-first publishing. Ship `src/` and let Astro consume `.astro` files directly instead of precompiling to a framework-specific bundle.
- Maintain a narrow public API. Export stable utilities and a curated set of components from `src/index.ts`, while preserving subpath exports for direct imports.
- Separate primitives, compositions, and page-level blocks:
  - `src/components/ui/*` for reusable atoms
  - `src/components/*` for domain-specific compositions
  - `src/blocks/*` for sellable sections or prebuilt content blocks
  - `src/layouts/*` for page shells
  - `src/styles/*` for tokens and shared theme CSS
- Keep browser-only animation code isolated behind client-side script execution or dynamic imports so SSR stays safe.

## Publishing Requirements

- npm publishing:
  - `exports` should explicitly describe the package entry points.
  - `files` should whitelist only what consumers need.
  - scoped packages need `publishConfig.access = "public"` for public npm publishing.
- Astro ecosystem expectations:
  - themes/components should be easy to install as npm packages
  - package entry points should make component imports predictable
  - documentation should explain required peer dependencies and any setup steps

## GSAP Integration

- Treat GSAP as browser-only.
- Avoid importing GSAP in code paths that execute during SSR unless the import is guarded.
- Prefer dynamic imports for utilities and component-local scripts for one-off effects.
- Keep animation hooks close to the rendered markup so cleanup can happen on page transitions.
- Be careful with bundle growth when every component imports GSAP directly. Favor shared helpers for common plugin loading.

## Dev Environment

The project should support three checks before publishing:

1. `pnpm check`
2. `pnpm build`
3. `pnpm pack:dry-run`

This repo now includes those scripts so we can validate:

- Astro typing and component correctness
- static build integrity
- the actual npm tarball contents

## Modularity Strategy

- Sell the full theme through the root package entry plus layouts, styles, and shared utilities.
- Sell individual sections through `src/blocks/*` subpath exports.
- Keep blocks internally composed from `ui` primitives so blocks can evolve without breaking the low-level API.
- Version the whole package together at first. Split into multiple packages only after there is repeated demand for standalone block libraries.

## Current Gaps

- `./blocks/*` is reserved in `package.json`, but no production block exports have been created yet.
- There is still no automated test suite beyond Astro validation and build checks.
- Publishing metadata for repository/homepage/theme-listing submission should be added once the public project URLs are finalized.

## Source Notes

These recommendations align with current primary-source guidance:

- Astro docs on sharing reusable components and packages: https://docs.astro.build/en/guides/sharing-your-components/
- Astro docs on client-side scripts in `.astro` components: https://docs.astro.build/en/guides/client-side-scripts/
- npm docs on `package.json` publishing behavior: https://docs.npmjs.com/cli/v11/configuring-npm/package-json
