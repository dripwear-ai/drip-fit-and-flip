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

## Project rules

- Screens read and write the wishlist only through `useSaved` (`src/hooks/use-saved.ts`): it picks the account wishlist when signed in and the device store when signed out, and `SavedSync` moves device saves into the account on sign-in. Why: one place decides where a save lives.
- Nothing inside a swipe card may use `glass` (backdrop blur) or blend modes; use `glass-flat`. Why: live blur inside a 3D-transformed card makes the drag and brand flip stutter.
- The swipe-up brand flip must not await the recentre springs or trigger toasts/network work. Why: anything awaited before the flip is felt as lag.

- Store uploaded profile photos as owner-scoped paths in the private profile-photos bucket and resolve expiring signed URLs in useProfile; why: profile photos remain private and viewable after refresh.
- DeckProgress is presentation-only and reads the existing deck index; why: visual feedback must not introduce a second source of swipe state.
- Keep decorative swipe-card styling flat and use motion values for drag feedback; why: visual refinements must not slow the brand flip.
- Style edits live in `src/lib/style-edits.ts`, use catalog-backed pieces and local CSS tokens on `/styles/$style`; why: collections can differ visually without changing account data or inventing inventory.
