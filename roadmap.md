# Drip roadmap
- [x] Landing, Discover, category swipe, OOTD swipe, Wishlist
- [x] 3D virtual try-on: measurements -> 3D body twin, garment picker, fit report (verified in app)
- [x] AI smart wardrobe: upload clothes, AI tagging, AI outfit builder, missing-piece buys (verified in app)
- [x] Lovable Cloud: email + Google sign-in, profiles
- [x] Database: products, variants, outfits, wishlist, swipes (+ seed) and data hooks
- [x] Swipe deck v2: spring physics, tinted LIKE/NOPE, velocity dismiss, haptics, flip-to-next-brand, skeletons, preload next 3, undo
- [x] Sign-in / account screen, password reset, top-bar account button; Discover, OOTD and Wishlist read and write the database
- [x] Brand flip (swipe up) made instant
- [x] Private profile photo upload and name editing
- [x] Final signed-in save/undo, profile photo, mobile and desktop verification

## Swipe rule audit
Rule: Up changes only the brand of the current piece, promptly; right saves that brand, left skips, undo reverses only the latest action.
- Product cards (all five categories), shared SwipeDeck and ActionButtons: read and exercised; brand flip no longer waits for springs, wraps and stays on the same product.
- Discover category cards: read and exercised; up is disabled, right opens category, skip has undo and photos preload.
- OOTD: read and exercised; no up variant, existing bag behavior preserved, swipe records and undo connected.
- Wishlist, TopBar, wardrobe recommendations and data hooks: read and exercised; same account wishlist and correct saved brand. Wardrobe saves no longer disappear when signed in.
- Home and 3D try-on: read; no brand swipe handlers. 3D scene rendered in browser. AI outfit generation and photo tagging exercised successfully.
- Database product/variant reads, wishlist and swipe inserts/deletes: policies and indexes read; signed-in UI save, reload, remove and undo exercised. No scheduled job or database function performs a brand switch.

## Current limitations
- Bag, wardrobe photos and measurements remain device-local; exact photorealistic body/cloth simulation is not provided by the existing avatar.
- Email confirmation/password reset delivery and external OAuth consent were not exercised; provider settings are enabled and recovery screen is present.

## Visual refinement
- [ ] Sharpen landing-page hierarchy and entry into swiping
- [ ] Refine full-screen card presentation and thumb controls
- [ ] Verify mobile layout, brand flip, skip and undo
- [ ] Add Streetwear, Formalwear, Wedding wear, Casual, Resort and Y2K style collections with matching swipe pages
