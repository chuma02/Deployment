# Security and Compliance Baseline

This project models an Enterprise SaaS security baseline.

## Headers

Security headers are configured in next.config.ts to enforce browser isolation, HTTPS strict transport, and CSP.

## Secrets

- Never commit .env files with production values.
- Configure environment secrets per environment in your deployment platform.
- Rotate JWT and audit-log secrets regularly.

## CI security controls

- Dependency audit: npm audit --audit-level=high
- Compliance environment checks: npm run compliance:check

## Incident response

1. Detect: monitor error and latency regressions.
2. Contain: disable affected feature flag or rollback deployment.
3. Recover: ship tested fix through staging promotion.
4. Learn: document timeline and controls update in post-incident report.
