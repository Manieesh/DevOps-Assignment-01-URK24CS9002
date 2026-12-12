# Five-developer branch allocation

Create these branches from the same up-to-date `main` branch:

```bash
git switch main && git pull origin main
git switch -c feature/catalog
git switch main && git switch -c feature/cart
git switch main && git switch -c feature/checkout
git switch main && git switch -c feature/auth
git switch main && git switch -c feature/tests-docs
```

Each developer should work only on their assigned branch, push commits, and open a pull request to `main`. Avoid sharing a working directory between developers. Before starting new work, update the local `main` branch and create the feature branch from it.
