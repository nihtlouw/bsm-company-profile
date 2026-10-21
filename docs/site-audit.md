# BSM company profile — site structure & content audit

Reviewed: working tree at `705e83f4` · home + `/profil-perusahaan` + `/layanan/*` + `/proyek/*` +
`/kampanye-instalasi-listrik` + `/erp/*` · Indonesian locale, B2B contractor audience.

## Verdict (short version)

Your instinct is right, but the cause isn't the *design* — the layout is competently built
(clean type scale, real CSS variable system, contained max-width, sticky mobile CTA, good a11y
baseline). The site feels boring because **it stopped selling and started disclosing**.

At some point the copy was rewritten to be "safe": every section now cites which page of the 2025
PDF a claim came from, and states what is *not* claimed. The visible result reads like an audit
working paper, not a contractor's pitch. A procurement officer will tolerate that tone; an
operations director choosing an electrical contractor for a hospital will not.

> Hero, today: *"Dokumentasi perusahaan memuat pekerjaan instalasi electrical fasilitas kesehatan,
> jaringan electrical perumahan, serta jaringan 20 kV SKTM/SUTM. Lingkup proyek dikonfirmasi sesuai
> spesifikasi dan dokumen yang disepakati."*
>
> That's a source citation. There is no offer, no promise, no reason to call this week.

## What the site actually is

```
/                        Home (13 sections, one long scroll)
/profil-perusahaan        Brochure + document request page (overlaps home §8, §10)
/layanan/[4 slugs]        Service detail pages (copy = page references to the PDF)
/proyek/[4 ids]           "Project" pages (copy = "what the source page shows")
/kampanye-instalasi-listrik  Paid-traffic landing page + lead form (best copy on the site)
/erp, /erp/*             ~1,450 lines of ERP (leads, quotes, S-curve, PDF export) — all
                         routes render a "portal belum dibuka" placeholder
```

Stack: TanStack Start + React 19 + Tailwind v4, SSR, JSON-LD (Org/FAQ/Service/Breadcrumb),
sitemap, robots, OG image. Technically this is a well-built site. It's 83 tracked files of `src`
doing the work; the problem is 100% editorial and structural.

## Why it feels flat — six root causes

### 1. The home page has no hierarchy. Eleven blocks, one volume level
Measured on the rendered home page: **13 `<section>`s, 10 `<h2>`s, 18 `<h3>`s, ~1,140 visible words**.
Four of those sections use the *identical* pattern — small label → H2 → one-line muted note →
4-up card grid of equal weight:

| Section | Pattern |
|---|---|
| Dari brief sampai serah terima | 4 cards, same size |
| Layanan instalasi elektrikal | 4 cards, same size |
| Legalitas | 4 cards, same size |
| Klien & mitra | 4 cards, same size |

When everything is a 4-up grid of white cards on `#f6f7fb`, nothing is important. The eye has no
entry point after the hero, so people scroll to the bottom or bounce. This is the single biggest
"boring" driver and it's structural, not cosmetic.

### 2. The most persuasive block sits 9th
The client list — **MEDCOENERGI, Elnusa, PUSRI, Pertamina** — is the strongest asset on the page and
it appears *after* About, roughly 4,000 px down on desktop. It's also rendered as four plain text
boxes with a note that logo usage needs permission (true, but the note belongs in a comment, not on
the page: it tells the visitor "we can't show anything").

### 3. Section order buries proof
Current order: hero → stats (document numbers) → vendor strip → process → services → CTA →
portfolio → legalitas → gallery → about → clients → FAQ → contact.

A first-time visitor gets: *we exist* → *here are our NIB numbers* → *here's our process* →
*here are our services* → *a CTA before we've shown anything* → *then proof*. Move evidence up:
proof, then capability, then process, then documents.

### 4. The "stats" are document identifiers, not outcomes
```
2014   Tahun berdiri tercantum pada dokumen perusahaan
NIB    0220104260475 · dicetak 25 Maret 2025
KBLI   43211 · Izin Terbit pada alamat Palembang yang tercantum
2027   Sertifikat e-CHSEMS berlaku sampai 22 Desember 2027
```
A stat strip exists to create scale and confidence. Here it shows a NIB print date and a KBLI code.
Nobody has ever chosen a contractor because their NIB was reprinted in March.

### 5. The portfolio doesn't contain projects — it contains page references
```
"Instalasi Electrical Rumah Sakit" · Company Profile 2025 · halaman 29
"...Nama fasilitas, tanggal, nilai kontrak, kapasitas, dan uraian teknis rinci tidak dicantumkan."
```
This is honest, but the buyer sees: *no client, no year, no scale, no outcome, no photo at usable
quality*. Compare to the first iteration of this site (`artifacts/Company-Profile-PT-Berjaya-Sukses-Makmur.pdf`),
which claimed **120+ proyek, 98% tepat waktu, sejak 2010** — probably invented, and inconsistent
with the current `founded: 2014`. The site has swung from over-claiming to under-claiming; both
lose the deal. There is a middle: *real* scope, *real* segment, *real* duration, attributed.

### 6. Copy is hedged into mush
In the rendered home page: `dokumentasi` ×17, `tercantum` ×11, plus `tidak dicantumkan`,
`tidak diklaim`, `tidak diasumsikan`, `mengacu pada`. The gallery section is literally headed
**"Ilustrasi lingkup pekerjaan"** — illustrations — while the site owns real job-site photos. The
FAQ asks *"Di mana alamat kantor yang tercantum pada dokumen perusahaan?"* — a question no buyer
asks. Every sentence is written to survive a legal review instead of to win a meeting.

### 7. Images are the weak link visually
The hero image (`medium-voltage-switchgear.webp`) is **458 × 520 px**, rendered into an `aspect-[4/3]`
card — it is upscaled and visibly soft. All six `documented-work` photos are crops from the PDF
between 250 × 250 and 458 × 520. Meanwhile 10 real photos (~5 MB, up to 1792 px) sit in
`public/images/` **completely unreferenced**: `gallery-{panel,switchgear,tray,busbar,lighting}.jpg`,
`project-{rspad,factory,commercial,puskesmas,elektronik}.jpg`. The good pixels exist; the site uses
the worst ones.

## What's actually broken (not taste — bugs)

| # | Issue | Where | Impact |
|---|---|---|---|
| 1 | `/company-profile-public-safe-2025.pdf` returns **404** | linked from every `/layanan/*` sidebar and `/proyek/*` (`PROFILE_PDF`) | "Unduh company profile" dead-ends on 8+ pages |
| 2 | 10 orphan images ~5 MB | `public/images/` | dead weight in every deploy |
| 3 | ERP: **1,454 lines** (`dashboard`, `leads`, `ops`, `projects`, `s-curve`, `erp-pdf`) render nothing — `/erp/*` all serve the "belum dibuka" placeholder | `src/components/erp/*`, `src/routes/erp*` | large maintenance surface, zero client value; also the reason `recharts`/`jspdf` ship |
| 4 | `robots.txt` sitemap → `berjayasuksesmakmur.co.id`, `sitemap.xml` → `berjaya-company-profile.vercel.app` | `public/` | conflicting canonical signals for SEO |
| 5 | Formatting glitch in FAQ | `faq-section.tsx` — collapsed `max-h-0` clips the `+` icon of closed rows (visible in screenshots) | looks unfinished |
| 6 | Repo hygiene: **37,342 tracked files** incl. `node_modules/`, a 38 MB workspace zip, `.vercel/`, `exports/`, `artifacts/`, `screenshots/`; `.git` is 131 MB | repo root | slow CI, review noise, ~128 MB artifact ceiling risk |
| 7 | Fact conflicts: `founded: 2014` vs "SEJAK 2010" in earlier screenshots/PDF; PDF claims 120+ projects & 98% on-time that the site refuses to repeat | `site-data.ts` vs `artifacts/` | you can't answer "2010 or 2014?" in a tender meeting |
| 8 | Lead form only persists to `localStorage` + hands the user a WhatsApp link | `contact`, `campaign` | fine as a workaround, but no lead ever reaches an inbox automatically |

## Design-level issues (cheap to fix, visible)

- **Fonts:** `Oswald` + `Plus Jakarta Sans` are bundled in `.grok/fonts`, but only the sans is wired.
  There is no display face, so headlines and body share one voice.
- **Color:** navy `#14174f` + red `#ed1d23` is a solid, credible palette — but it's applied flat.
  Only the hero and CtaBand use navy; the other 11 sections are white-on-`#f6f7fb`. No section
  breaks rhythm with a full-bleed image, a dark band, or a two-column asymmetry.
- **Cards:** every card is `rounded-md border border-line bg-card shadow-card`, 14 px radius,
  same padding, same hover `-translate-y-1`. Uniform.
- **Density:** 1,140 words on one page with 10 equal H2s reads as a brochure PDF, not a website.
  Aim for ~600–700 words on home and push detail into the existing service/project pages.
- **`max-w-6xl` + `grid-cols-4` everywhere** = a very conventional 2020-era B2B template. Safe, forgettable.

## Recommended structure

Home, top to bottom — 8 blocks instead of 13:

| # | Block | Content | Why |
|---|---|---|---|
| 1 | Hero | One outcome headline + 1-line differentiator + dual CTA. Real photo of switchgear at full width or a large right-hand card. No hedging sentence. | First 5 seconds decide |
| 2 | Proof strip | Client names (Pertamina, PUSRI, Elnusa, Medcoenergi) + e-CHSEMS 2027 + KBLI 43211 + since 2014, in one thin band | Move the strongest asset from position 9 to 2 |
| 3 | Featured work | 3 large cards (one per segment) with the *best* real photos, one line of scope each, one metric line. Source citation → single small footnote at the section base | Replaces the 4-card hedge grid |
| 4 | Capabilities | 4 services, compact icon + one line + link out (keep detail on `/layanan/*`) | Depth stays, height drops |
| 5 | Process | One horizontal 4-step timeline, not 4 cards | Breaks the grid monotony |
| 6 | Vendor readiness | Legalitas + download + "request documents" in one block — merge the duplicate `/profil-perusahaan` blocks here | Procurement audience, one destination |
| 7 | Company & locations | About + 2 office cards + one team/portrait photo | Trust = faces and places |
| 8 | FAQ + contact | Keep, but rewrite answers around buyer questions | Conversion |

Remove/absorb: the standalone gallery (fold into featured work as a lightbox — keep the real photos,
kill the word "ilustrasi"), the duplicate `CtaBand` in the middle, the section-level page citations.

## Copy direction (same claims, sellable)

| Where | Now | Suggested |
|---|---|---|
| H1 | Kontraktor listrik rumah sakit, pabrik, dan gedung | **Instalasi listrik rumah sakit & industri yang siap diinspeksi** |
| Hero sub | "Dokumentasi perusahaan memuat… lingkup dikonfirmasi sesuai dokumen…" | *Panel, cubicle 20 kV, tray, grounding, sampai energize — dikerjakan tim sendiri, didokumentasikan per tahap, dilengkapi NIB & e-CHSEMS Pertamina EP 2027.* |
| Primary CTA | Ajukan survey lokasi | **Minta survey lokasi** (keep) — but drop "gratis" unless the client confirms it (it's in `/layanan/*` CTA copy today) |
| Section notes | "Ringkasan merujuk pada dokumentasi… detail yang tidak tertera tidak diklaim." | Move to a single `Disclosure` line in the footer: *"Ringkasan portofolio mengacu pada Company Profile 2025; detail teknis tersedia atas permintaan."* |
| Gallery H2 | Ilustrasi lingkup pekerjaan | **Galeri pekerjaan** |
| FAQ | "Di mana alamat kantor yang tercantum pada dokumen?" | "Berapa lama waktu survey sampai penawaran?" / "Apakah bisa terbitkan invoice & faktur pajak?" / "Area layanan mana saja?" |
| Stats | NIB number, KBLI, print date | *Sejak 2014 · 2 kantor · 4 segmen · e-CHSEMS s.d. 2027* — then real project counts once the client confirms them |

Testimonials are `[]` with a comment saying they're omitted until approved. Correct call — but a
site with zero voices is a site with zero voices. Ask the client for **two** short permissioned
quotes (even unattributed: *"Supervisor Proyek, fasilitas kesehatan, Palembang"*) or a project
timeline with real years.

## Roadmap

**Phase 1 — quick wins (half a day, no new input needed)**
1. Ship the missing PDF (or point `PROFILE_PDF` at a working file) — fixes 8+ dead buttons.
2. Rewrite the hero (headline, sub, one CTA) and delete the hedging sentence.
3. Move clients to position 2; retitle the gallery; fix the FAQ `+` clip.
4. Swap hero + card images to the best 1792 px photos already in `public/images/`, delete the 10 orphans.
5. Reconcile 2010 vs 2014 across `site-data.ts`, metadata, and `artifacts/`.
6. Add `.gitignore` (node_modules, .vercel, exports, artifacts, *.zip) and untrack them.

**Phase 2 — restructure (1–2 days)**
7. Implement the 8-block home order; collapse the 4 repeated grids into distinct layouts.
8. Wire a display font (Oswald is already sitting in `.grok/fonts`) and add 3 full-bleed/dark bands.
9. Merge `/profil-perusahaan` duplication into the home "vendor readiness" block, or make that
   page purely the document/procurement destination.
10. Rewrite 4 FAQ answers around buyer questions; trim home to ~650 words.

**Phase 3 — credibility (needs client input)**
11. Real project cards: client (with permission), year, capacity/scope, duration, one-line outcome.
12. 2 permissioned testimonials + 1 team photo + 2 office photos.
13. Decide what happens to the ERP: ship it behind auth as a real demo, or delete ~1,450 lines and
    two heavy dependencies.

**Info to request from the client**
- Confirmed founding year and real project count (or permission to omit both).
- 3 projects with: segment, city, scope, year, rough capacity/MVA or panel count, duration.
- Written permission for the 4 client names (and logos, if desired).
- Is the survey actually free? Is the response time actually 1×24 h?
- Real photos at full resolution — current hero-quality assets max out at ~450 px.
- Contact person + WhatsApp number for the sales inbox (today it's a Gmail address).

## Note on tone

Nothing above says "invent claims". The site has real, checkable assets — NIB, KBLI 43211, PKP,
e-CHSEMS valid to 2027, four blue-chip client names, actual job photos. That's already more evidence
than most small contractors have. The fix is to *lead* with it and cut the apologising — one honest
disclosure line at the bottom instead of a disclaimer in every section.

---

## Status: implemented on `arena/46276af9-bsm-company-profile`

**Phase 1 — quick wins**

- [x] `/company-profile-public-safe-2025.pdf` shipped (8 pages, regenerated — the link no longer 404s)
- [x] Hero rewritten: outcome headline, one sentence of substance, one primary CTA
- [x] Client names moved from position 9 to position 2, in a marquee band
- [x] Gallery retitled; "ilustrasi" claims now sit where they belong (footnote)
- [x] Hero/card imagery swapped to full-resolution photos; 4 orphan images removed
- [x] 2010 vs 2014 reconciled to **2014** across the site, JSON-LD, and the PDF
- [x] `.gitignore` added; `node_modules/`, `.vercel/`, `exports/`, `artifacts/`, `screenshots/`
      and the 38 MB workspace zip untracked (37,342 → 272 tracked files)
- [x] `robots.txt` / `sitemap.xml` now agree on one origin
- [x] FAQ `+` icon clipping fixed (grid-rows accordion instead of `max-h`)

**Phase 2 — restructure**

- [x] Home reduced from 13 sections / 10 H2s to 8 blocks / 7 H2s
- [x] Four identical 4-up card grids replaced with: lead case study + 3 supporting cards,
      a numbered service list, an editorial process rule, and a definition list for documents
- [x] Display face wired (Oswald, already bundled in `.grok/fonts`), both fonts self-hosted
- [x] Navy full-bleed bands on hero, process, and contact; warm/neutral section alternation;
      blueprint grid texture; 3 px radii and hairline rules instead of shadowed floating cards
- [x] `/profil-perusahaan` rebuilt as the document/procurement destination (duplication removed)
- [x] FAQ rewritten around buyer questions; copy trimmed and de-hedged
- [x] One disclosure line in the footer instead of a disclaimer in every section

**Content integrity fixes in the PDF (this was the serious one)**

The shipped PDF still contained fabricated material. Replaced before publishing:

- Fake testimonials attributed to named people ("Andi Wijaya", "Sari Lestari")
- SBU Konstruksi / SIUJK / SMK3 certificates the company has not provided to us
- Invented client list ("RSPAD Gatot Soebroto", "Pabrik Elektronik Cikarang", …)
- Invented case studies with outcomes ("Produksi berjalan sesuai jadwal tanpa insiden")
- A placeholder phone number (`+62 812-3456-7890`) and email (`info@berjayasuksesmakmur.co.id`)
- Promo copy ("survey lokasi gratis") that the site's own CTA copy contradicts

Pages 5–7 now carry the same four documented work summaries as the site, the four verified
certificates, and the "Our Customers" names. Page 8 carries the real office addresses, phones,
and emails. The generator lives at `scripts/build-company-profile.py` so the PDF and the site
cannot drift apart again.

**Still needs the client**

- Real project data: client (with permission), year, capacity/scope, duration, outcome
- Confirmation of the founding year and any project count worth publishing
- Two permissioned testimonials, or none
- Is the survey actually free? What is the real response time?
- Full-resolution site photography (current documentary photos top out at ~450 px)
