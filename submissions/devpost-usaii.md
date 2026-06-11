# Devpost Submission Draft - USAII Global AI Hackathon 2026

## Project name

ScoutKit

## Tagline

A student-first AI planning assistant that turns scattered hackathon rules into a realistic learning, career, and build plan.

## Inspiration

First-year students often want to join hackathons but struggle to understand which events are realistic, what to build, and what evidence is required for submission. ScoutKit lowers that barrier by turning rules, deadlines, and project ideas into a clear action plan.

## What it does

ScoutKit ranks hackathons by beginner fit, deadline pressure, and artifact requirements. It generates a project brief, an agent-skill spec, a legal/rules checklist, and a civic impact MVP plan. Students can export Markdown and JSON reports for their submission forms.

## How we built it

ScoutKit is a static HTML, CSS, and JavaScript app. It stores edits locally in the browser and uses a transparent scoring model so students can see why an event is recommended. The UI is designed to be usable without setup, backend deployment, or paid services.

## Challenges

The main challenge was keeping the scope realistic for beginner builders. Many hackathons have attractive prize pools but hidden blockers such as company eligibility, mandatory video demos, sponsor SDKs, or on-chain deployments. ScoutKit makes those blockers explicit.

## Accomplishments

- Built a working static app with multiple planning modules.
- Added ranking logic for beginner-friendly competitions.
- Added exportable reports for submission workflows.
- Added legal/rules and civic planning modules.

## What is next

- Add optional LLM summarization with a user-provided API key.
- Add import from public hackathon pages.
- Add a calendar/deadline planner.
- Add student club team matching.
