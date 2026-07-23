// Turns detected skills into a track recommendation, skill gaps, and a 90-day plan.

import { COMMON_SKILLS, SKILL_RESOURCES, TRACKS, type SkillResources, type Track } from "./knowledgeBase";

export interface TrackScore {
  trackId: string;
  name: string;
  matched: string[];
  score: number; // fraction of signalSkills detected
}

export interface CareerPath {
  detectedSkills: Set<string>;
  trackScores: TrackScore[];
  recommendedTrackId: string;
  missingSkills: string[];
  resourcesBySkill: Record<string, SkillResources>;
  plan: Record<string, string>;
}

export function scoreTracks(detectedSkills: Set<string>): TrackScore[] {
  const scores: TrackScore[] = Object.values(TRACKS).map((track) => {
    const matched = track.signalSkills.filter((s) => detectedSkills.has(s));
    const score = track.signalSkills.length ? matched.length / track.signalSkills.length : 0;
    return { trackId: track.id, name: track.name, matched, score };
  });
  scores.sort((a, b) => b.score - a.score);
  return scores;
}

export function skillGaps(trackId: string, detectedSkills: Set<string>): string[] {
  const track = TRACKS[trackId];
  const required = Array.from(new Set([...COMMON_SKILLS, ...track.coreSkills]));
  return required.filter((s) => !detectedSkills.has(s));
}

export function buildResources(missingSkills: string[]): Record<string, SkillResources> {
  const out: Record<string, SkillResources> = {};
  for (const s of missingSkills) {
    out[s] = SKILL_RESOURCES[s] ?? { courses: [], tools: [] };
  }
  return out;
}

export function buildPlan(track: Track, missingSkills: string[]): Record<string, string> {
  const priority = missingSkills.slice(0, 2);
  const later = missingSkills.slice(2, 5);
  const priorityNames = (priority.length ? priority : ["their core stack"]).map((s) => s.replaceAll("_", " ")).join(", ");
  const laterNames = later.length ? later.map((s) => s.replaceAll("_", " ")).join(", ") : "remaining gap areas";

  return {
    "Days 1-30: Onboarding & Foundations": `Get access to team repos, cloud accounts, and internal docs. Meet the team and a designated mentor. Start closing the highest-priority skill gaps: ${priorityNames}. Shadow a teammate on one real ${track.name} task.`,
    "Days 31-60: Applied Practice": `Build a small end-to-end project using the ${track.name} stack (see recommended tools below). Continue coursework on ${laterNames}. Start pairing on a real backlog item with review from a mentor.`,
    "Days 61-90: Ownership": `Take ownership of a small, well-scoped ticket in the ${track.name} track end to end. Present a short demo or write-up to the team. Revisit the skill gap list and pick the next specialization to grow into.`,
  };
}

export function generateCareerPath(
  detectedSkills: Set<string>,
  trackOverride?: string | null,
): CareerPath {
  const scores = scoreTracks(detectedSkills);
  const trackId = trackOverride || scores[0]?.trackId || "ml_engineer";
  const missing = skillGaps(trackId, detectedSkills);
  const resources = buildResources(missing);
  const plan = buildPlan(TRACKS[trackId], missing);
  return {
    detectedSkills,
    trackScores: scores,
    recommendedTrackId: trackId,
    missingSkills: missing,
    resourcesBySkill: resources,
    plan,
  };
}
