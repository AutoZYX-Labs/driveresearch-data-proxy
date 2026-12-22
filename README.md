# driveresearch-data-proxy

GitHub Pages serves the DRIVEResearch navigation and embeds the live statistics dashboard below it. The root page starts in Chinese. `/en.html` opens English. Each page links directly to the main website, Scenario Platform and Typical Scenario Library in the same language.

## Why this exists

The live dashboard runs on Hugging Face Spaces. This site

1. Owns `data.driveresearch.tech` (via `CNAME` + Let's Encrypt on GH Pages).
2. Passes the language, page and supported section anchor to the dashboard. The embedded `portal=dr` layout uses the website typography and removes the second masthead.
3. Waits for the dashboard readiness message from the configured frame and origin. After 18 seconds the visitor may retry or use a direct link without losing the top navigation.

## DNS setup (Cloudflare)

In the Cloudflare DNS console for `driveresearch.tech`, keep:

```
Type     Host    Value                      TTL
CNAME    data    autozyx.github.io.         10 min
```

Keep the record DNS-only. GitHub Pages handles HTTPS for `data.driveresearch.tech`.

Then in this repo's GitHub Settings -> Pages:
- Source: `main` branch, `/` folder
- Custom domain: `data.driveresearch.tech`
- Enforce HTTPS: enabled after the certificate is provisioned

## When the upstream Space URL changes

Change `provider` in `statistics.js` and the direct and no-script links on both language pages. Keep the approved `postMessage` origin and the dashboard message format in sync. Verify a normal load, a slow load, the Q&A page, the language switch and a return to the city section.

## Canonical links

- [Main site](https://driveresearch.tech/)
- [Data Statistics](https://data.driveresearch.tech/)
- [Scenario Platform](https://scenario.driveresearch.tech/)
- [Typical Scenario Library](https://driveresearch.tech/scenarios/)
- Upstream dashboard: <https://autozyx-nds-statistics-platform.hf.space/>
- HF Space admin/viewer: <https://huggingface.co/spaces/AutoZYX/nds-statistics-platform>
- Dashboard source: <https://github.com/AutoZYX-Labs/NDS-Statistics-Platform>
