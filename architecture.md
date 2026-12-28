# Architecture and design — Veracity

## Design direction
Three possible directions were considered: **Editorial verification desk** (0.034), **Civic intelligence console** (0.052), and **Modern fact-check notebook** (0.081). The chosen direction is the Editorial verification desk: an inviting, print-inspired workspace that gives context and caution equal weight. The probabilities are deliberately small tail samples; they are not product metrics.

**Design movement:** contemporary independent-newsroom editorial design, balancing typographic authority with a practical evidence desk.

**Core principles:** evidence before verdict; calm, legible hierarchy; useful next steps; privacy-aware review.

**Color philosophy:** warm paper and ink establish an editorial canvas; deep evergreen signals the product's distinctive, grounded identity; muted amber marks a prompt to investigate, never an accusation. Red is reserved for actual errors, not labels about a story's truth.

**Layout paradigm:** a compact persistent left rail anchors a broad, single-column reading workspace. The input remains the first focal point; submitted analysis follows in a generous report column instead of a dense dashboard grid.

**Signature elements:** an open-book/verification mark; a fine ruled line and small uppercase section labels inspired by newsroom annotations; a rounded amber "review" pill paired with explicit uncertainty language.

**Interaction philosophy:** submitting is deliberate, sample content is clearly marked, and the resulting report names its analytical mode. History and export controls remain simple, reversible, and local to the browser.

**Animation:** brief fades and 150–200 ms shifts for result entry and button feedback; respect `prefers-reduced-motion`; no pulsing warning states or animated truth meters.

**Typography system:** editorial serif for display headings paired with a neutral sans-serif for controls and body copy; tabular numerals for dates/metadata. Load font stacks locally/system-first to keep the app resilient.

**Brand essence:** A careful reading desk for anyone who wants to verify a headline before sharing; thoughtful, clear, measured.

**Brand voice:** Headlines state the action; CTAs use plain verbs; caveats are direct rather than alarmist. Examples: “Look closer before you share.” “A signal is a starting point, not a verdict.”

**Wordmark & logo:** “veracity” in a restrained lowercase editorial wordmark; an original two-page document glyph with a small check-shaped fold.

**Signature brand color:** deep evergreen.

## Implementation
The project uses the initialized React/Vite client and Express/tRPC server. A public tRPC procedure accepts bounded text and an input type, calls the platform-managed OpenAI-compatible completion API from the server when configured, and validates the returned JSON before exposing it. If the AI service is missing or fails, a local, explainable text-cue review is returned and identified as such. Both paths offer claims and verification prompts, never factual verdicts. No network retrieval is performed: users paste the text to review.

Client-side localStorage stores only the visitor's recent results in their own browser. No analysis text is persisted to the server database and no login is required. Export/copy features work on the current report. The canonical routes include the home workspace and 404.
