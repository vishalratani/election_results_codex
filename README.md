# Indian Election Insights

A standalone browser app for turning Indian election result data into simple, intuitive monitoring views.

## What it does

- Tracks Lok Sabha and Vidhan Sabha constituency results.
- Computes vote-share swing, turnout change, margin movement, competitiveness, and anomaly flags.
- Produces plain-English constituency insights.
- Filters by state, election type, alliance, risk level, and search text.
- Supports CSV upload using the same field names shown in `data/sample-results.csv`.

## Run locally

Open `index.html` directly in a browser.

No install step is required for the MVP. The app uses plain HTML, CSS, and JavaScript so it stays isolated from the current VKRT workspace.

## Suggested production stack

- Frontend: Next.js or React
- API: FastAPI
- Data processing: Python, pandas, DuckDB
- Database: PostgreSQL + PostGIS
- Maps: Leaflet or MapLibre
- Charts: Apache ECharts or Recharts
- AI insights: OpenAI API with source-linked, computed facts only

## Data source roadmap

Start with official and public sources:

- Election Commission of India statistical reports
- Form 20 booth-wise results where available
- State CEO turnout and counting updates
- Candidate affidavits
- Census 2011 demographics
- Delimitation and boundary files

Keep predictions separate from facts, and show source, timestamp, and confidence for every generated insight.
