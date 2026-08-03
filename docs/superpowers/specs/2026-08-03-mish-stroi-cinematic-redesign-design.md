# Миш Строй Cinematic Redesign

## Goal

Turn the existing Vite React roofing landing page into a premium, intentional cinematic experience for “Ремонт на Покриви и Безшевни Олуци Стара Загора - Миш Строй”. Each major chapter should feel like a complete viewport scene at 100% Chrome zoom without forcing internal scrolling. Desktop chapters target `100svh`; mobile chapters use `min-height: 100svh` and may grow naturally when content requires more height.

## Approved direction

Use the Cinematic chapters direction with a transparent sticky navigation layer. Keep visual language premium and restrained: deep roof-charcoal, warm orange accent, soft architectural neutrals, large editorial typography, real roof imagery, and layered gradients. The navbar remains transparent over the hero and chapter backgrounds, with dark gradients/text treatment preserving legibility.

Navigation contains the `Designer.png` logo, three destinations (`Услуги`, `Проекти`, `Контакти`), and a compact phone/inspection action. Desktop links remain visible; mobile uses a menu containing the same destinations. Do not add a solid navbar background by default.

## Page chapters

1. **Hero** — cinematic roof image, large Bulgarian headline, concise trust copy, one primary inspection CTA, phone shortcut, and compact rating/location proof. Remove calculator CTA and all calculator references.
2. **Services** — focused service overview with animated cards and service detail modal support. Preserve existing service data and inspection flow. Keep content compact enough for the viewport while allowing mobile natural growth.
3. **Gallery** — replace the current section content above the service grid with a gallery chapter. Preserve the exact heading copy `Инженерна прецизност.` and `Безкомпромисно качество.`. Start with one premium “projects coming soon” teaser and a reusable gallery data/rendering shape ready for a much larger future image collection. Existing local roof images may support the teaser, but no fake project claims should be introduced.
4. **Reviews/trust** — show the real 5.0 Google rating and 31 reviews, plus concise proof points from `COMPANY_INFO` and existing review data.
5. **Contact** — show real business name, address, phone, hours, service area, and inspection CTA.
6. **Footer** — real business information, useful anchors/legal content already present or required by the current site, and an embedded Google Maps iframe centered on `бул. "Свети Патриарх Евтимий" 128, 6000 Стара Загора`.

## Motion system

Add GSAP and `@gsap/react`. Use `gsap.context`/`useGSAP` cleanup and `ScrollTrigger` for scoped chapter choreography:

- split or staged heading entrances;
- image reveal and scale/parallax treatment;
- staggered service and trust cards;
- gallery teaser clip-path/scale reveal;
- chapter transition accents and hover micro-interactions.

Avoid a full-page smooth-scroll dependency. Do not hijack native scrolling. Add `prefers-reduced-motion` behavior that disables parallax and reduces animations to short opacity/color transitions.

## Responsive and layout contract

- Prevent horizontal overflow at every breakpoint.
- Desktop and tablet chapter composition must fit within viewport height where practical through fluid type, compact gaps, and grid changes.
- Mobile chapters use `min-height: 100svh`, not rigid fixed height, so Bulgarian copy remains readable and sections can grow.
- Map and footer may use natural height when required; no nested scroll containers.
- Keep fixed mobile action bar clear of content using bottom padding or an equivalent layout adjustment.
- Use real measurements in browser verification at common desktop and mobile viewport sizes.

## Content and removals

Remove `Calculator` component usage, calculator imports, calculator props, calculator buttons, calculator anchor scrolling, calculator menu items, calculator metadata/copy, and any remaining user-facing calculator mentions. Do not remove unrelated pricing/inspection information unless it is specifically calculator UI.

Preserve `Инженерна прецизност.`. It belongs to the gallery chapter heading, not a removed section. Preserve `Безкомпромисно качество.` as the paired heading line.

Use `Designer.png` from project root as the logo asset. Prefer an explicit import or Vite-safe asset URL and provide accessible alt text.

## Component boundaries

- `App`: chapter composition, modal state, and shared inspection handlers; no calculator state or handlers.
- `Header`: transparent responsive navigation and phone/inspection actions.
- `Hero`: cinematic first chapter with no calculator action.
- `ServicesSection`: service cards and inspection/detail interactions; no calculator CTA.
- `GallerySection` (new or focused replacement): heading, teaser, gallery data model, and future-ready image rendering.
- `Trust/Reviews` and `Contact/Footer` sections: focused content sections using `COMPANY_INFO` and existing review data.
- `ServiceDetailModal`: service detail and inspection action; remove calculator dependency if present.
- `index.css`: global fonts, palette utilities, overflow safeguards, reduced-motion rules, and shared chapter primitives.

## Verification

Run TypeScript check and production build. Run the site in browser and inspect at desktop and mobile sizes. Verify:

- no calculator text or calculator UI remains;
- `Инженерна прецизност.` and `Безкомпромисно качество.` remain visible in gallery chapter;
- transparent navbar shows exactly three requested destination links;
- `Designer.png` renders;
- all CTAs use provided phone/address data;
- map iframe loads with correct location query;
- no horizontal overflow;
- desktop chapters fit viewport without internal scrollbars;
- mobile chapters remain readable and grow when needed;
- reduced-motion mode avoids scroll-driven animation dependency;
- console has no runtime errors.
