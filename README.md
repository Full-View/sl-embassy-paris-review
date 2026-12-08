# Sierra Leone Missions Abroad (draft for review)

Next.js (App Router, TypeScript), exported as a static site. Package manager: [Bun](https://bun.sh).

| Route       | Page                                                                      |
| ----------- | ------------------------------------------------------------------------- |
| `/`         | Embassy of Sierra Leone in France (Paris), 11 languages                   |
| `/contact`  | Paris contact page: address, phone, email, hours, message form            |
| `/missions` | Missions Abroad: interactive globe and list of all missions, 11 languages |
| `/brussels` | Embassy of Sierra Leone in Brussels and Mission to the EU, 11 languages   |
| `/brussels/contact` | Brussels contact page                                             |

Icons come from [Lucide](https://lucide.dev) (`lucide-react`); social network marks are in
`components/shared/BrandIcons.tsx`. Please use icons rather than emoji in new content.

All pages share one language menu and one saved choice (`localStorage` key `slm-lang`), so a language picked on
one page carries over to the others. Arabic and Persian switch the layout to right-to-left.

```sh
bun install       # install dependencies
bun dev           # local dev server at http://localhost:3000
bun run build     # static export to ./out
bun start         # serve ./out locally
```

Netlify builds with `bun install && bun run build` and publishes `out/` (see `netlify.toml`).

## Layout

The homepage and the embassy pages have separate root layouts and stylesheets (route groups), because the two
designs share class names.

- `app/(missions)/`: homepage layout, `missions.css`
- `components/missions/`: `MissionsApp` (page), `Globe` (d3-geo SVG globe), `MissionList`, `data.ts` (types and helpers)
- `data/missions.json`: missions, homepage translations, leaders. Edit this to add a mission or mark one live
  (`"live": 1` plus a `url`; use a path like `/brussels` for pages in this app, or a full `https://` URL for other sites)
- `data/geo.json`: simplified world land, borders and the Sierra Leone outline used by the globe
- `components/shared/`: language list, the inline startup script every layout uses, and the shared `LanguageMenu`
- `app/(embassy)/`: layout and `embassy.css` for all embassy pages; Paris pages at the group root (`page.tsx`, `contact/`), other embassies in their own folder (`brussels/`)
- `components/embassy/`: sections every embassy uses (header, hero, consular, invest, diaspora form, footer, motion)
  and the language runtime (`i18n.tsx`, which lists the keys those sections need)
- Contact pages: `components/embassy/ContactPage.tsx` is the shared layout; each embassy's details (address, phone,
  emails, hours, people, social accounts) are set in `app/(embassy)/<city>/contact/page.tsx`. Shared contact-page text
  for all 11 languages is in `components/embassy/contactMessages.ts`
- `components/paris/`, `components/brussels/`: each embassy's own sections, plus `i18n/` with its text, one file per
  language. `en.ts` is the source of truth; the build fails if another language misses a key or if `en.ts` misses a
  key the shared sections need

### Adding another embassy

Copy `components/brussels/` to a new folder, rewrite its `i18n/` text, add `app/(embassy)/<city>/page.tsx` choosing
which sections to show, and set that mission's `url` to `/<city>` in `data/missions.json`.

## Before going live

- Missions page: remove the draft bar, have the mission list confirmed by the Ministry of Foreign Affairs, add official
  portraits (`leaders[].img` in `data/missions.json`) and get native-speaker review for the draft translations
- Embassy pages: have native speakers review the draft translations (all languages except English and French), then
  set each file's `tr` value to "" to hide the draft-translation banner
- Embassy pages: remove `<DraftBar />` and turn every `Tbc` into plain text; connect
  `components/embassy/RegisterForm.tsx` and `components/embassy/ContactForm.tsx` to a real inbox or form service and
  add a GDPR notice; replace the `#` social links on the contact pages with the verified accounts
- Brussels: confirm the main email inbox and add the list of honorary consuls
- Paris: the coat of arms (`public/images/coat-of-arms.webp`) comes from Wikimedia Commons under CC BY-SA 3.0 and is
  credited in the footer; swap in the Government's official artwork if available and drop the credit
  (`creditKey` on the Paris `Footer`)
- Paris: the diaspora form sends `address`, `sl_address` and `sl_contact` (instead of `city`); map these fields in
  the Make scenario so they reach the Trello card
- Paris: add the official portraits (Ambassador, President, Vice President, staff) by setting `photo` in
  `components/paris/About.tsx` and `components/paris/Staff.tsx`, and the portrait in `components/paris/Ambassador.tsx`
- Remove the noindex `robots` entries in both layouts and update `public/robots.txt`




