# Contributing to Bartender

Bartender is a Next.js booking demo for a private event bartender service. The main product surface is the landing page, availability model, and booking flow.

## Local Setup

```bash
npm install
npm run dev
```

## Quality Bar

- Run `npm run lint` before committing UI, API route, or data-model changes.
- Run `npm run build` before changes that affect routing, server components, or deployment.
- Keep booking and availability logic deterministic and easy to inspect.
- Avoid committing real customer, event, or contact data.
- Update `README.md` when setup, data storage, or booking flow behavior changes.

## Pull Request Notes

Include the affected user flow, validation performed, and any data-shape changes in `data/`.
