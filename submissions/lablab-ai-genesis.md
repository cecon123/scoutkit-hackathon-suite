# lablab.ai Submission Draft - AI GENESIS 2026

## Project

ScoutKit

## Short description

ScoutKit helps beginner builders choose realistic hackathons, convert rules into tasks, and export a submission-ready plan.

## Problem

New AI builders often waste time picking events that are too advanced or have hidden requirements. They need a tool that teaches them how to evaluate opportunity fit and produce a focused MVP.

## Solution

ScoutKit provides an AI-ready workflow with four modules:

1. Opportunity Scout: ranks hackathons by fit and effort.
2. Agent Skill Builder: produces a reusable skill spec for opportunity evaluation.
3. Legal Check: flags rule and compliance risks.
4. Civic Planner: turns community problems into a small MVP plan.

## Technical approach

The current MVP is a static web app with deterministic scoring and local export. It is designed so an LLM or multi-agent layer can be added later without changing the user workflow.

## Demo script

1. Open the app.
2. Review ranked opportunities.
3. Adjust beginner criteria and effort level.
4. Open Agent Skill Builder and generate the skill spec.
5. Run Legal Check on sample rules.
6. Export the final report.
