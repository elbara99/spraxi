# Spraxi Backend

Backend foundation for the Spraxi mobile application.

## Prerequisites

- [uv](https://github.com/astral-sh/uv)
- Python 3.13

## Setup

1. **Install dependencies:**
   ```bash
   cd backend
   uv sync
   ```

2. **Environment Variables:**
   ```bash
   cp .env.example .env
   # Update variables in .env if necessary
   ```

3. **Run the server:**
   ```bash
   uv run uvicorn app.main:app --reload
   ```

4. **Testing:**
   ```bash
   uv run pytest
   ```

5. **Linting and Formatting (Ruff):**
   ```bash
   uv run ruff check .
   uv run ruff format .
   ```
