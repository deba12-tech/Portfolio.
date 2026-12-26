# Redesign: FRAME / 01
- Source: port-de main a840403. Keep App Router, TypeScript and verified site config; no backend. Work on redesign/cinematic-editorial only.
- Reference: manndamani.com actual hero, fixed compact nav, rotating numbered work and scroll-to-play immersive scenes observed in browser; later gallery/contact/footer structure inspected in rendered accessibility tree and public page data. No copied assets or compositions. Initial loader and mobile behavior of reference not verified.
- Existing deployed HTML and site source: lavender glass cards, generalist framing, fake “message sent” handler and two simultaneous Lenis RAF loops. Replace them, not the verified projects or social/contact anchors.
- Art direction: print-editorial, warm ivory / ink / vermilion, overscale tight sans, italic serif marginal notes, mono scene labels, portrait photo as itself. Deliberate clear content before effects.
- Motion: GSAP timelines, masked hero and image reveals, scroll-linked portrait and project parallax, pinned design-to-code vignette with mobile/reduced-motion fallback. No scroll hijack or forced loader.
- Work: Kodeye MVP and LifeLink extension first, then hospitality demo work (Elisaa, Rock Inn Cafe, Cafe Pal). Source screenshots for Kodeye/LifeLink; Elisaa actual local running website hero frame. Its former public deployment returns 404, so the repository is linked instead. Clearly label all illustrative work. No invented client relationships, metrics or testimonials.
- Portrait: supplied by Debangan; resized and WebP encoded only. Visual studies are original code-generated design exercises, not claimed photography.
- Contact: direct mailto and verified social links. No fabricated form success.

- Link audit: GitHub profile and all project repositories returned HTTP 200. Kodeye, Rock Inn Cafe, and Cafe Pal demo URLs returned HTTP 200. Elisaa returned 404; removed the dead link. LinkedIn returned 999 (automated access restricted); preserved existing verified profile URL.
- Retired legacy components and double-animation provider are removed from this branch, not from the original main branch. The active application keeps the App Router, project configuration, TypeScript and dependencies; the old source remains in Git history.
- Run `npm ci` then `npm run dev` for development or `npm run build && npm start` for a production preview.
- QA: production build and typecheck succeeded; browser-based tests at 1440×900, 1280×720, 768×1024, 390×844 and 320×568 detected no horizontal overflow, browser errors, failed local assets or broken internal anchors. Mobile menu, work navigation and all three design-study controls passed. Reduced-motion mode checked on laptop, tablet and small phone. Retired old components to fix pre-existing full-project lint failures; the updated full ESLint run passed. Final mobile hero spacing refined after visual inspection.

## Cinematic reference-led revision
User requested the reference's typography, palette, visual sequence and character-driven cinematic opening. The reference uses Poppins, Cormorant Garamond and DM Mono, with crimson accent oklch(59.71% .23 23.86). Its hero title is embedded in artwork rather than live text; this version uses Anton stretched in an original SVG wordmark. Original generated character and workspace illustration are based on Debangan's supplied photo. No original reference images, fonts copied from its CDN, code, testimonials or work are republished. The new local experience includes floating navigation with theme toggle, full-screen animated showreel, pinned scroll-to-play illustration, gallery and authentic project links, design playground, visual journal and contact.

Revision QA: production Next.js build, TypeScript and ESLint succeeded. A separate headless Chrome test passed at 1440x900, 390x844 and 320x568: both loaded fonts, the illustrated assets, menu, project reel controls, light/dark toggle, design study controls, all internal anchors, and zero horizontal overflow, page errors or failed local responses.

## Third revision
- Preserved the approved hero and removed the competing scroll tweens that had overwritten its entrance opacity. Reverse scrolling restores the original framing.
- Imported the four graphic-design works from Debangan's supplied Framer portfolio. Images are local web-optimized copies with full-image links; the original portfolio is linked.
- Rebuilt the showreel around real design and development work, integrated the illustrated studio scene into the biography, and added responsive poster and product galleries, toolkit and illustrated contact section.
- Original GitHub main and production deployment remain unchanged.

## Fourth revision — scroll cinematography
- Preserved the approved static hero at scroll zero and rebuilt its movement as an explicit reversible, pinned camera timeline: layered title and character zoom, fading credits, and the showreel chapter transition.
- Added scroll-linked reel entrance, pinned desktop studio zoom/reveal, reversible gallery/project masks and parallax, practice cards, and a closing scene.
- Separate unpinned hero/about anchors avoid GSAP position conflicts. Reduced-motion preference gets the full static layout and navigation.
- Browser tests verified forward and reverse animation, exact restored transforms and opacity, fragment navigation, desktop/mobile/reduced-motion layouts, and no page errors or horizontal overflow.

## Fifth revision — creative collision
- Added an original, silent, scroll-scrubbed Canvas collision scene directly after the hero, inspired by the supplied screen recording.
- Two labeled crimson/rose orbs approach in a procedural field, collide with expanding shockwaves and sparks, and merge into one luminous orb; all positions follow scroll progress and reverse precisely.
- A lightweight static fallback respects reduced motion; the original approved hero and existing navigation are preserved.
- The first selected-work slide now uses a kinetic three-poster montage, animated from the user's real graphic designs.

## Sixth revision — developer-first portfolio and fan-card gallery
- Removed the showreel label, carousel and its animation code: no reels were supplied.
- Reorganized the page with technical skills before engineering projects, restoring the 27 technical items in the original source portfolio (video editing remains in the professional bio), grouped by languages, frontend, backend/API, data, tools and browser/product.
- Added real per-project technology chips from the verified project config. The biography follows the original developer-first portfolio and is concise.
- Integrated the user-supplied Card Hand Gallery by @ruixen.ui in components/ui/card-hand-gallery.tsx, using the existing Framer Motion package and local design artwork rather than stock imagery. Added scroll-linked selection while retaining desktop drag/hover, click, keyboard controls, full artwork links, and responsive reduced-motion behavior.
- Kept the approved animated hero, particle clash, studio scene, gallery theme and contact. Verified desktop/laptop/mobile/320px/reduced-motion, forward and reverse scrolling, actual desktop drag, direct fragment navigation and no horizontal overflow or page errors.

## Version 7 — responsive hero interaction and career details
- The background SVG wordmark alone uses an animated low-frequency displacement filter. Hero scroll choreography, particle clash and card hand gallery are preserved.
- The original photograph (`public/editorial/portrait.webp`) is rendered behind a cursor-positioned radial mask. Its silhouette is clipped and aligned to the existing illustration; no generated substitute photograph is used. Tap and an explicit toggle support touch/keyboard users. Reduced-motion mode disables the background distortion.
- Added career/education section with the user's employment and study dates, plus the verified hackathon achievement from their original résumé. Technical skills confirmed in that résumé are integrated into the existing developer-first section.
- One-page résumé PDF at `public/Debangan-Roy-Resume.pdf`; its editable print-ready source is `docs/resume.html`. The public résumé uses the portfolio's published email and links, without a personal phone number.
- All changes remain in the local redesign branch; production is unchanged.

## Version 8 — cursor-local ripple, original illustrated portrait restored
- Removed the photograph overlay and portrait toggle at the owner's request; the hero illustration and original scroll animation are restored.
- Pointer movement emits expanding circular displacement waves only in the background wordmark. The wordmark is undistorted at rest; wave motion decays naturally, stops outside the hero, and is disabled for reduced motion. No character distortion or reveal.
- Preserves version 7's technical skills, experience, education, résumé, particle collision and card-hand gallery.

## Version 9 — smaller water-glass ripple and custom cursor
- Reduced wave radius, amplitude and lifetime; a smoother displacement texture adds a subtle specular crest to the crimson wordmark. The neutral texture restores the same typography at rest.
- Added 18px native SVG cursors with a compact crimson ring and a distinct link state. The hotspot is centered; drag controls and text selection retain standard cursors, and touch remains unaffected.
- Rest of the approved hero, scroll sequences, career and gallery remain unchanged.

## Version 10 — smooth ripple rendering
- Replaced the expensive per-frame SVG displacement-map PNG serialization and filtering with a cached texture of the exact original wordmark and hardware-accelerated WebGL glass-refraction shader.
- Added a local-damage-tile Canvas 2D fallback when accelerated WebGL is unavailable. Both paths stop rendering when the wave settles or hero leaves view, retain the original sharp SVG at rest, and honor touch and reduced-motion.
- Browser checks on the connected Windows machine: GPU median frame time 13.6 ms during sustained pointer movement (95th percentile 20.9 ms); forced Canvas 2D fallback also verified. Cursor, portrait, scroll and gallery unchanged.

## Version 11 — seamless responsive scrolling
- Native sticky scene travel instead of JavaScript pin spacers; direct touch scrolling and shorter scene progression on handheld devices. The complete desktop sequence remains reversible.
- Cached orb sprites and background texture, reduced canvas resolution/geometry, offscreen draw scheduling; no full-scene clip-path or animated layout work.
- Static optimized WebP portrait (1.57 MB to 264 KB), poster thumbnails, and direct local image loading eliminate runtime image resizing stalls in the local preview. Cached wordmark and grain avoid high-DPI SVG repaint work.
- Tablet portrait layout centers the figure, adjusts the studio and gallery, and improves touch controls. Tested 1536x744, 390x844, 820x1180, 1024x768, 320x568, including forward/reverse particle and gallery and return to the hero. Laptop particle p95 fell from 55.7 to 20.7 ms, and the initial project-section image pause was eliminated in the repeated profile.

## Version 12 — direct email and local-first chat
- Contact panel uses the visitor's own email app or Gmail compose URL with the exact destination, subject and message prefilled. The visitor must send from their own account. No form relay, third-party form sender, SMTP credential or automatic impersonation is used.
- Compact responsive Ask Debangan widget: immediate portfolio replies grounded in the public portfolio and résumé, simple arithmetic and common definitions, no server or AI API keys. Browser-native on-device AI only when supported and available (optional visitor-initiated setup; no automatic download). Explicit opt-in public encyclopedia lookup for general factual questions on unsupported browsers; no external AI service. Chat identifies itself as an automated guide, not a live person.
- Desktop, phone, tablet and small-phone checks validated draft addressing and purpose options without sending an email, and the chat answers/viewport layout.

## Version 13 — actual in-page contact sending (owner preference updated)
- Reinstated FormSubmit AJAX contact submission to roydebangan724@gmail.com, with required visitor reply email, name, purpose and message. No email client opens on normal successful submission; inline sending, accepted-delivery, error and activation states; provider's spam protections retained.
- The owner requested FormSubmit after trying direct draft composition. The activation email arrived in the owner's Gmail; the activation page timed out during the attempted confirmation, so final inbox activation/delivery must be verified after the owner confirms. No API keys or mail credentials are embedded.
- The local-first chat and responsive scroll improvements remain intact.

## Version 14 — local-only profile index
- Removed the floating generic chat badge, browser AI enablement and public knowledge lookup. Integrated a compact illustrated profile control into the existing nav.
- The local public professional knowledge index covers the developer's skills, projects, experience, education, club leadership, design portfolio, hobbies and contact. Text/phrase and typo matching are deterministic; no model, external lookup, API key or visitor-data transmission.
- Verified 17 representative desktop answers (including typo and unknown/private requests) and core questions on phone, tablet and small phone.

## Version 15 — editorial refinement and movable comic mascot
- The approved hero JSX, artwork, residue/ripple, layout and scroll choreography are unchanged. Restored original navigation after replacing the chat control with an original comic crimson cat and cream speech bubble, draggable to either side (position remembered locally; keyboard arrows also work).
- Replaced the repeated coded slash labels, decorative numerals and boxed tech chips with a continuous typography-led technical skill index. Development case study spread puts actual Kodeye screenshots beside its story; LifeLink and Elisaa use asymmetrical editorial compositions. Removed boilerplate captions, redundant badges and contact ticker; clarified career dates, design gallery and contact form typography.
- Profile guide remains a purely local public professional knowledge index, with a human editorial layout and no AI enable toggle or external services. The mascot becomes discreet while scrolling. Verified five responsive screen sizes and drag/persistence (including real touch gestures); hero markup compared byte-for-byte against the approved version.

## Version 16 — bespoke interactive technical stack
- The continuous plain list became an original exploded architecture illustration with selectable frontend, backend, database, language, workflow, and browser layers. Selecting a group illuminates the relevant illustrated component and describes a real use case with a project link. All 34 technical skills remain visible; touch users also get inline contextual details.
- Verified all six interactions on desktop, laptop, a phone, tablet and small phone with no horizontal overflow or JavaScript errors.
- The hero itself remains unchanged; the comic pet is movable via mouse, touch and arrow keys and remembers its position locally. No AI API or external profile-chat requests.


### Technical stack photograph sources
The interactive stack uses real component reference photos (illustrative analogies, not the owner's equipment) and authentic screenshots of Debangan's projects. Images are resized locally to WebP. No AI-generated hardware or simulated 3D frames.
- CPU: [Cpu 1.jpg](https://commons.wikimedia.org/wiki/File:Cpu_1.jpg), blickpixel/Pixabay, CC0.
- Motherboard: [Computer Motherboard Closeup.jpg](https://commons.wikimedia.org/wiki/File:Computer_Motherboard_Closeup.jpg), Lenharth Systems, CC0.
- SSD: [Samsung SSD 840 board](https://commons.wikimedia.org/wiki/File:Samsung_SSD_840_120GB_MZ-7TD120--6_BOARD_TOP.JPG), MatteX, CC0.
- Elisaa, Kodeye and LifeLink: existing actual project screenshots.


### Exploded photo-component assembly (v18)
The six components are visual metaphors, not claims of hardware engineering experience or a literal compatible PC assembly. The original cutout photos are redistributed as individually resized WebP assets under their stated licenses; attributions and source/license links are also included in the website image-credits control.
- Processor: Fritzchens Fritz / AGreuet, [Ryzen 5 2600](https://commons.wikimedia.org/wiki/File:AMD_Ryzen_5_2600_(39851733273)_remix_transparent.png), CC0.
- Display: Zzubnik / AGreuet, [Computer monitor](https://commons.wikimedia.org/wiki/File:Computer_monitor_remix_transparent.png), public domain. Actual Elisaa screenshot is composited in the screen in CSS.
- Board: Creative Tools / JotaCartas, [Arduino Uno](https://commons.wikimedia.org/wiki/File:Arduino-uno-perspective-transparent.png), CC BY 2.0.
- Disk: Evan-Amos / AGreuet, [disassembled hard drive](https://commons.wikimedia.org/wiki/File:Laptop-hard-drive-exposed_remix_transparent.png), CC BY-SA 3.0.
- Keyboard: Fletcher / AGreuet, [Magic Keyboard](https://commons.wikimedia.org/wiki/File:Apple_Magic_Keyboard_-_US_remix_transparent.png), CC BY 4.0.
- Mouse: Tiia Monto, [Roccat Kova](https://commons.wikimedia.org/wiki/File:Roccat_Kova.png), CC BY-SA 4.0.
