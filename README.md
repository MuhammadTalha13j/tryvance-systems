# Tryvance Systems

Production-oriented corporate website foundation for Tryvance Systems (Private) Limited. The original design reference remains at `tryvance-landing-v7.html` and is intentionally untouched.

## Run locally

```zsh
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --port 8000
```

Open `http://localhost:8000`. API documentation is at `/docs`.

The default local persistence is SQLite (`backend/data/tryvance.db`) so the project runs without credentials. Set `DATABASE_URL` to a PostgreSQL URL for deployment. No real contact details, testimonials, clients, jobs, or achievements are seeded.

## Scope

This repository currently contains the verified foundation and public website slice. See `docs/PROJECT_STATUS.md` for the honest implementation status and remaining production work. Do not use the reference HTML as a source of genuine testimonials without company approval.
