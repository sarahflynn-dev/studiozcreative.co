My business website template built using Python 3/Flask.

## Setup

```
pip install -r requirements.txt
cp .env.example .env   # then fill in real values; .env is git-ignored
python app.py
```

In production (DreamHost/Passenger), `passenger_wsgi.py` loads `app` from `app.py`.
Set `SECRET_KEY`, `DB_HOST`, `DB_USER` and `DB_PASSWORD` as environment variables on the server.

## Home page

`flask_app/templates/index.html` (with `static/css/site.css` and `static/js/site.js`)
recreates the studiozcreative.co Wix home page. Shop, blog, samples, policy pages
and log-in still live on Wix; their links use the `WIX_URL` setting
(default `https://www.studiozcreative.co`). Change it if the Wix site moves,
e.g. when this site takes over the main domain.

## GitHub Pages

GitHub Pages only serves static files, so `freeze.py` renders the Flask routes to
plain HTML in `build/`. The `.github/workflows/pages.yml` workflow does this and
deploys on every push to `master`. (Repo Settings → Pages → Source must be
"GitHub Actions".) Server-side features such as login, comments and likes need a
real Flask host and won't work on Pages.
