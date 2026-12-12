# Problem 2 — Automated e-commerce testing and delivery

## Application

This is a small Node.js e-commerce demo with a product catalogue, cart-total API, and simple browser interface.

## Run locally

```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

API endpoints:
- `GET /` — storefront.
- `GET /api/health` — health check.
- `GET /api/products` — product catalogue.
- `POST /api/cart/total` — accepts JSON such as `{"items":[{"productId":1,"quantity":2}]}`.

## Automated testing

The Node.js built-in test runner checks catalogue retrieval, product lookup, cart totals, invalid product IDs, invalid quantities, empty carts, and stock constraints. Run using `npm test`.

## Docker

```bash
docker build -t devops-ecommerce-demo .
docker run --rm -p 3000:3000 devops-ecommerce-demo
```

## Continuous integration

The workflow at `.github/workflows/ci.yml` runs on pushes to `main` and feature branches, and on pull requests targeting `main`. It checks out the code, configures Node.js, executes automated tests, and builds a Docker image.

This automates repeatable validation and packaging, reducing manual testing effort and catching regressions before integration. The example builds the image but does not publish it or deploy to a live server. A real deployment stage would require a chosen hosting platform, deployment configuration, and securely stored repository secrets.
