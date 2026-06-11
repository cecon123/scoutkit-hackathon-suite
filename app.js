const opportunities = [
  {
    platform: "Devpost",
    event: "USAII Global AI Hackathon 2026",
    deadline: "2026-06-21",
    url: "https://usaii-global-ai-hackathon-2026.devpost.com/",
    angle: "AI tool for students to navigate learning, careers, and daily decisions.",
    requirements: ["online", "student", "repo", "no-company", "no-chain"],
    effort: "medium",
    status: "Register now; submissions open during build week."
  },
  {
    platform: "lablab.ai",
    event: "AI GENESIS 2026",
    deadline: "2026-11-02",
    url: "https://lablab.ai/ai-hackathons/ai-genesis-2026",
    angle: "General AI app with a clear student-builder workflow and demo.",
    requirements: ["online", "student", "repo", "no-company", "no-chain"],
    effort: "medium",
    status: "Ready for enrollment and longer iteration."
  },
  {
    platform: "DoraHacks",
    event: "TechHub Africa Hackathon 2026 Challenge",
    deadline: "2026-12-18",
    url: "https://dorahacks.io/hackathon/hackathon2026challenge",
    angle: "Civic Planner module for traffic, energy, pollution, and campus access.",
    requirements: ["online", "student", "repo", "no-company", "no-chain"],
    effort: "medium",
    status: "Repo and demo video required."
  },
  {
    platform: "DoraHacks",
    event: "BLI Legal Tech Hackathon 2",
    deadline: "2026-11-01",
    url: "https://dorahacks.io/hackathon/legal-hack-2026",
    angle: "Plain-language compliance checklist for hackathon rules and project risks.",
    requirements: ["online", "repo", "no-company", "no-chain"],
    effort: "medium",
    status: "Good legal-tech fit; prize details still developing."
  },
  {
    platform: "MLH",
    event: "Global Hack Week: Hacking for Good",
    deadline: "2026-06-18",
    url: "https://mlh.io/seasons/2026/events",
    angle: "Share a student-friendly tool for learning and community impact.",
    requirements: ["online", "student", "repo", "no-company", "no-chain"],
    effort: "low",
    status: "Learning/community event; verify submission channel."
  },
  {
    platform: "lablab.ai",
    event: "Band of Agents Hackathon",
    deadline: "2026-06-19",
    url: "https://lablab.ai/ai-hackathons/band-of-agents-hackathon",
    angle: "Adapt ScoutKit as a multi-agent workflow for research, scoring, and report export.",
    requirements: ["online", "repo", "no-company", "no-chain"],
    effort: "high",
    status: "Needs sponsor stack integration for strongest submission."
  },
  {
    platform: "Kaggle",
    event: "Active beginner competitions",
    deadline: "varies",
    url: "https://www.kaggle.com/competitions?listOption=active",
    angle: "Use later for Python notebook practice; not the best fit for this web app.",
    requirements: ["online", "student", "no-company", "no-chain"],
    effort: "high",
    status: "Separate notebook track recommended."
  },
  {
    platform: "AIcrowd",
    event: "Active AI challenges",
    deadline: "varies",
    url: "https://www.aicrowd.com/challenges",
    angle: "Use after Python/ML baseline; many challenges are research-heavy.",
    requirements: ["online", "no-company", "no-chain"],
    effort: "high",
    status: "Not first submission target."
  }
];

const state = {
  activeTarget: 0,
  selectedCriteria: ["online", "student", "repo", "no-company", "no-chain"],
  maxEffort: "medium"
};

const effortRank = { low: 1, medium: 2, high: 3 };

const els = {
  tabs: document.querySelectorAll(".tab"),
  panels: document.querySelectorAll(".panel"),
  targetList: document.querySelector("#target-list"),
  opportunityTable: document.querySelector("#opportunity-table"),
  fitScore: document.querySelector("#fit-score"),
  maxEffort: document.querySelector("#max-effort"),
  criteria: document.querySelectorAll(".criterion"),
  projectName: document.querySelector("#project-name"),
  projectSummary: document.querySelector("#project-summary"),
  studentProfile: document.querySelector("#student-profile"),
  agentTask: document.querySelector("#agent-task"),
  agentSources: document.querySelector("#agent-sources"),
  agentOutput: document.querySelector("#agent-output"),
  agentOutputBox: document.querySelector("#agent-output-box"),
  ruleText: document.querySelector("#rule-text"),
  legalFindings: document.querySelector("#legal-findings"),
  riskBadge: document.querySelector("#risk-badge"),
  civicTrack: document.querySelector("#civic-track"),
  civicContext: document.querySelector("#civic-context"),
  civicConstraints: document.querySelector("#civic-constraints"),
  civicOutputBox: document.querySelector("#civic-output-box"),
  copyReport: document.querySelector("#copy-report"),
  downloadJson: document.querySelector("#download-json"),
  saveState: document.querySelector("#save-state")
};

function scoreOpportunity(item) {
  const matched = state.selectedCriteria.filter((criterion) =>
    item.requirements.includes(criterion)
  ).length;
  const coverage = matched / Math.max(state.selectedCriteria.length, 1);
  const effortPenalty =
    effortRank[item.effort] > effortRank[state.maxEffort] ? 18 : 0;
  const platformBonus =
    item.platform === "Devpost" || item.platform === "MLH" ? 8 : 4;
  const studentBonus = item.requirements.includes("student") ? 10 : 0;
  return Math.max(
    25,
    Math.round(coverage * 68 + platformBonus + studentBonus - effortPenalty)
  );
}

function sortedOpportunities() {
  return [...opportunities].sort((a, b) => scoreOpportunity(b) - scoreOpportunity(a));
}

function renderTargets() {
  const template = document.querySelector("#target-template");
  els.targetList.innerHTML = "";
  sortedOpportunities()
    .slice(0, 6)
    .forEach((item, index) => {
      const target = template.content.firstElementChild.cloneNode(true);
      target.classList.toggle("active", index === state.activeTarget);
      target.querySelector(".target-name").textContent = item.event;
      target.querySelector(".target-meta").textContent = `${item.platform} - fit ${scoreOpportunity(item)}`;
      target.addEventListener("click", () => {
        state.activeTarget = index;
        render();
      });
      els.targetList.appendChild(target);
    });
}

function renderTable() {
  els.opportunityTable.innerHTML = "";
  sortedOpportunities().forEach((item) => {
    const score = scoreOpportunity(item);
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>${item.platform}</strong><br><a href="${item.url}" target="_blank" rel="noreferrer">Official page</a></td>
      <td>${item.event}</td>
      <td><span class="fit-pill">${score}</span></td>
      <td>${item.deadline}</td>
      <td>${item.angle}</td>
      <td class="status ${score >= 78 ? "ready" : "blocked"}">${item.status}</td>
    `;
    els.opportunityTable.appendChild(row);
  });
}

function renderAgentSpec() {
  const projectName = els.projectName.value.trim() || "ScoutKit";
  els.agentOutputBox.textContent = `# ${projectName} Agent Skill

## Purpose
${els.agentTask.value.trim()}

## Inputs
- Builder profile: ${els.studentProfile.value.trim()}
- Sources: ${els.agentSources.value.trim()}
- Selected target: ${sortedOpportunities()[state.activeTarget]?.event || "Not selected"}

## Workflow
1. Parse official rules and submission requirements.
2. Detect hard blockers: age, location, company status, team size, paid APIs, on-chain deployment, video requirement.
3. Score fit with deadline, beginner support, public repo acceptance, and expected effort.
4. Produce a one-page MVP scope and a submission checklist.
5. Export a Markdown pitch and JSON evidence bundle.

## Output Contract
${els.agentOutput.value.trim()}

## Safety Rules
- Do not invent eligibility facts.
- Do not claim sponsor integration unless implemented.
- Mark assumptions and missing evidence explicitly.
- Prefer one working feature over broad unfinished scope.`;
}

function runLegalCheck() {
  const text = els.ruleText.value.toLowerCase();
  const checks = [
    {
      label: "Original work",
      hit: /original|plagiarism|newly developed|own work/.test(text),
      note: "Keep commit history and list any templates, generated code, or libraries."
    },
    {
      label: "Sensitive data",
      hit: /personal data|sensitive|privacy|kyc|student data|user data/.test(text),
      note: "Avoid real personal data in the MVP; use synthetic samples and disclose storage."
    },
    {
      label: "Third-party APIs",
      hit: /api|sponsor|terms|external/.test(text),
      note: "Document API keys as optional and keep secrets out of the repository."
    },
    {
      label: "Repository or demo",
      hit: /github|repository|repo|demo|video/.test(text),
      note: "Prepare public GitHub, live demo link, screenshots, and a short walkthrough."
    }
  ];

  const risk = checks.filter((check) => check.hit).length >= 3 ? "Medium risk" : "Low risk";
  els.riskBadge.textContent = risk;
  els.riskBadge.classList.toggle("warn", risk !== "Low risk");
  els.legalFindings.innerHTML = "";
  checks.forEach((check) => {
    const div = document.createElement("div");
    div.className = "finding";
    div.innerHTML = `<strong>${check.hit ? "Review" : "No explicit flag"}: ${check.label}</strong><p>${check.note}</p>`;
    els.legalFindings.appendChild(div);
  });
}

function renderCivicPlan() {
  els.civicOutputBox.textContent = `# Civic MVP Plan

## Track
${els.civicTrack.value}

## Problem
${els.civicContext.value.trim()}

## Constraints
${els.civicConstraints.value.trim()}

## MVP
- Collect public notices, event dates, and self-reported student pain points.
- Score each issue by frequency, severity, reach, and confidence.
- Show an action board with next steps, owner, and evidence source.
- Export a short report for student leaders or hackathon judges.

## Metrics
- Time saved per student each week.
- Number of duplicate questions avoided.
- Number of verified sources attached to each recommendation.
- User confidence before and after using the planner.

## Demo Data
Use synthetic campus notices and example survey responses. Do not collect private student records in the prototype.`;
}

function generateReport() {
  const ranked = sortedOpportunities();
  const top = ranked[0];
  return `# ScoutKit Submission Report

## Project
${els.projectName.value.trim()}

## Summary
${els.projectSummary.value.trim()}

## Builder Profile
${els.studentProfile.value.trim()}

## Best Current Target
- Platform: ${top.platform}
- Event: ${top.event}
- Fit score: ${scoreOpportunity(top)}
- Deadline: ${top.deadline}
- URL: ${top.url}
- Angle: ${top.angle}

## Ranked Targets
${ranked
  .map(
    (item, index) =>
      `${index + 1}. ${item.platform} - ${item.event} (${scoreOpportunity(item)}/100): ${item.angle}`
  )
  .join("\n")}

## Artifact Checklist
- Static app demo
- Public GitHub repository
- README with setup instructions
- Markdown submission briefs
- Optional short demo video or screenshots`;
}

function saveSnapshot() {
  localStorage.setItem(
    "scoutkit",
    JSON.stringify({
      projectName: els.projectName.value,
      projectSummary: els.projectSummary.value,
      studentProfile: els.studentProfile.value,
      maxEffort: els.maxEffort.value,
      criteria: [...els.criteria].filter((x) => x.checked).map((x) => x.value),
      agentTask: els.agentTask.value,
      agentSources: els.agentSources.value,
      agentOutput: els.agentOutput.value,
      ruleText: els.ruleText.value,
      civicTrack: els.civicTrack.value,
      civicContext: els.civicContext.value,
      civicConstraints: els.civicConstraints.value
    })
  );
  els.saveState.textContent = "Saved locally";
}

function loadSnapshot() {
  const raw = localStorage.getItem("scoutkit");
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    els.projectName.value = data.projectName || els.projectName.value;
    els.projectSummary.value = data.projectSummary || els.projectSummary.value;
    els.studentProfile.value = data.studentProfile || els.studentProfile.value;
    els.maxEffort.value = data.maxEffort || els.maxEffort.value;
    els.agentTask.value = data.agentTask || els.agentTask.value;
    els.agentSources.value = data.agentSources || els.agentSources.value;
    els.agentOutput.value = data.agentOutput || els.agentOutput.value;
    els.ruleText.value = data.ruleText || els.ruleText.value;
    els.civicTrack.value = data.civicTrack || els.civicTrack.value;
    els.civicContext.value = data.civicContext || els.civicContext.value;
    els.civicConstraints.value = data.civicConstraints || els.civicConstraints.value;
    if (Array.isArray(data.criteria)) {
      els.criteria.forEach((item) => {
        item.checked = data.criteria.includes(item.value);
      });
    }
  } catch {
    localStorage.removeItem("scoutkit");
  }
}

function render() {
  state.maxEffort = els.maxEffort.value;
  state.selectedCriteria = [...els.criteria]
    .filter((item) => item.checked)
    .map((item) => item.value);
  const scores = sortedOpportunities().map(scoreOpportunity);
  els.fitScore.textContent = Math.round(scores.slice(0, 3).reduce((a, b) => a + b, 0) / 3);
  renderTargets();
  renderTable();
  renderAgentSpec();
  runLegalCheck();
  renderCivicPlan();
  saveSnapshot();
}

els.tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    els.tabs.forEach((item) => item.classList.remove("active"));
    els.panels.forEach((panel) => panel.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`#panel-${tab.dataset.tab}`).classList.add("active");
  });
});

document.querySelector("#refresh-rank").addEventListener("click", render);
document.querySelector("#run-legal-check").addEventListener("click", render);

[
  els.maxEffort,
  ...els.criteria,
  els.projectName,
  els.projectSummary,
  els.studentProfile,
  els.agentTask,
  els.agentSources,
  els.agentOutput,
  els.ruleText,
  els.civicTrack,
  els.civicContext,
  els.civicConstraints
].forEach((el) => el.addEventListener("input", render));

els.copyReport.addEventListener("click", async () => {
  await navigator.clipboard.writeText(generateReport());
  els.saveState.textContent = "Report copied";
});

els.downloadJson.addEventListener("click", () => {
  const payload = {
    generatedAt: new Date().toISOString(),
    report: generateReport(),
    opportunities: sortedOpportunities().map((item) => ({
      ...item,
      fitScore: scoreOpportunity(item)
    }))
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "scoutkit-submission-report.json";
  link.click();
  URL.revokeObjectURL(url);
});

loadSnapshot();
render();
