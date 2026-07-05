# Security Policy

## Supported Version

Security fixes target the current `main` branch.

## Reporting

Please do not publish sensitive security details in a public issue. Use GitHub's private vulnerability reporting when available, or contact the maintainer through the GitHub profile with a short summary and reproduction outline.

## Security Notes

- Do not commit real customer names, emails, event details, or payment data.
- Treat booking submission, availability writes, and future notification integrations as security-sensitive changes.
- Keep provider credentials for email, payments, or databases in environment variables.
- Validate server-side assumptions in API routes before promoting the demo into a production workflow.
