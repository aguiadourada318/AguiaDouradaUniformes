<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep the requested long-scrolling site at `/`, with section anchors, because the brief explicitly requests in-page scrolling.
- Keep quote validation and WhatsApp message construction in a browser-safe shared module; the quote opens WhatsApp without storing personal data or using a server.
- Quote piece types are a nonempty array derived from the catalogue; catalogue quote actions add to existing selections so mixed orders are preserved.
- Only publish verified customer reviews; never invent testimonials or attribution.
- Display the supplied logo through a cropped original asset, not a recreated drawing; derive the favicon from its eagle to preserve brand fidelity.
- Product catalogue (names, descriptions, photos, categories) lives in src/lib/catalog.ts and comes verbatim from the client's catalogue PDF; quote categories derive from it so the form always matches the catalogue.

- Serve site imagery from `public/images` with `/images/...` URLs so Vercel and other external deployments do not depend on Lovable's `/__l5e` routes.
- Keep retouched lookbook images separate from catalogue source photos by using the `e-` filename prefix in `public/images`.
- Use the shared RotatingBanner for independent gallery and review rotations; keep pause/manual controls and reduced-motion support so all content remains accessible without autoplay.
- Keep InstagramPreview as a curated snapshot of verified public post covers with original post links; do not imply automatic feed synchronization without a connected service.
- Size chart values for the unissex short-sleeve tee live in src/lib/size-chart.ts and come verbatim from the measurement guide sent by the client; render them only where that model applies.
