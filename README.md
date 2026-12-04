My business website template built using Python 3/Flask.

## Setup

```
pip install -r requirements.txt
cp .env.example .env   # then fill in real values; .env is git-ignored
python app.py
```

In production (DreamHost/Passenger), `passenger_wsgi.py` loads `app` from `app.py`.
Set `SECRET_KEY`, `DB_HOST`, `DB_USER` and `DB_PASSWORD` as environment variables on the server.

## GitHub Pages

GitHub Pages only serves static files, so `freeze.py` renders the Flask routes to
plain HTML in `build/`. The `.github/workflows/pages.yml` workflow does this and
deploys on every push to `master`. (Repo Settings → Pages → Source must be
"GitHub Actions".) Server-side features such as login, comments and likes need a
real Flask host and won't work on Pages.
