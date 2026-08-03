# Миш Строй Cinematic Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build premium cinematic chapter landing page for Миш Строй with transparent three-link navigation, GSAP motion, gallery-first section, real contact/footer/map content, and responsive viewport-fit behavior.

**Architecture:** Keep current Vite React structure and shared inspection/service modal flow. Replace calculator-driven composition with focused page chapters: Hero, Services, Gallery, Trust, Contact/Footer. Centralize chapter styling and GSAP orchestration in a small hook/component pattern; preserve native scrolling and use scoped `ScrollTrigger` animations with reduced-motion fallback.

**Tech Stack:** React 19, TypeScript, Vite 6, Tailwind CSS 4, `motion/react` where existing service/modal behavior is useful, GSAP + `@gsap/react`, lucide-react, Playwright browser verification.

## Global Constraints

- Desktop chapters target `100svh`; mobile chapters use `min-height: 100svh` and may grow naturally.
- Transparent sticky navbar; exactly three destination links: `Услуги`, `Проекти`, `Контакти`.
- Use root `Designer.png` as logo with accessible alt text.
- Preserve exact gallery heading copy `Инженерна прецизност.` and `Безкомпромисно качество.`.
- Remove calculator component usage, imports, props, buttons, anchor scrolling, menu items, metadata/copy, and user-facing calculator mentions.
- Do not hijack native scrolling or add a full-page smooth-scroll dependency.
- GSAP animations must clean up through `useGSAP`/scoped context and respect `prefers-reduced-motion`.
- No horizontal overflow or nested scroll containers.
- Use provided business data: phone `088 527 1342`, address `бул. "Свети Патриарх Евтимий" 128, 6000 Стара Загора Център`, rating `5.0`, reviews `31`, hours `Денонощно 24/7`.
- Embedded Google Maps iframe must target the provided Stara Zagora address.

---

### Task 1: Remove calculator coupling and install GSAP

**Files:**
- Modify: `package.json`, `package-lock.json`
- Modify: `src/App.tsx`
- Modify: `src/components/Header.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/ServicesSection.tsx`
- Modify: `src/components/ServiceDetailModal.tsx`
- Modify: `metadata.json`
- Delete or leave unused: `src/components/Calculator.tsx` (delete only after confirming no imports remain)

**Interfaces:**
- `HeaderProps` becomes `{ onOpenInspectionModal: () => void }`.
- `HeroProps` becomes `{ onOpenInspectionModal: () => void }`.
- `ServicesSectionProps` removes `onOpenCalculator`.
- `ServiceDetailModalProps` removes `onOpenCalculator`.
- `App` owns only inspection modal and selected service state; no calculator handler/import/render.

- [ ] **Step 1: Add GSAP dependencies**

Run:

```bash
npm install gsap @gsap/react
```

Expected: `package.json` lists both packages and lockfile updates without unrelated dependency churn.

- [ ] **Step 2: Remove calculator props and UI from shared components**

Delete `Calculator` imports, `onOpenCalculator` props/destructuring, calculator buttons, and calculator menu actions. Preserve service inspection CTAs and modal pricing cards. In `App.tsx`, remove `handleOpenCalculator`, calculator render, calculator import, and all prop passing.

- [ ] **Step 3: Remove calculator metadata copy**

Update `metadata.json` description so it no longer says `калкулатор за цени`. Keep valid service, warranty, and emergency claims.

- [ ] **Step 4: Search for forbidden copy**

Run:

```bash
rg -n -i "calculator|калкулатор|onOpenCalculator|id=\\\"calculator\\\"" src metadata.json
```

Expected: no matches. If `rg` is unavailable, use repository search through the editor/tooling and confirm same result.

- [ ] **Step 5: Typecheck removal boundary**

Run:

```bash
npm run lint
```

Expected: PASS with no missing calculator prop errors.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json metadata.json src/App.tsx src/components/Header.tsx src/components/Hero.tsx src/components/ServicesSection.tsx src/components/ServiceDetailModal.tsx
if (Test-Path src/components/Calculator.tsx) { git rm src/components/Calculator.tsx }
git commit -m "refactor: remove calculator from landing page"
```

---

### Task 2: Rebuild transparent cinematic navigation and hero

**Files:**
- Modify: `src/components/Header.tsx`
- Modify: `src/components/Hero.tsx`
- Modify: `src/index.css`
- Use: `Designer.png`

**Interfaces:**
- Header emits no new callbacks beyond `onOpenInspectionModal`.
- Hero emits `onOpenInspectionModal`; all phone links read `COMPANY_INFO.phone`.
- Navbar anchors target `#services`, `#projects`, and `#contact`.

- [ ] **Step 1: Add Vite-safe logo import**

At top of `Header.tsx`, import the root asset:

```tsx
import designerLogo from '../../Designer.png';
```

Render it with `src={designerLogo}`, an informative Bulgarian `alt`, and bounded dimensions so it cannot enlarge navbar height.

- [ ] **Step 2: Replace header shell with transparent sticky layer**

Keep the header fixed/sticky at the top with a transparent background and pointer-safe gradient. Render exactly three desktop links: `Услуги`, `Проекти`, `Контакти`; retain compact phone/inspection action. Remove calculator icon/action. Mobile menu repeats those three links and phone/inspection actions. Use `aria-expanded`, `aria-controls`, and close menu after anchor click.

- [ ] **Step 3: Make hero one cinematic scene**

Remove calculator CTA and calculator icon. Keep one dominant inspection CTA, phone CTA, rating/location proof, and real roof image. Use `min-height: max(100svh, 680px)` on desktop through a semantic class or Tailwind utilities; keep content within the viewport using `clamp()` typography and compact responsive gaps. Preserve Bulgarian copy and avoid overflowing fixed-height containers.

- [ ] **Step 4: Add chapter primitives and reduced motion CSS**

In `src/index.css`, add a shared `.chapter` rule with `min-height: 100svh`, `overflow: clip`, `scroll-margin-top`, and mobile natural-growth behavior. Add `@media (prefers-reduced-motion: reduce)` to set animation/transition durations near zero and disable scroll behavior. Ensure `html, body, #root` do not create horizontal overflow.

- [ ] **Step 5: Typecheck and inspect**

Run:

```bash
npm run lint
npm run build
```

Expected: both PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/Header.tsx src/components/Hero.tsx src/index.css
 git commit -m "feat: add transparent cinematic header and hero"
```

---

### Task 3: Build services chapter and gallery teaser

**Files:**
- Modify: `src/components/ServicesSection.tsx`
- Create: `src/components/GallerySection.tsx`
- Modify: `src/App.tsx`
- Use: `src/assets/images/*.jpg`

**Interfaces:**
- `ServicesSection` accepts `{ onSelectService?: (service: ServiceItem) => void; onOpenInspectionModal?: (serviceName?: string) => void }`.
- `GallerySection` accepts no required props and renders a future-ready `galleryItems` array with `{ id: string; label: string; title: string; image?: string }`.

- [ ] **Step 1: Write gallery data/rendering shape**

Create `GallerySection.tsx` with a typed array:

```tsx
type GalleryItem = { id: string; label: string; title: string; image?: string };

const galleryItems: GalleryItem[] = [
  { id: 'preview-01', label: 'ОБЕКТИ / 01', title: 'Нови проекти скоро', image: heroImg },
  { id: 'preview-02', label: 'ОБЕКТИ / 02', title: 'Галерията се подготвя' },
  { id: 'preview-03', label: 'ОБЕКТИ / 03', title: 'Истински резултати. Скоро.' },
];
```

Use heading exactly:

```tsx
Инженерна прецизност.
<span>Безкомпромисно качество.</span>
```

Do not make fake claims about completed projects; labels must communicate preview/coming-soon state.

- [ ] **Step 2: Implement cinematic gallery teaser**

Use a one-scene responsive layout: heading/copy at left, large image or framed placeholder at right, and small preview rails/cards below or beside it. Add `id="projects"`. Use `chapter` class, `aspect-ratio`, `object-fit`, and natural growth on mobile. Add CTA to `#contact` or inspection modal, not calculator.

- [ ] **Step 3: Remove old gallery-heading misuse from services**

Remove `Инженерна прецизност.` and `Безкомпромисно качество.` heading block from `ServicesSection`. Keep service section heading focused on services and remove calculator CTA from its final callout. Replace final actions with inspection and phone/contact action.

- [ ] **Step 4: Compose chapters in App**

Render `<ServicesSection />` followed by `<GallerySection />`; keep service detail modal. Ensure no section uses `id="projects"` more than once.

- [ ] **Step 5: Typecheck and build**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/components/ServicesSection.tsx src/components/GallerySection.tsx
git commit -m "feat: add cinematic services and gallery chapters"
```

---

### Task 4: Add trust, contact, footer, and Google Maps chapter

**Files:**
- Create: `src/components/TrustSection.tsx`
- Create: `src/components/ContactFooter.tsx`
- Modify: `src/App.tsx`
- Modify: `src/index.css`

**Interfaces:**
- `TrustSection` reads `COMPANY_INFO` and `REVIEWS_DATA`; no props required.
- `ContactFooter` accepts `{ onOpenInspectionModal: () => void }` and reads `COMPANY_INFO`.

- [ ] **Step 1: Build trust/reviews chapter**

Create `TrustSection.tsx` with `id="reviews"` (no navbar link required), rating `5.0`, `31` Google reviews, guarantee/experience proof, and 1–2 existing review excerpts from `REVIEWS_DATA`. Use `min-height: 100svh`, compact responsive grid, and accessible star labels rather than relying on stars alone.

- [ ] **Step 2: Build contact chapter and footer**

Create `ContactFooter.tsx` with `id="contact"`. Include full business name, exact address, `tel:+359885271342` link while displaying formatted phone, 24/7 hours, inspection CTA, service region summary, footer anchors, and legal/contact copy already supported by current business data. Avoid invented social handles or legal claims.

- [ ] **Step 3: Add Google Maps iframe**

Embed a responsive iframe with a URL-encoded query for the exact address:

```tsx
const mapQuery = encodeURIComponent('бул. "Свети Патриарх Евтимий" 128, 6000 Стара Загора, Bulgaria');
<iframe
  title="Локация на Миш Строй в Стара Загора"
  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="h-full min-h-72 w-full border-0"
/>
```

- [ ] **Step 4: Compose final chapters**

In `App.tsx`, render Trust, ContactFooter, and ensure mobile fixed action bar gets bottom spacing so it does not cover footer/map content. Keep map/footer natural height even if larger than one viewport.

- [ ] **Step 5: Typecheck and build**

Run `npm run lint` and `npm run build`; expected PASS.

- [ ] **Step 6: Commit**

```bash
git add src/App.tsx src/components/TrustSection.tsx src/components/ContactFooter.tsx src/index.css
git commit -m "feat: add trust contact footer and map"
```

---

### Task 5: Add scoped GSAP chapter motion

**Files:**
- Create: `src/hooks/useCinematicMotion.ts`
- Modify: `src/components/Hero.tsx`
- Modify: `src/components/ServicesSection.tsx`
- Modify: `src/components/GallerySection.tsx`
- Modify: `src/components/TrustSection.tsx`
- Modify: `src/components/ContactFooter.tsx`

**Interfaces:**
- `useCinematicMotion(root: React.RefObject<HTMLElement | null>): void` scopes all selectors and cleans up all `ScrollTrigger` instances.
- Components expose stable `data-motion` attributes: `hero-title`, `hero-media`, `service-card`, `gallery-media`, `gallery-heading`, `trust-card`, `contact-panel`.

- [ ] **Step 1: Implement hook registration**

Create a hook using `useGSAP` and `gsap.context`, register `ScrollTrigger`, and select only descendants of the supplied root. Return early when `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. Use `contextSafe` only for event callbacks needing GSAP; no global selectors.

- [ ] **Step 2: Add hero animation**

Animate title and media from opacity/translate/scale with a `ScrollTrigger` tied to hero root; keep hero visible if JavaScript fails by using CSS-visible initial state or a no-JS-safe class strategy. Do not animate layout height.

- [ ] **Step 3: Add service/gallery/trust/contact reveals**

Use staggered `from` animations for cards and clip-path/scale reveal for gallery media. Use one timeline per chapter. Keep animation durations under roughly 1.2 seconds and avoid repeated expensive scroll handlers. Add `will-change` only while actively animating if needed.

- [ ] **Step 4: Add hover micro-interactions without accessibility regressions**

Use CSS transforms/colors for hover where possible. Preserve keyboard focus rings and do not require hover to reveal essential copy or controls.

- [ ] **Step 5: Build and lint**

Run:

```bash
npm run lint
npm run build
```

Expected: PASS with no GSAP type errors.

- [ ] **Step 6: Commit**

```bash
git add src/hooks/useCinematicMotion.ts src/components/Hero.tsx src/components/ServicesSection.tsx src/components/GallerySection.tsx src/components/TrustSection.tsx src/components/ContactFooter.tsx
git commit -m "feat: add scoped gsap chapter motion"
```

---

### Task 6: Browser viewport and content verification

**Files:**
- Modify only if verification finds defects: relevant `src/**/*.tsx`, `src/index.css`
- No new test framework required; use Vite build plus Playwright browser inspection.

**Interfaces:**
- Verification covers public page behavior, no API changes.

- [ ] **Step 1: Start dev server**

Run:

```bash
npm run dev
```

Open the printed local URL in Playwright/browser.

- [ ] **Step 2: Check desktop viewport**

At 1440×900 and 1280×800, verify with browser evaluation:

```js
({
  bodyScrollWidth: document.body.scrollWidth,
  viewportWidth: window.innerWidth,
  chapters: [...document.querySelectorAll('.chapter')].map((el) => ({
    id: el.id,
    height: el.getBoundingClientRect().height,
    viewport: window.innerHeight,
    overflowY: getComputedStyle(el).overflowY,
  })),
})
```

Expected: `bodyScrollWidth <= viewportWidth`; no chapter has nested scroll; hero/services/gallery/trust scene heights are approximately viewport height or naturally larger only when content requires it; footer/map may be naturally taller.

- [ ] **Step 3: Check mobile viewport**

At 390×844 and 768×1024, repeat measurement. Confirm text remains readable, chapters can grow naturally, fixed action bar does not cover CTA/map/footer, and no horizontal overflow exists.

- [ ] **Step 4: Check user-facing requirements**

Use browser snapshot/search to verify:

- navbar contains exactly `Услуги`, `Проекти`, `Контакти`;
- `Инженерна прецизност.` and `Безкомпромисно качество.` visible in `#projects`;
- calculator words absent from rendered DOM;
- `Designer.png` logo image loads;
- map iframe `src` contains encoded Stara Zagora address;
- phone link uses `+359885271342`.

- [ ] **Step 5: Check reduced motion and console**

Emulate `prefers-reduced-motion: reduce`, reload, confirm page remains visible without scroll-triggered dependency. Capture console messages and resolve runtime errors.

- [ ] **Step 6: Run final production checks**

```bash
npm run lint
npm run build
git status --short
```

Expected: lint/build PASS; only intended source, metadata, dependency, and documentation changes remain.

- [ ] **Step 7: Commit verification fixes**

```bash
git add src package.json package-lock.json metadata.json
git commit -m "fix: polish responsive cinematic landing page"
```

Only create this commit if Task 6 required source fixes; otherwise record verification output without an empty commit.
