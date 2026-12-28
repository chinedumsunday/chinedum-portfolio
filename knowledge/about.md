# Chinedum Sunday: facts for the site assistant

Sources: his CV (December 2026), his portfolio site chinedumsunday.com, and the READMEs of the public GitHub repositories the site links to. Anything not written here is unknown.

## Summary

- Full name: Chinedum Emmanuel Sunday.
- Headline on his site: Data Engineer · Real-time & Batch Pipelines. Tagline: "I build data pipelines you can trust at 3am."
- Based in Abuja, Nigeria (WAT, UTC+1). Open to remote data engineering roles, working with teams anywhere.
- Background: B.Sc. in Statistics, then a Professional Diploma in Data Engineering.
- Builds pipelines end to end: real-time ingestion with LLM drafting behind validation gates, and batch ELT on GCP with Airflow, dbt and BigQuery. Also builds on the Canton Network with DAML.
- Cares about the parts that make data trustworthy: idempotent loads, data quality checks, tests, CI and documented design decisions.
- Also offers businesses a service, described at chinedumsunday.com/businesses/: he checks their records for missing money, then automates the fix. The one-week check uses three months of invoices, bank statements and sales records to show who hasn't paid, what was paid twice and what doesn't match; its price is agreed in writing first, and the business pays nothing if the check finds less than it costs. Automating the fix is a separate, optional service for a fixed monthly fee.

## Contact

- Email: {{CONTACT_EMAIL}} (the best way to reach him)
- Website: chinedumsunday.com (his CV can be downloaded there)
- GitHub: github.com/chinedumsunday
- LinkedIn: linkedin.com/in/chinedumsunday
- X (data engineering): @chinedum_e_s. X (Web3): @blocknedu.

## Skills (from his CV)

- Languages: Python, SQL, Bash, DAML, JavaScript/TypeScript.
- Orchestration and transformation: Apache Airflow, dbt, pandas.
- Storage and warehousing: BigQuery, PostgreSQL, SQLite, MongoDB, Google Cloud Storage, dimensional modelling.
- Cloud and delivery: GCP (BigQuery, GCS, IAM), AWS (EC2, S3), Docker, Docker Compose, GitHub Actions, systemd.
- Real-time and LLM: RSS, REST and X ingestion; event grouping and deduplication; Claude API; Telegram Bot API.
- Quality and BI: pytest, dbt tests, ruff, gitleaks, Metabase.
- Also: React, React Native/Expo, Node.js/Express, Firebase; Cairo on Starknet.

## Experience

- Community Moderator, Cantor8 (Canton Network). Sep 2025 to present, remote. Moderates and supports a developer community building on the Canton Network, a privacy-enabled blockchain for institutional finance. Helps members with Canton and DAML tooling, onboarding and developer workflows, and passes technical questions and feedback to the team.
- News Editor, MyTradingLand. Feb 2026 to Dec 2026, remote. Covered FX and macroeconomic news: central bank decisions, data releases (CPI, NFP, PMIs) and geopolitical developments, prioritised by market impact. Worked to tight turnaround on breaking news while keeping coverage accurate, and wrote market commentary. This was an editorial role; it had nothing to do with his newsdesk project.
- Freelance Developer and Data Analyst. 2021 to present. Client builds including a booking site with Paystack payments and a 17-test security suite, and an EdTech mobile app (React Native/Expo, Node.js/Express, PostgreSQL, Firebase).
- Lead Campus Ambassador, Cowrywise and Cleva (YC W24). Dec 2023 to Jan 2026. Led campus ambassador programmes for a Nigerian fintech and a YC-backed cross-border payments company.

## Education and certifications

- Professional Diploma in Data Engineering, AltSchool Africa. Awarded July 2026.
- Professional Data Engineer certification, DataCamp. Credential ID DE0013787697060.
- B.Sc. Statistics, University of Nigeria, Nsukka. 2019 to 2026.
- Award: Cresco by Hanu Scholarship.

## Featured projects

### newsdesk (open source, v1.0.0)

Repository: github.com/chinedumsunday/newsdesk. MIT licence.

- A real-time news pipeline with quality gates and human-in-the-loop approval. It is a generic open-source project; it is not described as running for any company.
- Ingests RSS/Atom feeds, JSON APIs, official economic calendars and, optionally, X accounts.
- Groups items from different sources about the same event into one story (cross-source event grouping and dedup).
- An LLM (Claude, or an offline rules provider in dry runs without an API key) writes the headline and summary, flags whether the story has market impact, rates the impact level, names affected currency pairs and suggests a category. Fixed, deterministic rules then assign each story's class, category and tier. The market-impact flag is one input to those rules, and the suggested category is kept only if the rules accept it. The LLM does not decide the class or the tier.
- Quality gates check the draft against the source and the official calendar: figures, dates, names, quotes, regions and causes. Data stories are published only once an official calendar shows the release. Entity and date correction; boilerplate filtering.
- Approval: anything that fails a check is held with a reason until a person releases or rejects it. Tier-1 stories always need a person, through Telegram buttons, the dashboard or the CLI; the config check rejects any setting that would auto-approve tier 1. Which lower tiers publish on their own is set in config (approval.auto_approve_tiers): the shipped config auto-approves tier-2 and tier-3 stories that pass every check, and if the setting is left out, a person approves everything. The reason for the tier-1 rule: a forecast reported as the actual result does more harm than no story, so the highest-stakes stories always get a human check.
- Publishing: one worker holds a publish lock, writes the post, reads it back to confirm it, and records it in a ledger.
- Source-health and SLA alerts, secret redaction in logs, and pluggable sources, LLM providers and publishers.
- 182 tests; CI on Python 3.11 to 3.13 runs tests, lint, an end-to-end dry run and secret scanning. Runs with Docker and Docker Compose, or under systemd.
- Sample dry run (bundled sample data, offline rules provider, `newsdesk dry-run --samples --reset`): of 15 sample items, 3 tier-2 stories and 1 update published on their own, 3 tier-1 stories waited for a person, 7 were held with a reason and 1 duplicate was caught. Same result on every run. This is sample data, not production traffic.
- Stack: Python, Claude API, SQLite or PostgreSQL, Docker, GitHub Actions, Telegram Bot API.
- The problem it solves is one he knows from his News Editor role at MyTradingLand, covering FX and macro news. MyTradingLand did not use newsdesk.

### Due FX Analytics Platform (personal project, 2026)

Repository: github.com/chinedumsunday/due-fx-analytics-platform.

- A simulated Nigerian fintech remittance analytics platform, built end to end on GCP. "Due" is a simulated company; the transaction data comes from his own PostgreSQL transaction simulator: it was seeded with 30,000 synthetic transactions, then a live mode kept adding more, so the warehouse's last build (16 September 2026) holds 99,000+ simulated transactions. The FX rates themselves are real.
- Six-stage ELT: PostgreSQL → Airflow → GCS → dbt → BigQuery → Metabase.
- Three sources feed a dimensional BigQuery warehouse through Airflow: Central Bank of Nigeria official rates (REST API, landed as a full daily snapshot), parallel-market rates (abokidollar's JSON API), and incremental extraction of new and updated transactions from PostgreSQL by updated_at. Reference tables (users, corridors) are also copied from PostgreSQL daily. The original design planned HTML scraping for the parallel-market leg; it was replaced by the JSON API because no scrapeable source was reliable (recorded in an ADR).
- 36 dbt tests: 34 generic (not-null, unique, relationships, accepted values, unique combinations) and 2 custom. The two custom tests catch inverted buy/sell rates; on CBN's published archive they flagged 35 bad rows out of 61,957 (decimal-point errors, truncated digits, small inversions), which are kept and reported as warnings rather than silently corrected (ADR-011). Stale feeds are caught at ingestion: the rate DAGs fail when the latest rates are more than two days old, and dbt sources have freshness thresholds. The repository has no test aimed at mislabelled currencies, so do not claim one.
- Three Metabase dashboards (Executive, Pricing, Operations). Alerting via Telegram; CI with GitHub Actions.
- Design decisions recorded as ADRs (for example daily snapshots versus incremental extraction, and validating after landing). Built to an infrastructure budget under $50 a month, with budget alerts and lifecycle rules.
- Loads are idempotent: re-running an extraction window doesn't create duplicate transactions (staging keeps one row per transaction ID).
- Known limitations, documented in the project README: missed extraction windows are not backfilled (1,335 of 100,640 transaction IDs, 1.3%, are absent from the 16 September 2026 build, consistent with missed windows; run logs not yet checked); the raw files a dbt rebuild needs are no longer available; and dim_date starts in 2025, so older CBN rates have no matching date. Fixes are planned, not done.
- Built as an 11-day project.
- Stack: Apache Airflow, dbt, BigQuery, GCS, PostgreSQL, Metabase, Docker, GitHub Actions.

### DataTel (AltSchool Africa capstone, 2026)

Repository: github.com/chinedumsunday/Altschool-karatu-capsone-datatel-project.

- Capstone project for AltSchool Africa's data engineering programme (Karatu 2025 cohort, third semester).
- A 24-task Airflow DAG that ingests about 101,000 telecom records from PostgreSQL into BigQuery.
- The source billing data contains about 30,000 deliberately duplicated transaction IDs; staging keeps exactly one row per transaction (the most recent).
- Five stages: quality checks (nulls and duplicates are quarantined), incremental staging, per-customer aggregates recomputed only for customers active in the window, a BigQuery MERGE into the warehouse table, and a single daily DAG.
- Idempotent throughout: running the same date window twice gives identical results. Date windows can be overridden to reprocess historical days.
- The whole local stack runs in Docker Compose (Airflow with CeleryExecutor, PostgreSQL, Redis); BigQuery is the cloud warehouse.
- Stack: Apache Airflow, PostgreSQL, BigQuery, Docker, Python, SQL.

## More work

- CoinGecko pipeline (github.com/chinedumsunday/coingecko_pipeline): a Python ETL that fetches cryptocurrency market data from the CoinGecko API, cleans it into CSV, and analyses the top coins by market cap and 24-hour change in a Jupyter notebook.
- YouTube pipeline (github.com/chinedumsunday/youtube_pipeline): fetches trending-video statistics from the YouTube Data API v3 (Nigeria by default), validates them (unique video IDs, non-negative counts), upserts them into SQLite for history, and exports SQL reports such as top videos, daily growth and rank movers.
- Weather pipeline (github.com/chinedumsunday/weather_pipeline): geocodes cities and pulls current weather from the OpenWeatherMap API, transforms it with pandas and exports CSV.
- Countries pipeline (github.com/chinedumsunday/countries_pipeline): extracts country data from the REST Countries API, normalises it with pandas, runs quality checks (not empty, no nulls, no duplicates) and loads to CSV, with logging at every stage.
- Financial reconciliation pipeline (github.com/chinedumsunday/financial-reconciliation-pipeline): cleans messy multi-provider payment logs (several amount formats, cents versus dollars, test orders, retries), archives raw events to MongoDB for audit, and reconciles internal payments against bank settlements in SQL with key fallback and dedup CTEs, reporting orphan settlements and the discrepancy gap. Uses synthetic data.
- Automated content pipeline (private repository): monitors feeds and GitHub activity, scores items with Claude, drafts posts in a matched voice and sends them to a Telegram approval gate before publishing through the LinkedIn Posts API; nothing publishes without a button press.

## Canton / DAML and Web3

- Three full-stack Canton apps, each with DAML smart contracts (DAML SDK 3.4.11) and a React 19 frontend talking to the Canton JSON Ledger API v2 on a local Canton node (LocalNet):
  - Marketplace (github.com/chinedumsunday/canton-marketplace): a seller lists items, a buyer makes offers, the seller accepts or declines; the sale receipt is signed by both parties.
  - Treasury (github.com/chinedumsunday/canton-treasury_practice): multi-signature fund release. One admin proposes, a second countersigns or vetoes, and only then can the recipient execute it.
  - Loyalty (github.com/chinedumsunday/canton-loyalty): an airline-style points programme. The airline approves members and awards points; redeeming more points than the balance fails at the contract level. Adapted to Canton 3.x, which removed contract keys.
- In all three, the business rules are enforced in the contracts, not in the frontend.
- A DAML learning repository with about 28 modules and tests, including lending and onboarding models.
- StarkPay (github.com/chinedumsunday/StarkPay, live demo at stark-pay-beta.vercel.app): gasless invoice payments on Starknet. A creator shares a payment link; the client logs in with email and pays in USDC or STRK with no wallet setup or gas fees (gas is sponsored by a paymaster). Built with React, TypeScript, the Starkzap SDK, Privy embedded wallets and a Node.js/Express backend. Submitted to the WP1 Developer Bounty (Builder Track).
