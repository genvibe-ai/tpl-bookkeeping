# Quillo bookkeeping template: project memory

Landing page for a fictional bookkeeping product for small companies ("Quillo"). Bone paper, ink and ONE blue; very
large type; no photographs: everything visual is type, rules and shapes drawn in code. Built to be rebranded: almost
every change starts in `src/content.ts`. Stack: Vite 8, React 19, TypeScript, Tailwind CSS 4 (@tailwindcss/vite),
motion (`motion/react`), Fontsource fonts. No backend, no env vars, no icon library.
Commands: `yarn dev` · `yarn build` · `yarn preview` · `yarn typecheck`.

## File map
- `src/content.ts`: ALL copy, nav, prices, the ledger's rows, the words inside the plates, colours (`theme.colors`).
- `src/types.ts`: shapes of everything in content.ts (add a field here first, then use it).
- `src/App.tsx`: section order inside `<MotionConfig reducedMotion="user">`; the skip link.
- `src/main.tsx`: font imports + `applyTheme()` (writes theme colours to CSS variables, sets title/description).
- `src/index.css`: Tailwind tokens mapped to `--theme-*` vars, the derived colours (`--c-line`, `--c-ruled`,
  `--c-paper`), the page gutter (`--gutter`), and the component classes: `.stage`, `.hero-*`, `.closing-*`,
  `.start-button`, `.plate-frame`, `.strike`, `.ledger-table`, `.toggle-mark`, `.quiet-link`.
- `src/components/sections/*`: Header, Hero, HowItWorks, Ledger, Stop, Pricing, Faq, Closing, Footer.
- `src/components/ui/*`: Ribbon (the canvas), StartButton (the one button), Plate (crop marks + caption), RunningHead
  (the small line at the top of a section), Rise (rise once on scroll).
- `src/components/plates/*`: ReceiptPlate, MatchPlate, ClosePlate (SVG drawings) and `draw.ts` (receipt outline,
  barcode).
- `src/lib/*`: theme (applyTheme, hexToRgb), motion (EASE_OUT, IN_VIEW), money (ledger amounts), cx.
- `public/favicon.svg`: a small ribbon in the brand colours (hard-coded; recolour when rebranding).
- `index.html`: static title/description/OG tags; keep in sync with `site` in content.ts.

## Design tokens
- Colours (content.ts → `theme.colors`): canvas #f2efe8 (bone paper), fg #0d0f14 (ink), accent #1c39e0 (the one
  blue), accentFg #ffffff (text on the button), deep #09146e (deep blue for fine details), muted #3a3d45.
- Tailwind names: `bg-canvas text-fg bg-accent text-accent text-accent-fg text-deep text-muted border-line
  border-line-strong` and, for SVG, `fill-*`/`stroke-*` with the same names plus `fill-paper`. Opacity works
  (`fill-fg/40`).
- Fonts: display `font-display` = Bricolage Grotesque Variable (add `opsz-96` for the largest optical size, as the
  first screen does); body = Instrument Sans Variable. Monospace inside the plates is the system's.
- Shape: no cards, no shadows, no glows. Hairlines, crop marks, a 10 px radius on the one button only.
- Motion: slow and once. The ribbon twists and leans toward the pointer; plates draw themselves once in view; ledger
  rows are written in once; strikes draw once; things rise once. Nothing bounces, loops or spins.

## Sections (top → bottom, `id` = nav anchor)
Header (over the first screen, not fixed) → Hero `#top` → HowItWorks `#how` → Ledger `#ledger` → Stop `#stop` →
Pricing `#pricing` → Faq `#faq` → Closing (the ribbon again) → Footer.

## How the ribbon works (src/components/ui/Ribbon.tsx)
- 108 threads × 132 segments, drawn every frame on TWO canvases that fill the stage (the positioned parent). A thread
  segment turned toward you (z > 0.5) goes on the front canvas (z-index 3), the rest on the back one (z-index 0);
  whatever is passed as `children` (the headline, z-index 2) sits between, so threads pass behind and in front of the
  letters. Things that must sit above the threads (the button row) use z-index 4.
- Props: `run` (where it runs, as fractions of the stage, for a wide and a narrow stage), `width` (start + grow·s +
  flare·s² of the stage height), `clear` (refs of elements the threads dissolve away from, e.g. the button row),
  `narrowBelow` (760 px). The twist, wave and thread weights are the approved mockup's numbers; change only `run`
  and `width`.
- Colours come from `theme.colors.accent` (threads) and `theme.colors.deep` (every 18th thread).
- It draws only while its stage is on screen. With "reduce motion" it draws one still frame (and again on resize).
- Used exactly twice: Hero and Closing. Keep it that way; it is the brand's one big gesture.

## How to rebrand
1. Name, copy, nav, steps, ledger rows, chores, plans, questions, footer: edit `src/content.ts`. The ledger's totals
   are worked out from its rows; the plates read their words from `howItWorks.receipt`, `.bank` and `.close`.
2. Colours: edit `theme.colors` (keep `muted` at 4.5:1 or more on `canvas`; `accentFg` must read on `accent`). The
   ribbon, ticks, strikes, stamp and ruled lines follow.
3. Mirror title/description in `index.html`; recolour `public/favicon.svg`.
4. Headlines are set line by line (`hero.headline`, `closing.lines`): keep each line short, they never wrap.

## Rules
- Keep content in `content.ts`; never hard-code copy, prices, links or colours in components.
- "Start free" in blue (`StartButton`) is the only button style. Other links are plain text (`quiet-link`).
- No photographs; new visuals are drawn in code in ink and the one blue, like the plates.
- Keep `MotionConfig reducedMotion="user"`; new scroll reveals use `Rise` or `whileInView` with `viewport={IN_VIEW}`.
- No Next.js, no server code, no env vars. Run `yarn typecheck && yarn build` after edits.
