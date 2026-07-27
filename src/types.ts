export type Platform = "youtube" | "discord" | "twitch" | "newsletter" | "patreon";
export type LoopStatus = "open" | "matched" | "closed";
export type EvidenceMode = "fixture" | "live";

export interface AudienceLoop {
  id: string; viewerId: string; viewerName: string; platform: Platform; text: string; intent: string;
  createdAt: string; status: LoopStatus; creatorPromise?: string; matchedContentId?: string; confidence?: number;
  whyNow?: string; closedAt?: string; sourceMode?: EvidenceMode;
}
export interface ContentItem { id: string; platform: Platform; title: string; summary: string; publishedAt: string; sourceMode?: EvidenceMode; }
export interface MatchResult { loopId: string; contentId: string; confidence: number; reason: string; whyNow: string; decision: "recommend" | "ignore"; }
export interface AuditEvent { id: string; at: string; type: string; mode: EvidenceMode | "system"; detail: Record<string, unknown>; }
export interface DemoState { loops: AudienceLoop[]; content: ContentItem[]; matches: MatchResult[]; audit: AuditEvent[]; mindMode: "live" | "demo"; stats: {open:number; matched:number; closed:number; platforms:number}; }
