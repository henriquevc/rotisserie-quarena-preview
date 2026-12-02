---
name: "Rotisserie Quarena"
description: "Baltic pine cellar fields, dry linen apothecary label sheets, honey-amber double fillets, and crimson wax seals for Vila Zelina's 30-year rotisserie and Lithuanian pantry."
colors:
  crimson-wax: "#9e2424"
  crimson-deep: "#7f1b1b"
  pine-field: "#173127"
  pine-deep: "#10231b"
  amber-fillet: "#c9832b"
  amber-bright: "#f2be6b"
  amber-roasted: "#78480b"
  pastry-cocoa: "#592b20"
  linen-sheet: "#f6f1e6"
  linen-bright: "#f6f1e6"
  linen-warm: "#ede4d2"
  ink-charcoal: "#1c1915"
  ink-secondary: "#483d30"
  pine-muted: "#d4e2d9"
  linen-line: "rgba(28, 25, 21, 0.18)"
  pine-line: "rgba(246, 241, 230, 0.2)"
typography:
  display:
    fontFamily: "Brygada 1918, Georgia, serif"
    fontSize: "clamp(1.95rem, 3.25vw, 3.05rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Brygada 1918, Georgia, serif"
    fontSize: "clamp(1.85rem, 3vw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Brygada 1918, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  numeric-tabular:
    fontFamily: "Atkinson Hyperlegible, Segoe UI, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 700
    lineHeight: 1.2
    fontFeature: "\"tnum\" 1, \"lnum\" 1"
rounded:
  xs: "3px"
  sm: "4px"
  md: "5px"
  lg: "6px"
  pill: "999px"
spacing:
  2xs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
  section: "3.75rem"
components:
  button-primary:
    backgroundColor: "{colors.crimson-wax}"
    textColor: "{colors.linen-sheet}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.35rem"
  button-primary-hover:
    backgroundColor: "{colors.crimson-deep}"
    textColor: "{colors.linen-sheet}"
  button-secondary:
    backgroundColor: "{colors.linen-warm}"
    textColor: "{colors.pine-field}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.15rem"
  button-dish:
    backgroundColor: "{colors.linen-sheet}"
    textColor: "{colors.pine-field}"
    rounded: "{rounded.md}"
    padding: "0.4rem 0.68rem"
  button-dish-hover:
    backgroundColor: "{colors.pine-field}"
    textColor: "{colors.linen-sheet}"
  chip-category:
    backgroundColor: "{colors.linen-sheet}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.sm}"
    padding: "0.42rem 0.75rem"
  chip-category-active:
    backgroundColor: "{colors.pine-field}"
    textColor: "{colors.linen-sheet}"
  seal-festas:
    backgroundColor: "{colors.crimson-wax}"
    textColor: "{colors.linen-sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.22rem 0.62rem"
  seal-lituana:
    backgroundColor: "{colors.pine-field}"
    textColor: "{colors.linen-sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.22rem 0.62rem"
  card-label-frame:
    backgroundColor: "{colors.linen-bright}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  card-cellar-plate:
    backgroundColor: "{colors.pine-deep}"
    textColor: "{colors.linen-sheet}"
    rounded: "{rounded.lg}"
    padding: "1.5rem"
  input-field:
    backgroundColor: "{colors.linen-bright}"
    textColor: "{colors.ink-charcoal}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 0.7rem"
  row-dish:
    backgroundColor: "{colors.linen-bright}"
    textColor: "{colors.ink-charcoal}"
    padding: "0.82rem 1.25rem"
  row-dish-selected:
    backgroundColor: "{colors.pine-field}"
    textColor: "{colors.linen-sheet}"
---

# Design System: Rotisserie Quarena

## Overview

**Creative North Star: "Despensa & Rótulo da Vila Zelina"**

Rotisserie Quarena's visual system translates thirty-plus years of neighborhood counter craft—fresh Sunday pastas, Saturday *feijoada*, Di Cunto pastries, and handmade Lithuanian specialties (*Virtiniai*, *Kugelis*, *Krupnikas*, pickled preserves)—into the tactile authority of printed pantry ledgers and bottled honey-liqueur labels. Instead of defaulting to a generic dark bistro theme or an antiseptic white SaaS food-delivery grid, surfaces alternate whole fields of deep Baltic pine with warm dry-linen paper stock, framed by double honey-amber fillets and punctuated by crimson sealing wax.

Information density is purposefully high, honest, and intergenerational: prices per kilo (`Kg`), unit (`Un`), hundred (`Ct`), or holiday feast package sit in crisp tabular columns beside plainspoken ingredient lists and non-modal configuration panels. Every interaction reinforces physical counter certainty—when a customer adds a dish or *Ceia Pronta* to their WhatsApp Order List (*Lista de Encomenda*), the entire row or sheet flips its surface polarity rather than whispering with a faint checkmark.

**Key Characteristics:**
- Full-bleed surface alternation between Baltic Pine (`#173127` / `#10231b`) cellar stages and Dry / Warm Linen (`#f6f1e6` / `#ede4d2`) paper ledgers.
- Apothecary double-fillet framing (`.label-frame`) combining a `2px` Honey-Amber Fillet outer border with inset dry-linen paper and charcoal rules.
- Engraved Central/Eastern European serif headings in roman and italic (`Brygada 1918`) paired with high-clarity functional copy and tabular numerals (`Atkinson Hyperlegible`).
- Five-family chromatic culinary seals (`festas`, `lituana`, `sabado`, `dicunto`, `balcao`) rendered as enclosed 4-sided stamps.
- Full-block state polarity inversion (`data-selected="true"`) across quick-order boards, holiday feast sheets, and 2-column menu ledgers.
- Restrained motion anchored by a single exponential slide-over entrance (`280ms cubic-bezier(0.16, 1, 0.3, 1)`) for the Order Drawer.

## Colors

The palette pairs deep Baltic forest greens and dry unbleached linen stocks with honey-liqueur ambers, roasted pastry browns, and decisive crimson sealing wax, tinting every secondary text and hairline rule from its host surface.

### Primary
- **Crimson Wax** (`#9e2424`): Primary transactional seal used on the header basket trigger, hero primary CTA, italic focal thesis emphasis (`h1 em`), holiday feast submit buttons, inline configuration confirmations, WhatsApp checkout actions, `festas` culinary seals, and holiday deadline stamps; also tints text selection (`::selection`), input carets, and custom scrollbars.
- **Deep Sealing Wax** (`#7f1b1b`): Pressed/hover state exclusively for Crimson Wax primary buttons and primary WhatsApp channel rows.

### Secondary
- **Baltic Pine Field** (`#173127`): Primary structural dark ground for the hero stage, mobile live-status strip, Lithuanian heritage section, contact/delivery plates, active category filter tabs, `lituana` culinary seals, display headings on linen, and the inverted `data-selected="true"` state of linen dish rows and feast sheets.
- **Deep Cellar Pine** (`#10231b`): Recessed architectural dark pine used on the sticky site header, cellar quick-order board, Lithuanian cellar shelf, sticky bottom order bar, slide-over close button, and site footer.

### Tertiary
- **Honey-Amber Fillet** (`#c9832b`): Structural metallic-honey accent for `.label-frame` outer borders (`2px`), sticky menu toolbar borders (`1.5px`), section boundary rules, universal `:focus-visible` rings (`2.5px`), *Juosta* woven band stripes, and selected-item action buttons.
- **Illuminated Honey Amber** (`#f2be6b`): High-contrast warm highlight reserved for prices, section subheadings, active selection pills (`Na lista`), and status indicators sitting atop dark Baltic Pine surfaces.
- **Roasted Amber** (`#78480b`): Rich toasted amber dedicated to the `sabado` (*Sábado & Encomenda*) culinary line seal.
- **Pastry Cocoa** (`#592b20`): Warm confectioner's cocoa dedicated to the `dicunto` (*Produtos Di Cunto*) culinary line seal.

### Neutral
- **Dry Linen Sheet** (`#f6f1e6`): Primary unbleached page canvas (`body`), menu section background, resting button fill on linen, and high-legibility light ink over Baltic Pine and Crimson Wax surfaces.
- **Bright Label Linen** (`#f6f1e6`): Semantic surface alias (`--linen-bright`) matched to Dry Linen Sheet for `.label-frame` plates, sticky search toolbars, category ledgers, resting `.dish-row` cells, and form inputs/selects—keeping paper stock unified without drifting toward stark white.
- **Warm Parchment Linen** (`#ede4d2`): Alternating warm parchment band (`HolidayFeastsSection`, `LocationAndChannels`), category ledger headers, inline dish configuration panels, secondary hero CTA fill, and `balcao` culinary seals.
- **Warm Charcoal Ink** (`#1c1915`): Primary body copy, dish titles, form text, and dark ink over Bright Amber pills and buttons.
- **Tinted Umber Ink** (`#483d30`): Secondary descriptions, unit labels, serving hints, and form field labels on linen surfaces (deepened from earlier provisional `#3E362B` for stronger legibility).
- **Sage Mist** (`#d4e2d9`): Secondary body copy, schedule notes, and dish metadata on Baltic Pine and Deep Cellar Pine surfaces (refined from provisional `#D7E3DC`).
- **Linen Hairline** (`rgba(28, 25, 21, 0.18)`): Subtle structural divider for ledger headers, heritage fact strips, and drawer item lists on linen.
- **Pine Hairline** (`rgba(246, 241, 230, 0.2)`): Subtle structural divider inside dark pine shelves, headers, and quick-order boards.

### Named Rules
**The Wax-Seal Accent Rule.** Crimson Wax (`#9e2424`) is reserved for primary order triggers, `h1 em` italic focal emphasis, holiday deadline stamps, and the `festas` seasonal seal; large structural backgrounds always belong to Baltic Pine (`#173127` / `#10231b`) or Dry/Warm Linen (`#f6f1e6` / `#ede4d2`).

**The Tinted-Surface Ink Rule.** Secondary text never uses neutral gray or reduced opacity over black: pair Tinted Umber Ink (`#483d30`) with linen grounds and Sage Mist (`#d4e2d9`) with pine grounds so hierarchy steps stay chromatically bound to their surface.

**The Five-Line Culinary Seal Rule.** Culinary families are identified by enclosed 4-sided `.line-seal` stamps—`festas` (`#9e2424`), `lituana` (`#173127`), `sabado` (`#78480b`), `dicunto` (`#592b20`), and `balcao` (`#ede4d2` with charcoal ink)—never by single-sided vertical or top accent stripes.

## Typography

**Display Font:** `Brygada 1918` (with `Georgia, serif` fallback), self-hosted variable WOFF2 in both `normal` and `italic` (`400–700`, `latin` + `latin-ext` subsets for Lithuanian diacritics and Eastern European orthography).
**Body Font:** `Atkinson Hyperlegible` (with `"Segoe UI", sans-serif` fallback), self-hosted WOFF2 (`400` and `700`, `latin` + `latin-ext`).

**Character:** `Brygada 1918` brings crisp book-engraved Eastern European authority—including true calligraphic italic emphasis (`h1 em` in Crimson Wax)—to titles, category ledgers, and heritage callouts, while `Atkinson Hyperlegible` ensures unmistakable letterform and digit differentiation for customers of every age browsing the full menu on mobile phones.

### Hierarchy
- **Display** (`700`, `clamp(1.95rem, 3.25vw, 3.05rem)`, line-height `1.08`, tracking `-0.02em`): Hero thesis statement (`h1`) in Baltic Pine (`#173127`) constrained to `19ch` with `text-wrap: balance`, using true `Brygada 1918` italic in Crimson Wax (`#9e2424`) on `<em>` focal phrases.
- **Headline** (`700`, `clamp(1.85rem, 3vw, 2.6rem)`, line-height `1.12`, tracking `-0.02em`): Primary section headings (`h2`) across Holiday Feasts, Lithuanian Heritage, Full Menu, and Location & Channels.
- **Title** (`700`, `1.3rem–1.5rem`, line-height `1.12`, tracking `-0.02em`): Category ledger titles (`1.5rem`), Holiday Feast sheet titles (`1.5rem`), Order Drawer header (`1.4rem`), and dark cellar shelf/contact headings (`1.3rem–1.38rem`).
- **Body** (`400`, `1rem` / `16px` base, line-height `1.55`, max-width `68ch`): Lead copy (`1rem–1.12rem`), dish descriptions (`0.88rem`, `0.8rem` on compact mobile), and store guidance.
- **Label** (`700`, `0.78rem`, line-height `1.2`, tracking `0.04em`, `uppercase`): Enclosed `.line-seal` culinary stamps and compact `0.72rem` uppercase novelty pills (`Novidade`).
- **Numeric Tabular** (`700`, `0.82rem–1.45rem`, `font-variant-numeric: tabular-nums lining-nums`): BRL prices (`1.05rem` in ledgers, `1.38rem` on feast cards, `1.45rem` on drawer totals), weight steps (`500 g`, `1,0 Kg`), item counts, deadlines (`23/12`, `30/12`), and operating hours.

### Named Rules
**The Engraved-Meets-Hyperlegible Rule.** Use `Brygada 1918` (roman and true italic) strictly for `h1`–`h4` headings, heritage fact terms (`dt`), and large drawer/deadline totals (`≥ 1.02rem`); set all dish names, descriptions, form controls, buttons, and small badges in `Atkinson Hyperlegible`.

**The Tabular Scale Rule.** Every price, weight increment, item counter, date stamp, and schedule row must carry `tabular-nums lining-nums` (`.tabular`) so figures align vertically in ledgers and inline steppers never shift width on click.

## Layout

The layout is a centered, ledger-driven single-page architecture constrained by `.container` (`width: min(1240px, calc(100% - 2.5rem))`, tightening to `calc(100% - 1.5rem)` at `≤ 640px`). Rather than floating isolated cards in empty whitespace, sections alternate full-width horizontal bands (`--pine-field`, `--linen-warm`, `--linen-sheet`) with `3.5rem–3.75rem` vertical padding (`2.5rem–3rem` below `780px`).

- **Asymmetric First Viewport (`HeroShowcase`):** Two-plate CSS grid (`minmax(0, 1.32fr) minmax(0, 1fr)`, ~57% / 43% split, `1.5rem` gap) pairing the primary `.label-frame` thesis sheet on the left with the interactive Deep Cellar Pine quick-order board on the right; stacks to a single column at `≤ 1024px`.
- **Three-Up Holiday Feast Sheets (`HolidayFeastsSection`):** Equal 3-column grid (`repeat(3, minmax(0, 1fr))`, `1.35rem` gap) of configurable `.label-frame` sheets, collapsing to 1 column at `≤ 1024px`.
- **Sticky Story + Cellar Shelf (`LithuanianHeritageSection`):** Opened by a full-bleed `14px` geometric Baltic *Juosta* woven border (`repeating-linear-gradient` in Honey-Amber Fillet and Crimson Wax over Deep Cellar Pine), followed by a `0.92fr / 1.08fr` split (`2.25rem` gap) where the narrative column stays sticky (`top: 5.75rem`) beside the 12-item cellar list until `≤ 960px`.
- **Two-Column Hairline Menu Ledgers (`InteractiveMenu`):** Preceded by a sticky search-and-category toolbar (`top: 4.5rem`, `z-index: 25`), each category ledger renders a `repeat(2, minmax(0, 1fr))` grid with a `1px` hairline gap (`rgba(28, 25, 21, 0.14)`) so cells read like ruled counter sheets. Both open inline dish configuration panels (`.dish-row:has(.inline-config-panel:not([hidden]))`) and trailing odd items (`.dish-row:last-child:nth-child(odd)`) span the full ledger width (`grid-column: 1 / -1`) so ledgers never leave an empty orphan cell; ledgers stack to 1 column at `≤ 960px`.
- **Sticky Chrome Stack:** Sticky header (`min-height: 4.5rem`, `z-index: 40`, plus `.mobile-status-strip` below `1040px`), sticky menu toolbar (`top: 4.5rem`, `z-index: 25`), fixed bottom Order Summary Bar (`z-index: 35`, shown when count `> 0`), drawer backdrop (`z-index: 50`), and right-aligned slide-over Order Drawer (`width: min(500px, 100vw)`, `z-index: 55`).

## Elevation & Depth

Depth is achieved primarily through **tonal surface contrast and framed paper borders** rather than diffuse drop-shadow stacks. Individual dish rows, contact channels, and category tabs sit completely flat inside ruled frames, while pine-tinted ambient shadows lift only major composite plates and persistent overlays.

### Shadow Vocabulary
- **Plate Shadow** (`box-shadow: 0 14px 34px -12px rgba(9, 21, 16, 0.34)`): Applied via `--shadow-plate` to `.label-frame` sheets, the hero `.cellar-quick-board`, and the Lithuanian `.cellar-shelf` to detach paper stock and dark wooden shelves from the host field.
- **Sticky Bar Shadow** (`box-shadow: 0 -12px 36px -8px rgba(9, 21, 16, 0.36)`): Applied via `--shadow-drawer` to the fixed bottom Order Summary Bar so it separates cleanly over scrolling menu rows.
- **Double-Fillet Label Inset** (`box-shadow: inset 0 0 0 5px #f6f1e6, inset 0 0 0 6px rgba(28, 25, 21, 0.22), var(--shadow-plate)`): Compound inset ring inside `.label-frame` (inverting to `#173127` and `rgba(246, 241, 230, 0.28)` when a feast card is selected).

### Named Rules
**The Framed-Stock Over Floating-Card Rule.** Separate content groups with `1px–2px` borders, hairline grid gaps (`1px`), and tonal linen/pine shifts first; reserve `--shadow-plate` for top-level framed plates and shelves, never individual menu items.

**The Full-Block Selection Inversion Rule.** Whenever an item enters the Order List (`data-selected="true"`), invert the entire row or card surface and text polarity—Dry/Bright Linen (`#f6f1e6`) flips to Baltic Pine (`#173127`) with Illuminated Amber (`#f2be6b`) prices, and Deep Pine quick-board rows flip to Dry Linen (`#f6f1e6`) with Crimson Wax (`#9e2424`) prices.

## Shapes

Corners are crisp and architectural—resembling trimmed paper labels, stamped tickets, and wooden counter trays rather than soft consumer pills:
- **Plates, Ledgers & Toolbars (`6px`):** `.label-frame`, `.cellar-quick-board`, `.cellar-shelf`, `.menu-toolbar`, `.category-ledger`, `.deadline-stamp`, `.order-drawer` (`2px solid #c9832b`), and `.drawer-totals-box`.
- **Buttons, Rows & Search Boxes (`5px`):** Primary/secondary CTAs, `.basket-trigger`, `.dish-btn`, `.inline-stepper`, `.inline-config-panel`, `.search-box`, `.quick-row`, and `.channel-row`.
- **Stamps, Tabs & Inputs (`4px`):** `.line-seal` culinary stamps, `.cat-tab` filter buttons, `.quick-btn`, `.dish-serves-tag`, and all `<select>`, `<input>`, and `<textarea>` fields (`3px` on compact `.drawer-step-btn` buttons).
- **Counters & Status Pills (`999px` / `50%`):** Reserved strictly for live open/closed status pills, numeric item counters (`.basket-count`, `.sticky-badge`), `Novidade` badges, `Na lista` active pills, and circular medallions (`.bottle-seal`).
- **Woven Band Geometry:** The Lithuanian heritage section opens with an authored `14px` geometric *Juosta* band built from repeating `12px` Honey-Amber and Crimson Wax segments separated by `8px` Deep Pine intervals.

## Components

Every component feels like a tangible counter instrument: crisp-bordered, high-contrast, immediately legible, and decisive on state change.

### Buttons
- **Shape:** Trimmed rectangular corners (`5px` radius on primary/dish actions; `4px` on compact inline/quick buttons).
- **Primary (Crimson Wax):** Crimson Wax (`#9e2424`) fill, Dry Linen (`#f6f1e6`) `700` bold text, `1px` matching or subtle linen-alpha border, `0.85rem 1.35rem` padding on hero CTAs (`0.52rem 0.9rem` on header basket trigger; `0.9rem 1rem` full-width in Order Drawer).
- **Hover / Focus:** Shifts to Deep Sealing Wax (`#7f1b1b`) over `160ms–180ms ease`; keyboard focus renders a `2.5px solid #c9832b` Honey-Amber ring with `3px` offset.
- **Secondary & Dish Controls:** Secondary hero/route buttons pair Warm or Dry Linen (`#ede4d2` / `#f6f1e6`) with Baltic Pine (`#173127`) text and a `1px solid rgba(23, 49, 39, 0.28–0.3)` border. Menu `.dish-btn` controls (`0.4rem 0.68rem`) invert cleanly on `:hover` to Baltic Pine fill (`#173127`) with Dry Linen text, and switch to Honey-Amber Fillet (`#c9832b`) with Warm Charcoal (`#1c1915`) ink when their parent row is selected.

### Chips
- **Category Filter Tabs (`.cat-tab`):** `4px` radius, `0.42rem 0.75rem` padding, Dry Linen (`#f6f1e6`) resting fill with `1px solid rgba(28, 25, 21, 0.22)` border, `700` bold label, and tabular item count in `<small>`. Hover warms to `#ede4d2`; active state (`.is-active` / `aria-selected="true"`) inverts to Baltic Pine (`#173127`) with Dry Linen text and Illuminated Amber (`#f2be6b`) count.
- **Culinary Line Seals (`.line-seal`):** Non-interactive 4-sided taxonomic stamps (`4px` radius, `0.22rem 0.62rem` padding, `0.78rem` uppercase `700` bold, `0.04em` tracking) color-coded by `data-line` (`festas`, `lituana`, `sabado`, `dicunto`, `balcao`).

### Cards / Containers
- **Apothecary Label Sheet (`.label-frame`):** `6px` radius, Bright Label Linen (`#f6f1e6`) fill, `2px solid #c9832b` outer border, compound inset `5px` paper + `1px` charcoal ring, `--shadow-plate` elevation, and `1.5rem–2.5rem` padding. On Holiday Feast cards, `data-selected="true"` flips the entire sheet to Baltic Pine (`#173127`).
- **Cellar Plate (`.cellar-quick-board` / `.cellar-shelf` / `.contact-plate`):** `6px` radius, Deep Cellar Pine (`#10231b`) or Baltic Pine (`#173127`) fill, `1.5px solid rgba(201, 131, 43, 0.45–0.55)` amber border, and `1.35rem–1.5rem` internal padding.

### Inputs / Fields
- **Style:** `4px` radius (`5px` on toolbar `.search-box`), Bright/Dry Linen (`#f6f1e6`) background, `1px solid rgba(28, 25, 21, 0.28–0.3)` stroke, `0.55rem 0.7rem` padding, `Atkinson Hyperlegible` `400` (`0.9rem–0.98rem`) in Warm Charcoal (`#1c1915`), stacked under `0.8rem–0.82rem` `700` bold Tinted Umber labels.
- **Focus:** Toolbar `.search-box:focus-within` shifts border to Baltic Pine (`#173127`) with a `0 0 0 2px rgba(23, 49, 39, 0.15)` halo; standalone inputs, selects, and textareas receive the global `2.5px solid #c9832b` `:focus-visible` outline (`3px` offset).

### Navigation
- **Sticky Site Header (`.site-header`):** Deep Cellar Pine (`#10231b`) bar (`min-height: 4.5rem`) with a `1px solid rgba(201, 131, 43, 0.38)` amber bottom border. Houses the horizontal SVG lockup (`3.1rem` tall on desktop; compact `44px` symbol + `Brygada 1918` title below `820px`), `0.95rem` `700` bold section links in Sage Mist (`#d4e2d9`) that brighten to Dry Linen with a `2px solid #c9832b` bottom underline on `:hover`, and the Crimson Wax basket trigger with a pill-shaped tabular item counter.
- **Responsive Live Store Status (`.live-status-desktop` & `.mobile-status-strip`):** Above `1040px`, the São Paulo timezone-aware open/closed indicator renders inline as a Baltic Pine pill (`.live-status-desktop`). At `≤ 1040px`, the inline pill yields to a full-width Baltic Pine `.mobile-status-strip` (`border-top: 1px solid rgba(246, 241, 230, 0.14)`, `0.78rem` Sage Mist copy) beneath `.header-inner` so mobile visitors always see live operating hours without crowding the header controls.

### Menu Ledger Row & Inline Order Builder (Signature Component)
- **Structure:** Ruled 2-column `.ledger-table` cells (`.dish-row`, `0.82rem 1.25rem` padding, compacting to `0.52rem 0.8rem` below `780px`) pairing left-aligned dish title, novelty/serving tags, description, and variant price hints with right-aligned tabular unit price (`R$ XX,00 /Kg`) and action controls. Any trailing odd row (`.dish-row:last-child:nth-child(odd)`) automatically spans `grid-column: 1 / -1` so 2-column ledgers never end with an empty cell.
- **Direct vs. Configurable Behavior:** Unconfigured items swap their `1 Kg` / `Incluir` button for an inline `.inline-stepper` (`500 g` steps for `kg` items, `1 un` steps otherwise) and reveal an Illuminated Amber `Na lista` pill while inverting the entire `.dish-row` to Baltic Pine (`#173127`). Items with variants (*Cru* / *Frito*) or fillings (*Virtiniai*, *Massas*, *Ceias*) expand a non-modal Warm Linen `.inline-config-panel` (`1px solid #c9832b`) across the full ledger width (`grid-column: 1 / -1`) before feeding the persistent `localStorage`-backed Order Drawer for formatted WhatsApp dispatch.

## Do's and Don'ts

### Do:
- **Do** alternate full-bleed section grounds between Baltic Pine (`#173127` / `#10231b`) and Dry/Warm Linen (`#f6f1e6` / `#ede4d2`), separating pine stages with a `2px solid #c9832b` Honey-Amber Fillet border.
- **Do** frame flagship dry-linen sheets with the double-fillet `.label-frame` treatment (`2px solid #c9832b` outer border plus `5px` `#f6f1e6` linen and `1px` charcoal inset rings) to evoke bottled *Krupnikas* and counter label stock.
- **Do** apply `tabular-nums lining-nums` to all BRL prices, `500 g` / `Kg` weight steps, item counters, holiday deadlines, and operating hours.
- **Do** invert the entire row or sheet surface (`data-selected="true"`) whenever a dish or feast package is active in the Order List, pairing surface inversion with explicit text state updates (`Na lista: ...`).
- **Do** maintain a `2.5px solid #c9832b` Honey-Amber focus-visible outline (`3px` offset) across all interactive controls on both linen and pine backgrounds.

### Don't:
- **Don't** use pure white (`#ffffff`), neutral cool grays, or generic SaaS black-on-white surfaces; the brightest stock in this world is Dry / Bright Label Linen (`#f6f1e6`) and the darkest ink is Warm Charcoal (`#1c1915`).
- **Don't** indicate culinary categories or active states with 1-sided left or top accent bars; use enclosed 4-sided `.line-seal` stamps (`4px` radius) or full-surface polarity inversion.
- **Don't** use `Brygada 1918` for dense dish descriptions, form selects, or small uppercase badges—keep all sub-`1rem` functional copy in `Atkinson Hyperlegible`.
- **Don't** introduce decorative continuous animations or scroll-jacking; motion is restricted to crisp state transitions (`150ms–220ms`) and the single `280ms cubic-bezier(0.16, 1, 0.3, 1)` Order Drawer entrance, collapsing to `0.01ms` under `prefers-reduced-motion: reduce`.
