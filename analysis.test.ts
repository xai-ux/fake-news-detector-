import { describe, expect, it } from "vitest";
import { localTextReview } from "./analysis";

describe("localTextReview", () => {
  it("identifies wording and missing-source cues without claiming a truth verdict", () => {
    const result = localTextReview("Shocking! Officials have confirmed the plan, experts say, but no public document is linked. Everyone must share this now!");
    expect(result.mode).toBe("local-text-review");
    expect(result.reviewPriority).toBe("high");
    expect(result.textualSignals.map((signal) => signal.label)).toEqual(expect.arrayContaining([
      "Emotive or urgent wording",
      "Broad or absolute wording",
      "Unspecified attribution",
    ]));
    expect(result.summary).toContain("does not search the web");
    expect(result.priorityReason).toContain("not an estimate of truth or falsity");
  });

  it("does not treat absence of cues as evidence that a claim is accurate", () => {
    const result = localTextReview("The council approved a new schedule on Tuesday, according to its published meeting record.");
    expect(result.reviewPriority).toBe("low");
    expect(result.textualSignals).toHaveLength(0);
    expect(result.summary).toContain("does not search the web");
    expect(result.verificationSteps.length).toBeGreaterThan(0);
  });

  it("extracts a factual sentence as an exact quote from the provided text", () => {
    const text = "The report says annual output rose by 12 percent in 2025. A separate meeting is scheduled for Friday.";
    const result = localTextReview(text);
    expect(result.claims.length).toBeGreaterThan(0);
    for (const claim of result.claims) expect(text).toContain(claim.quote);
  });

  it("stays useful with a short but valid submission and only returns bounded signals", () => {
    const result = localTextReview("Officials announced a change today. No source or document is provided here.");
    expect(result.textualSignals.length).toBeLessThanOrEqual(4);
    expect(result.claims.length).toBeLessThanOrEqual(5);
    expect(result.verificationSteps.length).toBeLessThanOrEqual(5);
  });
});
