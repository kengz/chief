# Deck design system

The standard a progress deck is built to: professional, technical, and worth a reader's time.

## Tooling

1. HTML and CSS rendered to PDF with weasyprint; pymupdf turns pages into PNG for self-review.
2. `render_deck.py` is copied into the project as `scripts/render_deck.py`. It treats its parent's parent as the repo root, so it renders `decks/<name>.html` to `renders/<name>.pdf` (add `--png N|all` for previews) only from there.
3. `deck.css` is copied in beside the decks as `decks/deck.css`; it holds the design system as CSS.
4. Figures are hand-written SVG. Layout uses flexbox, because weasyprint's grid support is incomplete.
5. Fonts are IBM Plex Sans and Mono. Install the system libraries and fonts first (for example `libpango-1.0-0 libpangocairo-1.0-0 fontconfig fonts-ibm-plex` on Debian), then `pip install weasyprint pymupdf`.

## Visual system (exact tokens in `deck.css`)

1. **Type** — IBM Plex Sans (display/body), IBM Plex Mono (every number, label, eyebrow, code —
   tabular). Scale (pt on a 1280×720 artboard): hero-datum 72 · big-stat 46 · **H1 34/600** ·
   H2 24 · body 18 · caption 14 · data-label 13 mono · axis 11 mono · **eyebrow 11 mono UPPER
   +1.2pt** · footer 9 mono. Two dominant sizes per slide; weight (600) for emphasis, never italic.
2. **Grid** — 12 cols, margins 56/64/48/64pt, gutter 24, 8pt vertical rhythm. **Everything flush-
   left**, asymmetric (text-left / figure-right is the default). ≥⅓ of every slide is whitespace.
3. **Color** — ink `#17191E` + two grays (`#565B64`, `#8A9099`) + hairline `#E2E4E8` + panel
   `#F4F5F7`, **ONE accent = FT teal `#0D7680`** (`#0A5A62` on white), one 2nd data hue
   `#C2410C`. No red/amber/green stoplight — ink + one accent + position carry sequence.
4. **Anatomy** — eyebrow orients · **headline STATES THE FINDING** (a claim, not a topic) ·
   figure evidences · invariant hairline footer (source-note left, `deck · NN` right).
5. **Charts** — inline SVG, **no border/legend/gridlines**, direct value labels (mono tabular),
   bars from zero, **one highlighted series** in accent + the rest gray. FT/Nature, not matplotlib.
6. **Diagrams** — hairline+ink: **unfilled outlined nodes** (1pt), **one accent node**, orthogonal
   edges, consistent arrowheads, 8pt alignment. Grouping by hairline container + mono tab, not fill.
7. **Lists** — bullets-in-boxes are banned. Use a hairline-ruled key/value (`.ruled`) or a sparse
   numbered sequence (max 3), or convert to a diagram.

## Figures read from artifacts

Every number on a slide is read from its verdict artifact at render time through `{{key}}` tokens; an unknown token fails the render rather than shipping a stale value.

## Do not overclaim

1. Show design and result apart on every deck; unrun design is never presented as a result.
2. An inconclusive result is shown with its intervals and the bar it missed.
3. A metric is named for what it measures, not for what it hopes to show.

## Anti-overclaim

1. Keep the line between unrun design and proven result visible on every deck.
2. Show an uncertain result with its interval and its bar; never headline a saturated metric.
3. Label two metrics that share a value unambiguously.
4. State what a measurement shows. Do not imply that it proves an untested outcome.
