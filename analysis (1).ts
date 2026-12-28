import { z } from "zod";

export const analysisResultSchema = z.object({
  mode: z.enum(["ai-assisted", "local-text-review"]),
  reviewPriority: z.enum(["low", "moderate", "high"]),
  priorityReason: z.string().min(1).max(500),
  summary: z.string().min(1).max(1200),
  claims: z.array(z.object({ quote: z.string().min(1).max(500), whyCheck: z.string().min(1).max(500) })).max(5),
  textualSignals: z.array(z.object({ label: z.string().min(1).max(80), explanation: z.string().min(1).max(400) })).max(4),
  verificationSteps: z.array(z.string().min(1).max(400)).min(1).max(5),
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;
export type InputKind = "claim" | "article";
export type ClaimStatus = "not-reviewed" | "researching" | "supported" | "contradicted" | "mixed" | "inconclusive";
export type EvidenceRelationship = "supports" | "contradicts" | "context";

export interface EvidenceEntry {
  id: string;
  title: string;
  url: string;
  relationship: EvidenceRelationship;
  notes: string;
  recordedAt: string;
}

export interface ClaimReview {
  status: ClaimStatus;
  reviewerNote: string;
  evidence: EvidenceEntry[];
}

export interface SavedAnalysis {
  id: string;
  text: string;
  kind: InputKind;
  result: AnalysisResult;
  createdAt: string;
  /** Optional for backward-compatible migration of existing browser-local history. */
  claimReviews?: ClaimReview[];
  analystNote?: string;
}
