# Freshman Impact

Rebrand and rebuild of [freshmanimpact.net](https://freshmanimpact.net) — a South Dakota nonprofit (C.O.R.E. Inc., 501(c)(3)) delivering mental-health and suicide-prevention programming to rural high schools.

Built as a static [Astro](https://astro.build) site, deployed to **GitHub Pages**, with **Decap CMS** at `/admin/` so non-technical staff can edit stories, schools, and impact stats.

---

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in ./dist
npm run preview    # preview the built site
```

Requires Node 18+ (tested on Node 22).

## Project structure

```
src/
  layouts/Base.astro          Page shell: head, header, footer, skip link
  components/                 Homepage sections + Header/Footer
  pages/                      Route files — index, our-work, impact, get-involved, about, donate
  content/
    schools/*.md              Partner-school entries (Decap-editable)
    stories/*.md              Rick's Corner / testimonial entries
    impact/stats.json         Homepage impact numbers
  content.config.ts           Content collection schemas (Zod)
  styles/global.css           Design tokens + base styles (Prairie Horizon palette)
public/
  admin/                      Decap CMS web UI
  favicon.svg
.github/workflows/deploy.yml  GitHub Pages CI/CD
```

## Content editing (staff)

Staff can edit content via the web UI at **`/admin/`** on the live site — no code, no terminal. It commits changes back to this GitHub repo on their behalf.

To finish wiring Decap auth, pick one:

1. **Netlify Identity + Git Gateway** (easiest): create a free Netlify site, enable Identity, invite editors, swap the `backend:` block in `public/admin/config.yml` to `name: git-gateway`.
2. **GitHub OAuth via a tiny proxy**: deploy [`decaporg/decap-proxy`](https://github.com/decaporg/decap-proxy) to Cloudflare Workers or Vercel, point `base_url:` at it.
3. **Local-only editing (dev)**: run `npm run dev` then visit `http://localhost:4321/admin/` with `local_backend: true` added to `config.yml`. Good for Scott-as-editor workflow.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In repo **Settings → Pages**, set **Source** to *GitHub Actions*.
3. On the next push to `main`, `.github/workflows/deploy.yml` builds and publishes to Pages.
4. For the custom domain `freshmanimpact.net`, add a `CNAME` file to `public/` with the domain, then point DNS `A`/`AAAA` records at GitHub Pages per [their docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

If you host from a project page instead of a custom domain (`<user>.github.io/freshman-impact/`), update `base: '/freshman-impact/'` in `astro.config.mjs`.

## Donations

The `/donate` page currently has a placeholder. Static sites can't run GiveWP, but all of these work well and need zero backend:

- **Stripe Payment Links** — `donate.stripe.com/...`, supports recurring, drop-in button.
- **Stripe Buy Button** — `<stripe-buy-button>` web component.
- **Donorbox** — `<script src="...donorbox..."></script>` embed.
- **Give Butter** — nonprofit-focused, includes ticketing for raffles/events.

Replace the placeholder inside `src/pages/donate.astro`.

## Branding — Prairie Horizon

Currently applied:

| Token | Hex | Use |
|---|---|---|
| `--color-bg`        | `#faf7f2` | Cream background |
| `--color-bg-alt`    | `#f2ece1` | Section bands |
| `--color-ink`       | `#111a2e` | Primary text / dark UI |
| `--color-horizon`   | `#1e3a63` | Links, secondary dark |
| `--color-accent`    | `#e8a33d` | Dawn gold — CTAs, highlights |
| `--color-secondary` | `#5b2a4e` | Deep plum — emphasis |

- Headlines: **Space Grotesk** (600/700)
- Body: **Inter** (400/500)
- Pull quotes: **Fraunces Italic** (serif accent)

Brand assets (logo SVG, favicon) live in `public/` and `src/components/Header.astro`. Swap the inline SVG in the header when a final logo is produced.

## What's placeholder

Everything flagged in the UI with dashed borders, "placeholder" notes, or `0` values:

- Impact numbers (`src/content/impact/stats.json`)
- Story/testimonial (`src/content/stories/placeholder-story.md`)
- School list (`src/content/schools/placeholder-high.md` — add the 11 real ones)
- Board/staff photos and bios (`src/pages/about.astro`)
- EIN, mailing address, phone (`src/pages/about.astro`, footer)
- Donation amounts and tiers (`src/pages/get-involved.astro`, `src/pages/donate.astro`)
- Hero photo (`src/components/Hero.astro` — currently an SVG illustration)
- Partner/sponsor logos (`src/components/Partners.astro`)
- Newsletter form endpoint (wire to Brevo, the current provider)

Search the codebase for `placeholder` and `00-0000000` to find every spot.

## License

Content © Freshman Impact / C.O.R.E. Inc. Code available to the organization.
