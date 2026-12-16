# Metadata and URL normalization — 2026-12-16

- Metadata source: assets/page-metadata.js. The explicit client title revisions take precedence over the December 14 proposal; descriptions retain that proposal. Category names reflect the approved six-category taxonomy. Family & Legacy uses its supplied topic description.
- Profile has static metadata in profile/index.html. Guide 1–3 / FAQ live in the separate Guide repository.
- build.mjs emits title, description and absolute canonical into HTML. assets/seo.js updates keyword, search and paginated metadata according to the rendered result set. Mock article-specific SEO copy has not been authored.
- During WordPress integration, render the same query-aware metadata server-side; do not rely solely on client-side JavaScript for production SEO.
- Preview base defaults to https://bangkokailab-glitch.github.io/k2-media-preview/development/. Set K2_PUBLIC_BASE_URL to the exact production directory URL (including trailing slash) before the final build. Static Profile/Guide/LP canonical URLs must be updated to their exact final URLs as well.
- Never infer the final site directory from k2-holdings.com alone; the final placement is assigned by the implementer.
- Directory URLs end with /. index.html aliases, fragments, tracking/version parameters and page=1 are excluded from canonical. Actual content parameters (q, category, tag, page>=2) are retained; page numbers clamp to the same bounds as the rendered listing.
- Browser URL cleanup uses history.replaceState without a reload or scroll. GitHub Pages cannot configure arbitrary server-side 301 redirects. Configure equivalent 301 redirects for index.html/slash/HTTPS/host aliases in the final hosting environment.
- Preview noindex remains enabled. Remove preview-wide restrictions only during the production release audit; keep internal search results noindex. Verify the existing robots.txt at that time.
- Real article publication dates, Google Form URL, GA4, Search Console, sitemap and final WordPress/API/mail setup are handed off separately.
