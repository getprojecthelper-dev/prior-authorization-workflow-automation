# Prior Authorization Workflow Automation

A learning project for tracking prior authorization requests from intake through payer response. It is intended to flag missing documents, route exceptions to staff, record human decisions, and keep a history of actions.

This software supports staff review. It does not make clinical decisions or replace payer rules or professional judgment. Use fictional information while developing and testing. Do not use real health information in an unsecured learning environment.

## Project areas

- `backend/` holds the FastAPI service, data records, workflow, audit, background tasks, and tests.
- `frontend/` holds the React staff interface.
- `docs/` holds workflow, record, and deployment notes.
- `docker-compose.yml` describes the local application and supporting services.

## Configuration and local setup

Install Docker with Docker Compose, then copy `.env.example` to `.env` and adjust values for your environment. The example values are for local development only; do not expose them publicly or commit `.env`.

The scaffold is being built in stages. Some modules are starter files and the full application is not ready to run until later steps implement the API, database, screens, and worker. Run instructions will be added to `docs/deployment.md` as those services are completed.

## Limits

A missing-document flag is an administrative aid, not a clinical judgment. A staff member must make and record required human decisions. Audit history is intended to show who acted, when, and what changed. This learning project is not a substitute for security, privacy, clinical, or regulatory review.