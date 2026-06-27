# Kembali Pulih — Website

Situs landing page satu halaman untuk brand **Kembali Pulih** — platform edukasi & healing berbasis kebahagiaan bersama Pak Andi (Happiness Expert).

> _Datang Bahagia, Pulang Bahagia._

Dibangun dengan **HTML, CSS, dan JavaScript murni** (tanpa build step) mengikuti
**Brand Guidelines v1.0** Kembali Pulih.

## Struktur

```
.
├── index.html          # Seluruh halaman (single-page, long-scroll)
├── css/
│   └── styles.css      # Design system + seluruh styling
├── js/
│   └── main.js         # Sticky nav, mobile menu, reveal, FAQ, form, dll.
└── assets/
    ├── logo.png            # Logo lockup resmi (gelap) — untuk background terang
    ├── logo-light.png      # Logo lockup (ivory) — untuk background gelap
    ├── butterfly.png       # Ikon kupu-kupu (gelap)
    ├── butterfly-light.png # Ikon kupu-kupu (ivory) — ornamen di section gelap
    ├── butterfly-sage.png  # Ikon kupu-kupu (sage) — watermark hero
    └── favicon.png         # Favicon (kupu-kupu di kotak olive)
```

## Section halaman

1. **Hero** — tagline, headline, dua CTA, kartu visual + quote
2. **Strip nilai** — marquee 5 nilai inti
3. **Tentang** (01) — brand story, filosofi, 5 nilai inti
4. **Pendekatan** (02) — 4 langkah: Sadari → Terima → Ubah Sudut Pandang → Kembali Pulih
5. **Untuk Kamu** (03) — 4 content pillar (Jodoh 40% · Keluarga 30% · Kesehatan 20% · Rezeki 10%)
6. **Program** (04) — funnel: Ebook → WA Channel → Webinar Rp9.000 → Seminar → 1-on-1 → Audio
7. **Sosok** (05) — profil Pak Andi
8. **Cerita** (06) — testimoni (contoh placeholder)
9. **Quote band** — kutipan besar
10. **FAQ** (07) — accordion
11. **Mulai** (08) — form lead magnet ebook gratis
12. **Footer** — navigasi, sosial, disclaimer

## Design system (dari brand guideline)

| Token | Hex | Pemakaian |
|-------|-----|-----------|
| Olive Dark | `#272724` | Heading & background gelap |
| Sage | `#8E9570` | Body text & mid tone |
| Amber Gold | `#B98A3B` | Aksen (CTA, headline, ornamen) — sparingly |
| Warm Ivory | `#F1F0E8` | Background dominan (~70%) |

- **Font:** Cormorant Garamond (display/heading/quote) + Manrope (body/UI) — via Google Fonts
- **Spacing:** token 4 / 8 / 16 / 24 / 40 / 64 / 96 px
- **Aturan warna:** Ivory dominan, Amber hanya sinyal, maksimal 3 warna brand per area

## Menjalankan

Cukup buka `index.html` di browser, atau jalankan server statis:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Yang masih placeholder (siap diganti)

- **Foto** Pak Andi (hero & section Sosok) — ilustrasi placeholder bernuansa brand
- **Testimoni** — contoh, ditandai jelas di bawah grid
- **Tautan CTA/funnel** — ebook, WhatsApp Channel, webinar, booking 1-on-1 (`[data-placeholder]`)
- **Form ebook** — demo front-end; sambungkan ke layanan email (mis. Mailchimp/Brevo) untuk pengiriman otomatis
- **Sosial** — `@kembalipulih_id` (IG & TikTok) sesuai guideline

Cari atribut `data-placeholder` di `index.html` untuk menemukan semua tautan yang perlu diisi.
