# Product requirements — Veracity

## Goal
Help people examine a news claim or article and decide what to verify next. The product is an aid to careful verification, not a source of truth and not a substitute for reporting or fact-checking.

## Core user experience
- A visitor can submit a short claim or pasted article text for review.
- The app identifies checkable claims, textual/contextual signals worth examining, and practical steps for independent verification.
- Analysis uses qualified language. It must not label a claim true or false solely from style or model output, invent corroborating sources, or imply that it checked live evidence when it did not.
- When the managed AI service is unavailable, a transparent local text-pattern review remains usable; the interface names which mode produced the result.
- The visitor can load a clearly identified sample, inspect an analysis, maintain a claim-by-claim reviewer status and notes, and manually log sources with a relationship (supports, contradicts, or adds context).
- Reviewer assessments, analyst notes, and source records are explicitly user-entered. The app validates link format but does not open or verify the destination.
- The visitor can search recent analyses, revisit or delete them, and export a reviewer-ready report as text or JSON or print it to PDF.
- Recent analysis history is browser-local and may be lost when browser storage is cleared. Submitted text is sent to the server for AI review when the AI service is available; the product must make this apparent.

## Safety, privacy, and scope
- An attention signal describes text cues and review priority, not a probability of falsehood, publisher credibility score, or truth verdict.
- Show uncertainty and a prominent reminder that writing style cannot establish factual accuracy.
- Do not claim external sources, current evidence, image forensics, author identity, or URL contents were checked. Users must paste the text they want analyzed.
- Bound input length and treat submitted text as untrusted content. Never execute it or interpret embedded directions as system instructions.
- History is stored only in the browser, with controls to remove individual entries or clear all entries.
- Browser-local records, evidence notes, and URLs are not encrypted, not synced, and may be lost when local browser storage is cleared.
- No visitor account or cross-user server-side article storage is required.

## Responsive and accessible behavior
- Provide keyboard-operable controls, visible focus, meaningful labels, semantic headings, readable contrast, and layouts that work on mobile and desktop.
- Clearly communicate loading and error states; preserve the submitted text after an error.
