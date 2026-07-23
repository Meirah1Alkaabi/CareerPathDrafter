// Renders a CareerPath into a shareable Markdown report.

import { TRACKS } from "./knowledgeBase";
import type { CareerPath } from "./pathgen";

export function toMarkdown(name: string, path: CareerPath): string {
  const track = TRACKS[path.recommendedTrackId];
  const lines: string[] = [
    `# Career Path: ${name || "New Graduate"}`,
    "",
    `**Recommended track:** ${track.name}`,
    `_${track.description}_`,
    "",
  ];

  lines.push("## Track fit");
  for (const ts of path.trackScores) {
    lines.push(`- ${ts.name}: ${Math.round(ts.score * 100)}% signal match`);
  }
  lines.push("");

  lines.push("## Skills already covered");
  if (path.detectedSkills.size) {
    for (const s of [...path.detectedSkills].sort()) lines.push(`- ${s.replaceAll("_", " ")}`);
  } else {
    lines.push("- None detected from the profile text");
  }
  lines.push("");

  lines.push("## Skill gaps to close");
  if (path.missingSkills.length) {
    for (const s of path.missingSkills) lines.push(`- ${s.replaceAll("_", " ")}`);
  } else {
    lines.push("- No gaps against this track's core skills");
  }
  lines.push("");

  lines.push("## Recommended courses");
  let anyCourses = false;
  for (const [skill, res] of Object.entries(path.resourcesBySkill)) {
    for (const course of res.courses) {
      anyCourses = true;
      lines.push(`- **${skill.replaceAll("_", " ")}** — [${course.title}](${course.url}) (${course.provider})`);
    }
  }
  if (!anyCourses) lines.push("- No curated courses for the remaining gaps; ask a mentor for pointers.");
  lines.push("");

  lines.push("## Recommended tools to learn");
  let anyTools = false;
  for (const [, res] of Object.entries(path.resourcesBySkill)) {
    for (const tool of res.tools) {
      anyTools = true;
      lines.push(`- **${tool.name}** — ${tool.desc}`);
    }
  }
  if (!anyTools) lines.push("- No additional tools flagged beyond what's already known.");
  lines.push("");

  lines.push("## 30/60/90 day plan");
  for (const [phase, text] of Object.entries(path.plan)) {
    lines.push(`### ${phase}`);
    lines.push(text);
    lines.push("");
  }

  return lines.join("\n");
}
