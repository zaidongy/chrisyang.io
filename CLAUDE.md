# chrisyang.io - Claude Guidance

## Page Layout Pattern

All pages must use the shared `Layout` component (`src/layouts/Layout.astro`). It provides the HTML boilerplate, `<head>` with meta tags, favicon, and **Google Analytics tracking** (`G-W48ETPHDBB`).

### How to create a new page

```astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="Page Title — chrisyang.io">
  <!-- your page content -->
</Layout>
```

**Do NOT** write a standalone `<!doctype html>`, `<html>`, `<head>`, or `<body>` in a new page — that's all handled by `Layout.astro`.

### Why

The `Layout` component centralizes shared elements (favicon, viewport meta, charset, GA tag). Adding them manually to each page means they can be forgotten or go out of sync when the tracking ID changes.

## Post Format

All posts use a statement-and-explanation structure: a bold one-sentence statement, then two or three bullets explaining it, then the next statement. Every bullet is a single short line — the post should be scannable in under a minute, with no prose paragraphs.

```markdown
- **The statement, as one sentence.**
  - What it means in plain terms.
  - The consequence, or who it lands on.

- **The next statement.**
  - Two or three bullets, same shape.
```

### Why

A wall of paragraphs hides the argument. Splitting it into statements makes each claim visible, so a reader can skim the bold lines and still get the whole post — and the explaining bullets stay subordinate to the claim they support.
