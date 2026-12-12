# Problem 1 — Git collaboration for five developers

## Goal

Five developers work on one shared application without directly overwriting each other's changes.

## Branch plan

| Developer | Branch | Responsibility |
|---|---|---|
| Developer 1 | `feature/catalog` | Product catalogue |
| Developer 2 | `feature/cart` | Shopping cart |
| Developer 3 | `feature/checkout` | Checkout |
| Developer 4 | `feature/auth` | Authentication |
| Developer 5 | `feature/tests-docs` | Tests and documentation |

Each developer works on an isolated branch created from `main`. Commits preserve a history of changes. Pull requests propose changes for review; merging integrates accepted work into the shared branch.

## Workflow commands

Clone the repository and create a branch:

```bash
git clone https://github.com/Manieesh/DevOps-Assignment-01-URK24CS9002.git
cd DevOps-Assignment-01-URK24CS9002
git switch main
git pull origin main
git switch -c feature/catalog
```

Make and commit a change:

```bash
git add .
git commit -m "Add product catalogue"
git push -u origin feature/catalog
```

Open a pull request from the feature branch into `main`. A reviewer checks the change and the CI status before merging. Repeat with the other feature branches.

## Reproducible merge-conflict exercise

The sample file `conflict-demo.txt` starts with the same base line. Follow these steps in two separate working directories (or two clones):

1. Both developers create branches from the same `main` commit.
2. Developer A changes the first line to `Catalogue updated by Developer A`, commits, and pushes.
3. Developer B changes the same line to `Catalogue updated by Developer B`, commits, and pushes.
4. Merge A's branch into `main`. Then attempt to merge B's branch. Git reports a content conflict because both branches changed the same line.
5. Open the conflicted file, select or combine the intended content, remove conflict markers, then run:

```bash
git add conflict-demo.txt
git commit -m "Resolve catalogue merge conflict"
```

This is not silent overwriting: Git makes the conflict visible so a developer can resolve it deliberately.

## Practical outcome

- Separate branches prevent unfinished work from being committed directly to `main`.
- Commits provide traceability and allow earlier versions to be inspected or restored.
- Pull requests provide a review point before integration.
- Merge-conflict handling ensures conflicting edits are reconciled explicitly.
- CI checks can reject changes that break the application before merge.

## Files in this demonstration

- `conflict-demo.txt` — common base content for the conflict exercise.
- `developer-branches.md` — branch ownership and team workflow.
