import { describe, expect, it } from "vitest";
import { extractTextFromFile } from "./fileParser";

describe("extractTextFromFile", () => {
  it("reads plain text files directly", async () => {
    const file = new File(["Python, SQL, Git experience."], "profile.txt", { type: "text/plain" });
    const text = await extractTextFromFile(file);
    expect(text).toBe("Python, SQL, Git experience.");
  });

  it("reads markdown files as plain text", async () => {
    const file = new File(["# Jordan Lee\nPython, PyTorch"], "profile.md", { type: "text/markdown" });
    const text = await extractTextFromFile(file);
    expect(text).toContain("PyTorch");
  });
});
