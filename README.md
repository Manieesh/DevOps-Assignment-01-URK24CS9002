# DevOps Assignment 01 — URK24CS9002

**Student:** Manieesh Kumar R  
**Register Number:** URK24CS9002  
**Programme:** B.Tech CSE (AI & ML)  
**Institution:** Karunya Institute of Technology and Sciences

This repository contains practical implementations for both assignment scenarios.

## Problem 1 — Preventing developers from overwriting each other's work

See [problem-1-git-workflow](./problem-1-git-workflow/README.md). It demonstrates isolated developer branches, commits, pull requests, merge review, and a reproducible merge-conflict exercise.

## Problem 2 — Automating e-commerce testing and delivery

See [problem-2-devops-ecommerce](./problem-2-devops-ecommerce/README.md). It is a small runnable Node.js e-commerce demo with automated unit tests, Docker packaging, and a GitHub Actions CI workflow.

## Quick start

Requirements: Node.js 20+ and npm. Docker is optional.

```bash
cd problem-2-devops-ecommerce
npm install
npm test
npm start
```

Open http://localhost:3000.

To build and run with Docker:

```bash
docker build -t devops-ecommerce-demo .
docker run --rm -p 3000:3000 devops-ecommerce-demo
```

## Evidence

- Git branches, commits, and pull requests: open the repository's **Branches**, **Commits**, and **Pull requests** tabs.
- CI execution: open **Actions** and select the workflow run triggered by a push or pull request.
- Test result: run `npm test` locally or inspect the test step in Actions.

> The workflow builds and tests the application. A production deployment target is intentionally not configured because no hosting provider credentials or deployment environment were supplied.
