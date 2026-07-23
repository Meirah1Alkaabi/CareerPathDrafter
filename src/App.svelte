<script lang="ts">
  import { TRACKS } from "./lib/knowledgeBase";
  import { extractSkills } from "./lib/parser";
  import { generateCareerPath, type CareerPath } from "./lib/pathgen";
  import { toMarkdown } from "./lib/render";

  const SAMPLE_PROFILE = `Jordan Lee - BS Computer Science, 2026

Coursework: intro to machine learning, data structures, statistics.
Capstone project: built an image classifier using PyTorch and scikit-learn,
tracked experiments informally in a spreadsheet.

Skills: Python, SQL, Git, pandas, matplotlib. Some exposure to Docker in a
class assignment. No production deployment or cloud experience.
Familiar with prompting ChatGPT for coursework but no hands-on LLM API or
RAG project experience yet.`;

  let name = $state("");
  let profileText = $state("");
  let trackInput = $state("");
  let path = $state<CareerPath | null>(null);
  let warning = $state("");
  let customTrackNote = $state("");
  let fileError = $state("");
  let fileLoading = $state(false);

  function loadSample() {
    profileText = SAMPLE_PROFILE;
  }

  async function handleFileUpload(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    fileError = "";
    fileLoading = true;
    try {
      const { extractTextFromFile } = await import("./lib/fileParser");
      const text = await extractTextFromFile(file);
      if (!text.trim()) {
        fileError = "Couldn't find any text in that file — try pasting the profile instead.";
      } else {
        profileText = text;
      }
    } catch {
      fileError = "Couldn't read that file. Supported formats: .pdf, .docx, .txt, .md.";
    } finally {
      fileLoading = false;
      input.value = ""; // allow re-uploading the same file later
    }
  }

  // Resolves the free-typed/selected track input against the known tracks.
  // Matches on track name or id (case-insensitive); anything else is treated
  // as a custom track label that falls back to auto-detection.
  function resolveTrackOverride(): { id: string | null; customLabel: string | null } {
    const trimmed = trackInput.trim();
    if (!trimmed) return { id: null, customLabel: null };
    const lower = trimmed.toLowerCase();
    const match = Object.values(TRACKS).find((t) => t.id === lower || t.name.toLowerCase() === lower);
    return match ? { id: match.id, customLabel: null } : { id: null, customLabel: trimmed };
  }

  function generate() {
    if (!profileText.trim()) {
      warning = "Paste a profile or upload a CV first.";
      path = null;
      return;
    }
    warning = "";
    const { id, customLabel } = resolveTrackOverride();
    const detected = extractSkills(profileText);
    path = generateCareerPath(detected, id);
    customTrackNote = customLabel
      ? `"${customLabel}" isn't in the curated track database yet — showing the closest auto-detected match below instead. Add it to knowledgeBase.ts to get full support for it.`
      : "";
  }

  function downloadReport() {
    if (!path) return;
    const md = toMarkdown(name, path);
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name || "career-path"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const recommendedTrack = $derived(path ? TRACKS[path.recommendedTrackId] : null);
</script>

<main>
  <h1>🧭 AI Team Career Path Drafter</h1>
  <p class="caption">
    Paste a new graduate's profile to get a recommended track, skill gaps, courses, tools, and a 90-day plan.
  </p>

  <div class="field-row">
    <label for="name">Graduate's name (optional)</label>
    <input id="name" type="text" bind:value={name} placeholder="Jordan Lee" />
  </div>

  <div class="field-row">
    <label for="cv-file">Upload a CV (.pdf, .docx, .txt, .md)</label>
    <input id="cv-file" type="file" accept=".pdf,.docx,.txt,.md" onchange={handleFileUpload} />
    {#if fileLoading}
      <p class="hint">Reading file…</p>
    {/if}
    {#if fileError}
      <p class="warning">{fileError}</p>
    {/if}
  </div>

  <div class="field-row">
    <div class="label-with-action">
      <label for="profile">Or paste resume / profile text</label>
      <button type="button" class="secondary" onclick={loadSample}>Load sample profile</button>
    </div>
    <textarea
      id="profile"
      bind:value={profileText}
      rows="10"
      placeholder="Paste the graduate's resume, LinkedIn bio, or a short written profile here..."
    ></textarea>
  </div>

  <div class="field-row">
    <label for="track">Track</label>
    <input
      id="track"
      type="text"
      list="track-options"
      bind:value={trackInput}
      placeholder="Leave blank to auto-detect, pick from the list, or type your own"
    />
    <datalist id="track-options">
      {#each Object.values(TRACKS) as track (track.id)}
        <option value={track.name}></option>
      {/each}
    </datalist>
  </div>

  <button type="button" class="primary" onclick={generate}>Generate Career Path</button>

  {#if warning}
    <p class="warning">{warning}</p>
  {/if}

  {#if path && recommendedTrack}
    <section class="results">
      {#if customTrackNote}
        <p class="note">{customTrackNote}</p>
      {/if}
      <h2>Recommended track: {recommendedTrack.name}</h2>
      <p>{recommendedTrack.description}</p>

      <details>
        <summary>Track fit scores</summary>
        <ul>
          {#each path.trackScores as ts (ts.trackId)}
            <li>{ts.name}: {Math.round(ts.score * 100)}% signal match</li>
          {/each}
        </ul>
      </details>

      <h3>Skills already covered</h3>
      {#if path.detectedSkills.size}
        <p>{[...path.detectedSkills].sort().map((s) => s.replaceAll("_", " ")).join(", ")}</p>
      {:else}
        <p>None detected from the profile text.</p>
      {/if}

      <h3>Skill gaps to close</h3>
      {#if path.missingSkills.length}
        <p>{path.missingSkills.map((s) => s.replaceAll("_", " ")).join(", ")}</p>
      {:else}
        <p>No gaps against this track's core skills.</p>
      {/if}

      <h3>Recommended courses</h3>
      <ul>
        {#each Object.entries(path.resourcesBySkill) as [skill, res] (skill)}
          {#each res.courses as course (course.url)}
            <li>
              <strong>{skill.replaceAll("_", " ")}</strong> —
              <a href={course.url} target="_blank" rel="noopener noreferrer">{course.title}</a>
              ({course.provider})
            </li>
          {/each}
        {/each}
      </ul>

      <h3>Recommended tools to learn</h3>
      <ul>
        {#each Object.entries(path.resourcesBySkill) as [skill, res] (skill)}
          {#each res.tools as tool (tool.name)}
            <li><strong>{tool.name}</strong> — {tool.desc}</li>
          {/each}
        {/each}
      </ul>

      <h3>30/60/90 day plan</h3>
      {#each Object.entries(path.plan) as [phase, text] (phase)}
        <p><strong>{phase}</strong><br />{text}</p>
      {/each}

      <button type="button" class="secondary" onclick={downloadReport}>Download report (Markdown)</button>
    </section>
  {/if}
</main>

<style>
  main {
    max-width: 720px;
    margin: 0 auto;
    padding: 2rem 1rem 4rem;
    text-align: left;
  }

  h1 {
    font-size: 1.75rem;
    margin-bottom: 0.25rem;
  }

  .caption {
    color: var(--muted, #666);
    margin-top: 0;
    margin-bottom: 1.5rem;
  }

  .field-row {
    margin-bottom: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .label-with-action {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  label {
    font-weight: 600;
    font-size: 0.9rem;
  }

  input[type="text"],
  textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 0.6rem 0.7rem;
    border-radius: 8px;
    border: 1px solid #ccc;
    font-family: inherit;
    font-size: 0.95rem;
    background: var(--input-bg, #fff);
    color: inherit;
  }

  textarea {
    resize: vertical;
  }

  button {
    border-radius: 8px;
    border: 1px solid transparent;
    padding: 0.6rem 1.1rem;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
  }

  button.primary {
    background: #4f46e5;
    color: white;
  }

  button.primary:hover {
    background: #4338ca;
  }

  button.secondary {
    background: transparent;
    border: 1px solid #999;
  }

  .warning {
    color: #b91c1c;
    font-weight: 600;
  }

  .hint {
    color: var(--muted, #666);
    font-size: 0.85rem;
    margin: 0;
  }

  .note {
    background: rgba(79, 70, 229, 0.1);
    border: 1px solid rgba(79, 70, 229, 0.3);
    border-radius: 8px;
    padding: 0.6rem 0.8rem;
    font-size: 0.9rem;
  }

  input[type="file"] {
    font-size: 0.9rem;
  }

  .results {
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #ddd;
  }

  .results h3 {
    margin-bottom: 0.3rem;
  }

  .results ul {
    margin-top: 0.3rem;
  }

  details {
    margin: 0.75rem 0;
  }
</style>
