# Data Plan

## Context provenance
- `এখন তুমি আমার জন্য একটা প্রিমিয়াম স্নিকার সাইট অর্থাৎ জুতার সাইট বানিয়ে দাও অনলাইন থেকে বিভিন্ন ভাইব কোডিং এর মাধ্যমে করেছে এমন এমন সাইট দেখে কর আর হ্যা যা ইমেজ প্রয়োজন হবে তুমি গুগলের নেনো বানানা 3 ফ্রি মডেল দিয়ে তৈরি করে নিতে পার` (verbatim request; premium sneaker storefront inspired by vibe-coded sites found online, images AI-generated)
- `আর যদি কিছু প্রয়োজন হয় তাহলে বলবে` (verbatim; nothing blocking — brand, catalogue and prices are the builder's fictional storefront content, all editable later)
- User prefers Bengali content (standing preference); UI copy is Bengali with English display typography, prices in ৳ (BDT), cash-on-delivery / bKash / Nagad checkout options.

## Tested sources
### Web search — vibe-coded sneaker site patterns
**Used by**: design direction only (no runtime data)
**Test command**: `browser.search "vibe coded premium sneaker website design awwwards style hero product showcase"`
**Sample output**: HAOB SHOES concept (https://8080.ai/projects/footwear-shoes/architecture) — full-screen cinematic hero, oversized floating/rotating sneaker, mouse-influenced rotation, collection + featured product + brand story + gallery scenes, shoes presented like digital art; Nike Air Max 90 master prompt (https://app.notion.com/p/NIKE-AIR-MAX-90-Sneaker-Website-Complete-Master-Prompt-3939d1f524158183ac14f933ca635a11?source=copy_link) — dark cinematic product world, large editorial text, glass UI, scroll-driven motion.
**Processing**: adopt the patterns (dark cinematic hero, floating shoe with pointer parallax, oversized condensed type, marquee, colourway switching, collection grid, limited-drop countdown, story section) with an original fictional brand (STRYDE) and original product names — no Nike/Jordan trademarks, copy or assets.

### Generated imagery (user-requested)
**Used by**: hero + product catalogue + story section, imported from `client/src/assets/`
**Test command**: build-time `media.generate_image` calls (4 images) into `workspace/ts-spaces/premium-sneaker-site/client/src/assets`
**Sample output**: to be verified visually with `muse.read` before use; discard any with baked-in text, logos or watermarks
**Processing**: 4 studio shots on near-black backgrounds (hero floating sneaker, runner profile, high-top, lifestyle/detail). Catalogue colourways reuse base shots with CSS hue-rotate so each of the 8 fictional models has a distinct colour while the dark backdrop stays neutral. This is a fictional brand's own product line, so generated product imagery is the correct channel; no real product is depicted.

## Long-term data behavior
- **Refresh policy**: none — catalogue is static fictional storefront content in the client; no external feed.
- **Growth**: cart items, wishlist entries, orders and newsletter signups persist in ctx.db via server actions.
- **Ordering**: cart/wishlist by insertion; catalogue sortable by price/popularity client-side.
- **Time semantics**: limited-drop countdown targets a fixed drop instant (20 Dec 2026, Asia/Dhaka) computed client-side; order timestamps stored as instants, rendered viewer-local.

## Rejected approaches
- **Tried**: real branded sneaker photos / shopping product cards with store links
  **Why rejected**: user asked for a premium sneaker *site* (a storefront to browse and order from) with AI-generated images, not a shopping-research page; real Nike/Adidas photos would misbrand a fictional store. No `bindProduct` because there are no external store URLs.
- **Tried**: Three.js 3D shoe model
  **Why rejected**: no 3D asset available; pointer-parallax floating generated imagery + scroll reveals deliver the vibe-coded feel reliably on phones.

## Premium upgrade (2026-12-14, "আরো প্রমিয়াম কর")
- 3 more generated images (macro.webp carbon/air-cushion macro, unbox.webp gift-box unboxing, night.webp Dhaka rooftop campaign) via build-time `media.generate_image`, visually verified, no text/logos.
- Gold accent system, film grain, rotating premium badge, stock bar, craftsmanship gallery + stats, VIP Club tiers (Silver/Gold/Black), FAQ accordion, sticky mobile buy bar. No backend/schema change.

## Try-On Studio upgrade (2026-12-14)
- User asked: colour variants, on-foot standing/walking/running views, more premium/professional features, dark+light mode, English default with Bengali option, premium buttons, less text, more whitespace.
- 3 more generated images (stand.webp studio standing, walk.webp city walking, run.webp sprinting — volt knit sneaker on foot, no text/logos) via build-time `media.generate_image`, visually verified.
- Colourways: 6 swatches recolour studio + on-foot shots via hue-rotate offsets from the volt base; per-product hueBase normalises runner/hightop shots. Try-On Studio adds drag-to-rotate, zoom slider, auto-play view cycling, motion animation per mode (stand slow zoom, walk bob, run shake + speed lines). Product modal reuses the same 4 views + colourways.
- i18n: full EN/BN dictionary, English default, toggle in nav, persisted in localStorage; theme dark/light toggle persisted likewise. Copy trimmed throughout, section padding increased. No backend/schema change.

## Video-like motion + full-screen viewer (2026-12-14)
- User: make it like a full video (a person actually walking), clicking any shoe opens it full screen, walk/run views weren't clearly visible.
- Real video generation was attempted first (walk/run/stand clips from the on-foot stills) but the media service returned 403 "Video generation isn't available in your country or region" — a lasting restriction, so no retry.
- Alternative shipped: 2 generated 2x2 stride-frame sheets (walk + run, same person/shoes/scenes, shoes large and fully in frame in every panel), sliced with ffmpeg, then motion-interpolated (ffmpeg minterpolate, mci/aobmc) into 13-frame gait cycles per mode (walk-g0..g12.webp / run-g0..g12.webp, 1152x644) so the stride plays continuously at ~7-10fps instead of a 4-frame slideshow. MotionView crossfades the frames with a slow camera drift + video-style progress bar and live dot; play/pause controls; reduced-motion shows a still frame.
- Visibility fix: old portrait stills were centre-cropped by landscape stages (shoes cut off) and shaken by CSS. Stages are now 4:3 / 16:10 with shoe-anchored object-position; stand push-in anchored at the shoes; shake/bob/speed-lines removed. Try-On Studio defaults to Walking.
- Full-screen viewer: clicking any product shoe (hero, collection cards, limited drop, studio expand, modal expand) opens a viewport-filling viewer with the motion stage, prev/next shoe, mode tabs, colourways, sizes, wishlist and add-to-bag; Esc/arrows supported, body scroll locked. No backend/schema change.

## Selective colour + new gait + 360° (2026-12-14)
- User: changing shoe colour changed everything; only the shoe's coloured part should change. Also walking/running motion was not good enough (shoes must be fully visible, premium, video-like), and any shoe should rotate 360° by dragging.
- Root cause: CSS `hue-rotate` on the whole photo (background, skin, clothes, neon all shifted) and the site accent followed the colourway. Fix: selective recolour — a shared WebGL renderer shifts hue only for saturated pixels near the shoe's base hue (AeroX/on-foot volt 78°, Flame red 2°, Court blue 232°), everything else passes through untouched; results cached as data URLs per (photo, colourway). Site accent is now brand-fixed volt, so only the shoe's coloured part changes anywhere (hero, studio, collection, drop, modal, fullscreen, cart).
- Walking/running: old frames were motion-interpolated from 4 poses and showed ghost/double shoes, and 16:9 frames were side-cropped by 4:3 stages. Replaced with 2 new generated 6-panel gait sheets (3×2, same person/shoes/scene, both shoes fully inside every panel with margin, no foliage/green background lights to collide with the volt hue), sliced to walk-f0..f5 / run-f0..f5, played as real frames (walk 175ms, run 110ms, 70ms crossfade) with object-contain over a blurred backdrop so both shoes are always fully visible. Stage aspect 6:5 on phones.
- 360°: 3 generated 8-angle turntable sheets (one per model, reference-image based, 45° steps), sliced to spin-{aerox,flame,court}-0..7. New "360°" mode in studio, product modal and fullscreen for every product: drag (or arrow keys) scrubs the full circle with crossfade between angles, slow auto-rotate when playing, degree readout + angle dots. Selective recolour applies to turntable frames too.

## Professional studio 360° drag (2026-12-14)
- User: the 360° view was not professional; in the studio the shoe should rotate by dragging with the mouse, and look good on all devices.
- Diagnosis: only 8 angles (45° steps) with crossfade ghosting, square frames letterboxed small inside the stage over a blurred duplicate backdrop, fake ±38° tilt-drag in Studio mode, auto-rotate fighting the drag.
- Fix: 3 more generated offset turntable sheets (8 in-between angles per model, reference-image based, visually verified, no text/logos), interleaved with the existing 8 for 16 angles/model at 22.5° steps. All 48 frames normalised in Python/PIL onto one 1200×900 (4:3) studio backdrop — shoe scale, centre and sole baseline matched across frames (flame/court sheets had two back angles swapped; corrected in sequence). A 16-panel single sheet (400px panels, scrambled angles) and ffmpeg minterpolate (ghost shoes) were tested and rejected.
- Studio mode IS the 360° view now (default mode; separate 360° tab removed, 4 tabs): mouse/finger drag with velocity inertia, eased crossfade, idle auto-rotate that pauses on hover/drag/pause-button, keyboard arrows/Home, ±45° nudge buttons, degree readout + angle track, zoom applies to frames only. Stage is 4:3 on every device (frames fill it, shoe large and uncropped); taller fullscreen stages letterbox into a matching spotlight backdrop via object-contain. Tapping any shoe opens fullscreen on the studio 360° view. No backend/schema change.

## Claude premium pass (2026-12-14)
- User asked to give the whole file to Claude and make everything premium; Claude's returned files (index.html / styles.css / app.js / README, "Stride Aero X1 — 360° Sneaker Studio") were applied as patterns onto the existing store, keeping all products, photos, cart, wishlist, orders and checkout.
- New Colour Lab: Claude's per-part colouring (Upper / Sole / Laces / Accent, preset swatches + custom colour picker, 6 colorways incl. brand Volt, reset, saved in localStorage) on an SVG shoe adapted from Claude's artwork; only the shoe changes, never the page. "Add this design to bag" adds the AeroX with the studio size.
- 360° studio gains Claude's angle slider, auto-rotate toggle and reset-view in the turntable chrome (drag inertia already present).
- Walking/running gains a speed slider (0.5–2×, km/h readout) in the studio and full-screen viewer; gait frame rate and progress bar follow it.
- Full-screen viewer gains a true Fullscreen API toggle with a toast when the browser blocks it.
- Floating glass pill nav, EN/বাংলা segmented toggle, cart badge bump, skip link, visible focus rings, first-visit theme follows prefers-color-scheme, <html lang> follows the language toggle. No backend/schema change.
- Colour Lab designs are stored on the cart line (migration 0003, `cart_items.design` = upper,sole,laces,accent hex list), shown in the bag with the design preview and colour dots, and carried into the order item name.

## Colour Lab photorealistic shoe (2026-12-14)
- User (screenshot of Colour Lab): "এই সেকশন টা তুমি রিয়েল কর" — the flat cartoon SVG shoe must become a real photorealistic sneaker, colours changing only the shoe's parts, premium.
- Generated `lab-real.webp` (build-time `media.generate_image`, visually verified, no text/logos): side-profile studio photo with each part in its own saturated segmentation colour — royal-blue upper (224°), yellow sole (46°), lime laces (74°), magenta accent stripe + heel strip (326°) — then background/shadow matted to a transparent cutout (border-connected neutral flood fill, feathered) so it sits on both light and dark themes.
- Per-part WebGL colourise renderer replaces the SVG: pixel assigned to nearest part hue (48° falloff, saturation/value gate so lining/eyelets/highlights stay neutral), target hue/saturation with photo lightness remapped around the target (clamp 0.015–0.97) so white/black/volt parts keep knit texture, stitching and shading. Validated offline in Python for Ember/Volt/wild combos before wiring; results cached per colour set, previous render held during colour-picker drags. Cart design thumbnail uses the same real shoe. No backend/schema change.
