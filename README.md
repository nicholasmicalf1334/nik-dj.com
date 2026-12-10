# nik-dj.com

NIK's site. Next.js static export, served by Cloudflare Workers (static assets). No server, no database, free tier.

## Edit content

- Text, links, genres: `app/site.js`
- Page sections: `app/page.jsx`
- Styles: `app/globals.css`
- Images: `public/images/` (Affairs logo goes at `public/images/affairs-logo.png`)

Run it locally:

```bash
npm install
npm run dev        # http://localhost:3000
```

## Go live (one-time setup)

### 1. Connect GitHub to Cloudflare (auto-deploys on every push)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**
2. Pick `nicholasmicalf1334/nik-dj.com`
3. Settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Save and deploy. You get a `*.workers.dev` URL to check it.

From then on, every push to the production branch redeploys the site automatically.

### 2. Point the domain at Cloudflare

The domain is registered at SiteGround, but its DNS must move to Cloudflare:

1. Cloudflare → nik-dj.com → **Overview**: copy the 2 Cloudflare nameservers.
2. SiteGround → Services → Domains → nik-dj.com → **Name Servers** → **Manage** → replace
   `ns1/ns2.siteground.net` with the Cloudflare ones.
3. Wait until Cloudflare shows the zone as **Active** (minutes to a few hours).

### 3. Attach nik-dj.com to the Worker

In Cloudflare DNS, **delete** the old `A` records for `nik-dj.com` and `www` (they point to
SiteGround's `35.214.231.164`). The next deploy attaches both domains automatically (see `routes` in
`wrangler.jsonc`). Or: Worker → **Settings → Domains & Routes → Add custom domain**.

### 4. Cancel WordPress hosting

Only after nik-dj.com loads the new site. Notes:

- Leave the **domain registration** alone (it renews separately, expires Apr 2027). You can transfer it to
  Cloudflare Registrar later for at-cost pricing.
- If you use a `@nik-dj.com` mailbox hosted at SiteGround, it stops working when hosting is cancelled.
  Delete the SiteGround `MX`/`mail` records in Cloudflare once you're sure you don't need them.
