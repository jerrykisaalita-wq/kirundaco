# Kirunda & Co. Advocates — Chambers Website Recreation

> **Notice & Provenance Disclaimer**
> 
> This project is a precision recreation based on the layout architecture, typographic hierarchy, and visual design of [7thfloor.com.au](https://www.7thfloor.com.au/) (7 Wentworth Selborne Chambers, Sydney, Australia) correlated with the real business data, team roster, practice specialisations, and publications scraped from [kirundaco.com](http://kirundaco.com/) (Kirunda & Co. Advocates, Kampala, Uganda).
>
> **Private Study & Reference Recreation**: The architectural layout concepts, typography framework (Aeonik), and stylistic structures belong to their original designers and rights holders. Every entity, advocate portrait, practice area, and publication has been correlated and replaced with Kirunda & Co. Advocates data.

---

## 1. Project Overview & Correlation Matrix

| 7th Floor Architecture (`7thfloor.com.au`) | Correlated Kirunda & Co. Replaced Data | URL Route |
| :--- | :--- | :--- |
| **Home Hero 1** (Editorial Slider) | "Trusted. Experienced. Leading." / "Counsel in Kampala, Uganda." | `/` |
| **About Us** (`● About` / Silks & Juniors) | Kirunda & Co. History, Relationship-Based Service, ULS Ethics | `/about-us` |
| **Barristers** (Filterable Member Grid) | 10 Advocates & Team with Real Headshots, Seniority, Specialties | `/barristers` |
| **Barrister Profile** (`hero3` Profile Page) | Individual Bio, Admissions, Education, Key Matters, Contact Action | `/barristers/:slug` |
| **Specialties** (Interactive Vertical Tabs) | 9 Core Practice Disciplines with Focus Areas & Lead Contacts | `/specialties` |
| **International** (Cross-Border Practice) | East African Regional Integration (EAC Treaty, EACJ, AfCFTA) | `/international` |
| **Clerk** (Simon Walker Senior Clerk) | Practice Administration (Kamanyire Muhamad & Bridget Paaya) | `/clerk` |
| **Readership** (Apprenticeship and Clerkship & Bar Mentoring) | Post-LDC Apprenticeship and Clerkship Program, Mentorship, Accommodation & Support | `/apprenticeship-and-clerkship` |
| **Contact** (Phillip St Sydney) | Suite 5, Plots 5, 7 Coral Cres, Kampala, Uganda / Brief Form | `/contact` |
| **News & Announcements** | 5 Scraped Articles, Legal Digests, Aviation Rights, Arbitration | `/insights` |
| **Article Reader** | Single Insight Reader with Full Text & Share Tools | `/insights/:slug` |
| **Privacy Statement** | Uganda Data Protection and Privacy Act (DPPA 2019) Compliance | `/privacy-statement` |

---

## 2. Directory Structure

```
g:\law website\
├── data\                          # All raw scraped WP API dumps & structured JSON
│   ├── team.json                  # 10 Advocates with roles, photos, bios & credentials
│   ├── practice_areas.json        # 9 Practice areas with bullet focus scopes & leads
│   ├── articles.json              # 5 Clean legal articles & digests
│   ├── brand_identity.json        # Firm brand info, slogan, addresses & phones
│   ├── pages.json                 # Raw WordPress pages dump
│   ├── posts.json                 # Raw WordPress posts dump
│   ├── media.json                 # Raw WordPress media dump
│   ├── raw_html\                  # 23 Saved raw HTML files from kirundaco.com
│   └── markdown\                  # 23 Markdown representations of scraped pages
├── public\
│   ├── fonts\                     # Self-hosted Aeonik font family (Light, Regular, Medium, Bold, Black)
│   └── images\                    # Scraped advocate portraits, official logos & chambers assets
├── src\
│   ├── components\
│   │   ├── Header.tsx             # Top utility contact bar + sticky navigation + mobile drawer
│   │   ├── Footer.tsx             # Chambers 4-column footer with addresses, links & disclaimer
│   │   └── ScrollToTop.tsx        # Instant scroll-to-top handler on route changes
│   ├── data\
│   │   └── firmData.ts            # Strongly typed TypeScript database of all firm assets
│   ├── pages\
│   │   ├── Home.tsx               # Full-screen editorial slider, stats, featured members & news
│   │   ├── AboutUs.tsx            # Chambers story, culture of dialogue, standards & ethics
│   │   ├── Barristers.tsx         # Interactive search, category tabs, and practice filter
│   │   ├── BarristerDetail.tsx    # Individual advocate page with headshot, VCard, bio & cases
│   │   ├── Specialties.tsx        # Interactive tabbed practice area explorer with focus lists
│   │   ├── International.tsx      # EAC Regional integration & cross-border advisory
│   │   ├── Clerk.tsx              # Practice administration, brief intakes & fee transparency
│   │   ├── Readership.tsx         # Apprenticeship and Clerkship guidelines, testimonials & bar training framework
│   │   ├── Contact.tsx            # Interactive electronic brief form, map, registry hours
│   │   ├── Insights.tsx           # Knowledge center listing all scraped legal digests
│   │   ├── InsightDetail.tsx      # Full-length article reader
│   │   └── PrivacyStatement.tsx   # DPPA 2019 statutory privacy statement
│   ├── App.tsx                    # React Router configuration
│   ├── main.tsx                   # React root entrypoint
│   └── index.css                  # Tailwind styles + custom 7th Floor aesthetic tokens
├── dist\                          # Compiled production build ready for deployment
└── vite.config.ts                 # Vite bundler configuration
```

---

## 3. Running the Project Locally

### Development Server:
```bash
npm run dev
```
Runs at `http://localhost:3000`.

### Production Build:
```bash
npm run build
```
Generates the optimized static distribution in `dist/`.

### Preview Production Build:
```bash
npm run preview
```
Runs at `http://localhost:4173`.

