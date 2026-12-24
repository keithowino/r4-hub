# Store

I'd still separate your store idea from that decision. "A guide to new resources" and "a store" are different things, and the second is much bigger.

- Discovery is content: curated collections like "Starter pack: AI tools" that a user can add to their library in one click.
- A store is transactions. It needs something to sell, payments, tax and legal handling, refunds and moderation.
- Monetization is a revenue model, and a store is only one of several.

## Recommendation:

- Don't build a store first. You don't yet know whether users want curated content or what they'd pay for. Discovery lets you test that cheaply. Your existing analytics (trackResourceCreated) already tell you which collections get saved.
- Build Discover as a free curated feature. The save action reuses createResource. It needs one new backend concept, a global catalog or collections model that is separate from user-owned resources. Mixing the two would make every query in this refactor ambiguous. The UI can reuse CategoryFilter and ResourceCard with a "Save" action.
- Monetize with what the app already implies. Your upgrade card already promises themes and analytics. A Pro tier fits a personal-collection product: sharing collections, import/export, sync, a browser extension. Paid curated packs become possible once Discover shows demand.
- Be careful with sponsored or affiliate placements. A dashboard that holds the user's own library is a high-trust space. If you do it, keep it inside Discover, label it clearly, and never mix it into "My resources".

Discover is also not a sidebar group of five links. It's a single destination (/overview/discover) with its own filters, so one sidebar entry is enough. For now I've added that entry as a disabled "Discover" item. It's one line in navigation.js, so delete it if you'd rather not tease it yet. The decision itself belongs after Stage 6, as its own track: catalog data model → read-only Discover → Save action → monetization.
