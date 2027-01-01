# Muhammadi Tour, Travel & Ziyarat Pvt Limited — Website

Public website copy of Muhammadi Tour, Travel & Ziyarat Pvt Limited
(CEO Raja Sajid Rafique). Hajj, Umrah and Ziyarat packages with hotel
distance and transport, China scholarship guidance, and Europe & Arab
ticketing. Serving Azad Kashmir, Rawalpindi, Islamabad and all Pakistan
through online / WhatsApp enquiry: **0300 5315320**.

Rates shown are the public displayed reference fares (checked
31 December 2026). They are **not guaranteed** — the final fare, hotel,
transport and dates are confirmed in writing on WhatsApp before booking.

## Run locally

No build step. Any static server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy on Vercel

Import this repository in Vercel with framework preset **Other** and no
build command. `vercel.json` is already included.

## What works in this copy

- Compact 7-button menu: Islam360, Safar-e-Muqaddas, Scholarship,
  Ticketing, B2B, More, Enquiry (Quran Pak / Zikar / Darood Pak inside
  Islam360).
- Hajj / Umrah / Ziyarat / Ticketing / China packages with hotel
  distance, transport and WhatsApp rate-confirm buttons.
- Islam360: surah list, tasbeeh counter, Darood Pak, Hajj & Umrah guide,
  Ziyarat places.
- Scholarship public categories, B2B public information, news with
  source and date.
- Enquiry form that composes a WhatsApp message.

## What needs a backend (not in this public copy)

The full software on the Muse platform also has owner/B2B systems that
need a real database and server-side authentication. They are **not**
included here, and no private data is in this repository:

- Leads inbox (enquiries currently go to WhatsApp only).
- B2B partner login/signup, approval and wholesale rates.
- Owner admin: editable packages/news, rate proposals, backup/restore.
- Owner-only Scholarship Hub detail and the 36-airline owner directory.
- Full in-site Quran reader data (114 surahs with Kanzul Iman and
  Tafheem-ul-Quran) — add the licensed data files and a reader page to
  enable it here.
- Daily automatic rate/news checks.

To enable those, add a backend (for example Next.js API routes or a
separate API) with a database such as Supabase/Postgres, hash partner
passwords server-side, keep wholesale/owner data behind authenticated
server checks, and put secrets only in environment variables — see
`.env.example`. Never commit real keys, passwords, leads or partner data
to this public repository.

## Pending owner inputs

CEO photo, domain, office address, licence number, professional email
and first real customer reviews are pending from the owner and are
intentionally not invented here.
