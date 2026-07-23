import { describe, expect, it } from "vitest";
import { extractSkills } from "./parser";
import { generateCareerPath } from "./pathgen";

const GENAI_PROFILE = `
Built a RAG chatbot using LangChain and the OpenAI API, with a Chroma vector
store for retrieval. Comfortable with Python, Git, and prompt engineering.
`;

const ML_PROFILE = `
Trained CNNs in PyTorch for an image classification capstone. Used
scikit-learn and pandas for a separate churn prediction project. Python, SQL, Git.
`;

describe("extractSkills", () => {
  it("detects langchain, rag, and prompt engineering", () => {
    const skills = extractSkills(GENAI_PROFILE);
    expect(skills.has("langchain")).toBe(true);
    expect(skills.has("rag")).toBe(true);
    expect(skills.has("prompt_engineering")).toBe(true);
  });
});

describe("generateCareerPath", () => {
  it("routes a GenAI profile to the genai_engineer track", () => {
    const skills = extractSkills(GENAI_PROFILE);
    const path = generateCareerPath(skills);
    expect(path.recommendedTrackId).toBe("genai_engineer");
  });

  it("routes an ML profile to the ml_engineer track", () => {
    const skills = extractSkills(ML_PROFILE);
    const path = generateCareerPath(skills);
    expect(path.recommendedTrackId).toBe("ml_engineer");
  });

  it("excludes already-detected skills from the gap list", () => {
    const skills = extractSkills(ML_PROFILE);
    const path = generateCareerPath(skills);
    expect(path.missingSkills).not.toContain("python");
    expect(path.missingSkills).not.toContain("git");
  });
});
