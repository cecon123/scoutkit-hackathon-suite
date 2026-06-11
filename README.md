# ScoutKit

ScoutKit is a browser-only submission suite for first-year students who want to find realistic hackathons, scope a small MVP, and export a submit-ready project report.

The app is intentionally static: no backend, no build step, no required API key, and no private data storage. It can be opened directly from `index.html` or hosted on GitHub Pages.

![ScoutKit demo screenshot](assets/demo-screenshot.png)

## What it does

- Ranks active hackathons by beginner fit, online availability, deadline pressure, and artifact requirements.
- Generates a reusable agent-skill spec for hackathon discovery and submission planning.
- Checks rule text for common legal and compliance risks.
- Builds a civic MVP plan for student/community infrastructure challenges.
- Exports a Markdown report and JSON evidence bundle for submission forms.

## Run locally

Open `index.html` in a browser.

Optional local server:

```bash
npx serve .
```

## Best-fit targets

ScoutKit is designed for beginner-friendly hackathons where a practical web app, public repo, and clear demo are enough for a valid submission:

- Devpost: USAII Global AI Hackathon 2026
- lablab.ai: AI GENESIS 2026
- DoraHacks: TechHub Africa Hackathon 2026 Challenge
- DoraHacks: BLI Legal Tech Hackathon 2
- MLH: Global Hack Week learning/project sharing events

It is not positioned as a strong fit for competitions that require a production blockchain deployment, paid sponsor SDK integration, or a machine-learning leaderboard submission.

## Submission summary

Project name: ScoutKit

One-line pitch: ScoutKit helps first-year students discover realistic hackathons, plan a focused MVP, and export complete submission briefs without getting lost in scattered rules.

Core users:

- First-year computer science and IT students
- Solo beginner hackers
- Student club organizers helping new members submit their first project

## Privacy

ScoutKit stores edits in browser local storage only. It does not send project text, account data, or hackathon notes to any server.

## License

MIT
