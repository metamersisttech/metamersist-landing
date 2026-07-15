# Image Suggestions for MetaMersist Landing Page

## Where images can go (by section)

---

## 1. BentoGrid Product Cards — HIGH PRIORITY

The `BentoGrid` component accepts a `bgImage` prop on each card. Currently all 4 cards use solid color backgrounds. Adding a real photo as a background with the dark overlay already built in would dramatically improve credibility.

To use: pass `bgImage="/images/your-photo.jpg"` instead of `bgColor` in `content.ts`.

### Card 1 — FarmerApp (`bg-sky-100` currently)
**Goal:** Show real farmers + technology coexisting  
**Search terms:**
- Unsplash: `"Indian farmer smartphone"`, `"livestock market India"`, `"cattle trader mobile"`
- Pexels: `"farmer mobile app India"`, `"rural India market"`, `"buffalo cattle trade"`
- Freepik: `"Indian farmer technology"`

**Best option:** Photo of a farmer holding a phone at a livestock market — warm, human, credible. If none available, a wide shot of a rural animal market in Maharashtra works.

---

### Card 2 — Flyr (`bg-purple-100` currently)
**Goal:** Community, connection, warmth  
**Search terms:**
- Unsplash: `"friends gathering India"`, `"young people meetup"`, `"community celebration"`
- Pexels: `"friends phone India"`, `"social gathering urban India"`

**Best option:** Candid photo of a group of young people at an event, ideally Indian context.

---

### Card 3 — LegalMind AI (`bg-emerald-100` currently)
**Goal:** Legal credibility + AI modernity  
**Search terms:**
- Unsplash: `"legal documents India"`, `"court India"`, `"lawyer technology"`, `"AI legal"`
- Pexels: `"legal document close up"`, `"scales of justice"`, `"law books technology"`

**Best option:** Close-up of legal documents or a laptop with legal text — clean, minimal, serious. Avoid anything that looks stock-ish (no anonymous hands on gavel).

---

### Card 4 — AgriInsights (`bg-amber-100` currently)
**Goal:** Data + nature — technology over farmland  
**Search terms:**
- Unsplash: `"aerial farmland India"`, `"drone agriculture"`, `"crop field satellite"`, `"smart farming"`
- Pexels: `"agriculture data visualization"`, `"drone farm India"`, `"crop monitoring"`

**Best option:** Aerial/drone shot of Indian farmland — green and gold fields. Or a split showing farmland + data overlay.

---

## 2. FeatureIntro Section — MEDIUM PRIORITY

Currently 3 icon columns with text. The section has no background image and is very text-heavy.

**Options:**
- Add a subtle gradient or mesh background to the section container
- No image needed if the text is strong — the section is intentionally minimal

**If you want an image here:**  
A wide, abstract AI/neural network illustration as a section background (low opacity, 10-15%) adds depth without distraction.  
Search: `"neural network abstract blue"`, `"AI data visualization background"` on Unsplash (free for commercial use).

---

## 3. GetStarted / CTA Section — LOW PRIORITY

Currently 4 icon + text blocks. Clean and functional. No image strictly needed.

**Optional enhancement:** A subtle background texture or a photo of Machindra and Pranav (team photo) in this section adds personal credibility — NVIDIA reviewers like to see real faces.

---

## 4. Navigation Logo — DONE
Logo SVG already at `/public/images/logometamersist.svg` ✅

---

## 5. OG / Social Preview Image — NEEDED BEFORE LAUNCH

The site currently has no `og:image` set in `layout.tsx`. NVIDIA partner managers may share or preview your link — without an OG image, it shows a blank card.

**Create a 1200×630px image with:**
- MetaMersist logo (top left)
- Headline: "AI-Powered AgriTech & LegalTech"
- Subtext: "LegalMind AI · FarmerApp · AgriInsights"
- Brand colors: sky blue `#0ea5e9` background, white text
- Save to `/public/images/og-image.png`
- Add to `layout.tsx` metadata:
  ```ts
  openGraph: {
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    ...
  }
  ```

---

## Recommended Image Sourcing Order

1. **Real product screenshots** (LegalMind UI, FarmerApp UI) — most credible, use first
2. **Real team photos** (Machindra + Pranav) — for GetStarted section
3. **Real location photos** (Maharashtra farms, market photos you've taken) — authenticity wins
4. **Stock photos** — only if none of the above are available

## File Naming Convention

Place all images in `/public/images/` and use kebab-case:
- `farmerapp-hero.jpg`
- `legalmind-ui.jpg`
- `agriinsights-field.jpg`
- `flyr-community.jpg`
- `og-image.png`
- `team-photo.jpg`
