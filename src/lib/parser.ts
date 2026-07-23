// Free-text profile parsing: turns raw resume/bio text into detected skill ids.

import { SKILL_KEYWORDS } from "./knowledgeBase";

export function extractSkills(profileText: string): Set<string> {
  const text = profileText.toLowerCase();
  const detected = new Set<string>();
  for (const [skillId, keywords] of Object.entries(SKILL_KEYWORDS)) {
    if (keywords.some((keyword) => text.includes(keyword))) {
      detected.add(skillId);
    }
  }
  return detected;
}
