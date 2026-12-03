# Dr. Name: Clinic Website (demo)

Multipage website for an obstetrician & gynaecologist. Booking is **direct WhatsApp / call only** (no forms).

## Pages
`/` Home · `/about` · `/services` · `/services/<slug>` (9 service pages) · `/conditions` · `/patient-guide` (journey + FAQs) · `/contact`

## Run
```sh
npm i
npm run dev      # open the local URL Vite prints
npm run build
npm test
```

## Replace for production (all demo placeholders)
- `src/config.ts`: doctor name, qualification, years of experience, phone, **WhatsApp number**, address, hours, map links, social links
- `public/images/doctor.jpg`: drop the real doctor photo here; it appears on Home and About automatically
- `src/data/site.ts`: services, conditions, FAQs, testimonials (all editable text)
- Check testimonials and experience/delivery numbers with the client before going live; medical advertising rules in India may restrict some claims.

## Theme
Colors and fonts live in `src/styles.css` (`:root` variables). Fonts are bundled locally (Newsreader + Figtree).
