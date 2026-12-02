# 04 · Design System & 3D Experience

## 1. Theme: **"Naksha"** (the map)

Look at Indian education websites and you see the same thing: white pages, blue or orange buttons, purple gradients, stock photos of students in caps. Space and galaxy themes are the other cliché.

AbKya is built as **one living 3D map at night**. The whole site is a dark, hand-carved landscape drawn in glowing contour lines (like a topographic naksha). Every stream is a region on this land. Every option is a place on it. Moving through the site means **the camera travels across the map**, and the student's choices light up as routes.

Why it fits:
- The name is a question: *"Ab kya karun?"* A map is where that question turns into routes you can actually see.
- It's calm and serious: dark, quiet, precise. This is a big decision, not a game show.
- It is genuinely 3D on every page, not a 3D banner stuck on a normal website.
- Nobody in Indian education looks like this.

Visual ingredients:
- **Kohl-black terrain** with **bone-white contour lines** that glow faintly.
- **Chartreuse** (electric yellow-green) as the single signal colour: your route, your choice, your saved places.
- **Mineral colours** for streams: ice, moss, jade, brass, rose quartz, slate. Muted, natural, never neon (except chartreuse).
- Fine film grain and soft fog so it feels physical, not plastic.
- An editorial serif for headings: feels like a well-made atlas, not an app.

## 2. Colour tokens

No orange, no saffron, no royal/sky blue, no purple, no yellow. Those are what every coaching and edtech brand uses.

Defined as CSS variables (Tailwind v4 `@theme`); Night is default, Day is optional.

| Token | Night (default) | Day | Used for |
|---|---|---|---|
| `--bg` | `#0D0F0C` kohl | `#EEEBE3` bone paper | Page / 3D fog colour |
| `--surface` | `#161A14` | `#FFFFFF` | Cards, panels (with glass blur over 3D) |
| `--surface-2` | `#20251D` | `#E4E0D4` | Inputs, raised cards |
| `--line` | `#2E3429` | `#CFC9B8` | Borders, contour lines in UI |
| `--text` | `#EDE8DC` bone | `#0D0F0C` | Main text |
| `--text-muted` | `#9A9F90` | `#5C6152` | Secondary text |
| `--signal` | `#C8F560` chartreuse | `#C8F560` (fill) / `#4A6B00` (text) | Primary buttons (kohl text on chartreuse), your route, saved pins, focus ring |
| `--quartz` | `#F2B8C6` rose quartz | `#B0485F` | Exams, secondary highlights |
| `--ok` | `#C8F560` | `#4A6B00` | Eligibility ✅ Open |
| `--caution` | `#D6C48A` brass | `#7A6A2E` | ⚠️ Extra step |
| `--danger` | `#FF6B6B` | `#B3261E` | Errors, ❌ Not open |

**Stream colours** (each stream owns a colour for its 3D region, cards and chips):

| Stream | Colour | 3D region on the map | Emblem |
|---|---|---|---|
| PCM | `#A9DCE3` ice | sharp crystalline peaks | prism |
| PCB | `#9BC88B` moss | soft green valleys with a river | seed pod |
| PCMB | `#8FD3B6` jade | plateau where peaks meet valleys | crystal with a leaf vein |
| Commerce (with / without Maths) | `#D6C48A` brass | terraced steps, like a ledger | stacked brass discs |
| Arts / Humanities | `#F2B8C6` rose quartz | rolling dunes with carved stone | open stone tablet |
| Diplomas / Vocational | `#A7B0B8` slate | workshop quarry with paths | anvil-shaped stone |

All text/background pairs must pass **WCAG AA (4.5:1)**. Chartreuse is used as a fill (with kohl text) or on kohl, never as text on the light theme.

## 3. Typography (all free on Google Fonts, self-hosted via Fontsource)

| Role | Font | Why |
|---|---|---|
| Display / headings | **Fraunces** (variable; italic for emphasis) | An editorial serif with character. Feels like a trusted atlas or a good book, not a startup. No Indian education site uses it. |
| Body / UI | **Manrope** | Very readable on small screens, slightly technical, pairs well with Fraunces |
| Hindi display (v2) | **Tiro Devanagari Hindi** | Matches Fraunces' bookish feel |
| Hindi body (v2) | **Mukta** | Clear at small sizes |
| Numbers in fact strips | Manrope, `tabular-nums` | Aligned figures |

Scale (mobile → desktop, using `clamp()`): H1 34→72, H2 26→44, H3 20→28, Body 16→17, Small 14. Headings in Fraunces with tight letter-spacing; one italic word per heading for emphasis ("Every path, *clearly* explained"). Line length max 68 characters.

## 4. Layout & components

- **Mobile-first.** Design at 360 px wide first, then 768, 1024, 1440.
- UI sits on **frosted glass panels** above the 3D world (`backdrop-filter: blur`, with a solid fallback).
- 8 px spacing grid. Card radius 22 px. Buttons are pill-shaped.
- Bottom tab bar on mobile; slim floating navbar on desktop.

Core components (`apps/web/src/components/ui`):

| Component | Notes |
|---|---|
| `Button` | primary = chartreuse fill + kohl text; secondary = bone outline; ghost. Slight magnetic pull on desktop. |
| `OptionCard` | the main card: real 3D depth (layers at different Z), tilts toward pointer, stream-colour edge light, emblem floating above the surface, bookmark pin |
| `GatewayCard` | the three big choices on a stream hub (National Exams · Diplomas · Graduation), shown as stone gateways in 3D |
| `FactStrip` | chips: ⏱ 4 years · 🎓 12th PCM · 📝 JEE Main · ₹ fee range |
| `RouteMap` | the path from "you" → this option → next steps → jobs; a 3D ribbon in full mode, animated SVG in Lite mode |
| `EligibilityBadge` | ✅ Open · ⚠️ Extra step · ❌ Not open, always with icon + words |
| `Breadcrumbs`, `BackButton` | on every inner page; breadcrumb styled as map coordinates |
| `BookmarkButton` | pin icon; fills chartreuse; a 3D pin drops onto the map and the Wishlist count ticks up |
| `SearchOverlay` | ⌘K palette on frosted glass; the world dims behind it |
| `Tabs`, `Accordion`, `Sheet` (bottom sheet), `Modal`, `Toast`, `Skeleton`, `Input`, `Select`, `PasswordInput` (show/hide + strength) |
| `SourceList` | official links + "Last checked: 12 Jun 2026" |

## 5. The 3D world (every page)

Built with **three.js + React Three Fiber + drei**, scroll-driven camera with **GSAP ScrollTrigger**, UI motion with **Motion** (`motion/react`).

### 5.1 One world, one canvas

There is **one persistent 3D canvas** behind the whole app (mounted once in the root layout). Pages don't load separate 3D scenes. Each route tells the world where the camera should be and what to light up:

```
route change → worldStore.setTarget({ camera, focusRegion, highlights })
            → camera flies there (0.9–1.4 s, eased)
            → HTML content for the page fades in on glass panels
```

This is what makes it feel like **one place you explore**, and it's cheaper than starting new 3D scenes on every page.

### 5.2 What the world does on each page

| Page | 3D behaviour |
|---|---|
| **Landing** | Scroll story (below). |
| **After 10th / After 12th picker** | Bird's-eye view of the map. Six stream regions rise slightly when hovered/tapped and show their name. Tap a region → camera dives into it. |
| **Stream hub** | Camera lands inside the region. Three stone **gateways** stand on the ground: National Exams · Diplomas · Graduation. Walk-through animation when one is chosen. |
| **Categories / option lists** | Camera moves along a road through the region; option cards are lined up beside the road as standing 3D tiles. Scrolling = travelling down the road. On phones: cards stack vertically with real depth, terrain moves slowly behind. |
| **Detail page** | Camera settles at one spot; terrain dims and blurs so text is easy to read. A 3D emblem of the item's stream/category turns slowly in the header. The **RouteMap** is a glowing chartreuse ribbon that draws itself from "You are here" through exam → degree → higher study → careers as you scroll. |
| **Switch Streams** | Two regions side by side; a bridge forms between them. Bridge is solid (✅ open), half-built (⚠️ extra step) or broken (❌ closed). |
| **Search** | World dims, results appear on glass; hovering a result makes its region glow on the map behind. |
| **Wishlist** ("Mera Naksha") | Bird's-eye map with your saved options as chartreuse pins. Tap a pin → its card. Tabs below for Streams · Degrees · Diplomas · Exams. |
| **Login / Register / Profile** | Camera parks at a quiet overlook above the map; forms on glass. |
| **About / legal / info pages** | Very slow drift over the terrain, heavily dimmed. Reading comes first. |
| **404** | The map ends at a cliff edge; the 3D question mark tips over. "This place isn't on the map. Search instead?" |

### 5.3 Landing scroll story (5 beats)

| Beat | What the student sees | Text |
|---|---|---|
| 1. Darkness → map | Black screen. Contour lines light up one by one and the terrain rises out of the dark. A large 3D question mark (the logo) floats above, slowly turning. | **"10th ya 12th ho gayi. Ab kya karun?"** · "Scroll to see the map" |
| 2. The noise | Fog rolls in, full of floating labels everyone has heard: "Science le lo, safe hai", "Engineering hi karna", "Commerce mein scope nahi"… They crowd the screen. | "Everyone has an opinion. Very few have facts." |
| 3. Clearing | The question mark's curve unbends and lays itself onto the terrain as a glowing dotted route; a wind sweeps the fog and the labels away. Two chartreuse routes appear on the ground: **After 10th** and **After 12th**. Both are tappable. | "Start from where you are today." |
| 4. The whole map | Camera rises to a bird's-eye view: six regions light up in their mineral colours with roads between them, including bridges between streams. | "Every stream, degree, diploma and exam, with what you study, the exams you need and the jobs it leads to." |
| 5. Three stones | Three carved stones rise: **Clear paths · Real details · Honest guidance**, each with one line. Then the CTA. | "Free. No college ads. No coaching ads." · **Start after 10th** / **Start after 12th** |

Everything you can click in 3D also exists as a normal HTML button (keyboard, screen readers, Lite mode, search engines).

### 5.4 Card and transition details

- **Depth cards:** each card has 3 layers (background, text, floating emblem) that separate when tilted (max 8°). Edge light in the stream colour follows the pointer. On phones: gentle idle float; device-tilt only if the student turns it on.
- **Card → detail:** the card flies toward the camera and becomes the detail page header (View Transitions API, Motion `layoutId` fallback) while the 3D camera moves to that item's spot.
- **Bookmark:** pin fills chartreuse, a small 3D pin drops onto the map, and the Wishlist count ticks up.
- **Page transitions:** camera move + 150 ms content fade. Content is readable immediately; the camera keeps moving behind it.

### 5.5 Small touches

- Cursor on desktop is a small chartreuse point (the logo's dot) leaving a short dotted trail, like a route being drawn.
- Empty Wishlist: an empty map with one dotted route: "No pins yet. Tap 📍 on any option to save it here."
- Night/Day toggle: the map's lighting changes from moonlight to an overcast paper-white morning (the Day theme).
- No sounds by default.

## 6. Performance & Lite mode (critical)

"Fully 3D" must still work for a student on a **₹8,000 Android with 3 GB RAM on slow 4G**.

| Rule | Detail |
|---|---|
| One canvas | Single persistent WebGL canvas for the whole app; no re-initialising per page. |
| Content first | Every page's HTML is prerendered and readable before the 3D loads. The 3D bundle loads after first paint. |
| Procedural world | Terrain, contour lines, gateways, pins and emblems are generated in code + shaders (noise-based heightmap, contour shader). Almost nothing is downloaded. Any GLB model is Draco/Meshopt-compressed; **total 3D assets < 1.5 MB**. |
| Render only when needed | `frameloop="demand"`: the scene renders only while the camera moves or something animates. Reading a detail page costs almost no battery. |
| Adaptive quality | drei `PerformanceMonitor` lowers pixel ratio, terrain detail and fog quality when FPS drops; `AdaptiveDpr`; pause when tab is hidden. |
| Auto Lite mode | Turns on when: `prefers-reduced-motion`, `saveData`, `deviceMemory ≤ 2`, no WebGL2, or FPS < 30 for 3 s. |
| Lite mode look | Same design, no WebGL: an SVG contour-line background with CSS parallax, CSS-3D tilt on cards, animated SVG RouteMap. It still looks like the map, just flatter. |
| Manual toggle | "Lite mode" switch in navbar menu + footer; remembered on that device. |
| Budgets | Initial JS (without 3D) < 170 KB gzip; 3D chunk < 250 KB gzip; LCP < 2.5 s on a Moto G-class phone over "Slow 4G"; CLS < 0.05. Enforced with Lighthouse CI. |
| Fonts | Subset, `font-display: swap`, preload only 2 weights. |

## 7. Accessibility

- Full keyboard navigation; visible chartreuse focus ring (with a kohl outline on light backgrounds).
- Canvas is `aria-hidden`; every 3D interaction has an HTML equivalent.
- `prefers-reduced-motion` → no camera flights, no tilt; content cross-fades only.
- Minimum tap target 44×44 px; body text ≥ 16 px; text on glass panels always meets AA contrast (panel opacity increases if needed).
- Colour is never the only signal (badges always have icon + words).
- Test with NVDA (Windows) and TalkBack (Android) before launch.

## 8. Design workflow

1. Build a small **Figma** file (free plan): tokens, core components, mobile screens for Landing, 12th picker, Stream hub, Degree detail, Wishlist, Login.
2. Prototype the 3D world early in a standalone R3F sandbox (terrain + contour shader + camera flights) and test it on a cheap Android phone **before** building pages on top of it.
3. Validate with 5 real students (at least one from a village or small town). Watch them use it; don't explain anything.
