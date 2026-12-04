# Spraxi

A mobile app project for turning recorded audio lessons into study material.

## Status

Work in progress.

| Part | State |
|---|---|
| Mobile app (`apps/mobile`) | Screens for home, upload, processing, lesson and history, running on mock data |
| Backend (`backend`) | FastAPI skeleton with a health endpoint, database models, an Alembic migration and tests |
| AI pipeline (speech, extraction) | Planned, not implemented yet |

## Stack

Expo / React Native · TypeScript · FastAPI · SQLAlchemy · PostgreSQL · Alembic

## Run locally

Backend (Python 3.13+, [uv](https://docs.astral.sh/uv/), PostgreSQL):

```bash
cd backend
cp .env.example .env   # fill in your own values
uv sync
uv run alembic upgrade head
uv run uvicorn app.main:app --reload
```

Mobile app:

```bash
cd apps/mobile
npm install
npm start
```
