# 🌐 Ao Minh Tâm — Data & Analytics Engineering Portfolio

Personal portfolio website of **Ao Minh Tâm** (Third-Year IT Undergraduate at HCMUNRE, open to **Data Intern** roles with a strong passion for **Analytics Engineering**), showcasing **Data & Analytics Engineering** projects (AWS CloudFormation IaC & Event-Driven ELT V5.4.0, Snowflake Cloud ELT, Olist dbt + DuckDB AE Practice Lab) and **Data Analytics** case studies (RFM, Conversion Funnels, Cohort Retention, Sankey Flows, Market Basket, Pareto ABC).

🔗 **Live Website:** https://aominhtam-portfolio.vercel.app/  
📄 **Public Resume (PDF):** [assets/Ao-Minh-Tam-Resume.pdf](assets/Ao-Minh-Tam-Resume.pdf)  
💼 **LinkedIn:** https://www.linkedin.com/in/ao-minh-tam/  
☕ **Coffee Chat (Cal.com):** https://cal.com/aominhtam  
👤 **GitHub Profile:** https://github.com/AOMINHTAM

---

## 📜 Credentials & Training

Dynamically rendered from `CERTIFICATIONS_DATA` in `script.js` (**23 Verified Credentials**, with issuer filter pills & 6-per-page pagination):

* **Google Professional Certificates & Specializations (Credly / Coursera):**
  * **Google Advanced Data Analytics Professional Certificate (v.2)** (`Google`, Dec 2026 — [Credly](https://www.credly.com/badges/a9af9c8d-f25a-4c7a-8ad6-629b83f2ea93/public_url))
  * **Google Data Analytics Professional Certificate (v.3)** (`Google`, Dec 2026 — [Credly](https://www.credly.com/badges/68e1f325-f29c-4998-be7f-bd7fdf9a663a/public_url))
  * **Google Business Intelligence Professional Certificate (v.2)** (`Google`, Dec 2026 — [Credly](https://www.credly.com/go/zwGdQCRW))
  * **Google Data Analytics Specialization** (`Google`, Dec 2026 — [Coursera](https://www.coursera.org/account/accomplishments/specialization/S9TSGXMAOI4B))
  * Plus **17 Google Course Certificates** (Python, Data Science, BI, Project Management, Digital Marketing & E-commerce, Statistics, Data Analysis & Visualization).
* **dbt Fundamentals — Verified Credential** (`dbt Labs`, Credential ID: `daf3523f-38ca-48fe-9b95-548d6ca7da8d`)
* **AI Career Readiness Training — Certificate of Completion** (`ASEAN Foundation & LinkedIn`, Issued Nov 21, 2026)

---

## 🛠️ Architecture & Features

* **Frontend:** Semantic HTML5, Vanilla CSS3 ("Steel Cobalt & Carbon" theme on a 4px spacing grid with Dark/Light modes, `Plus Jakarta Sans` + `JetBrains Mono` typography, View Transitions circular ripple toggle, `Shift + X` Schema X-Ray blueprint overlay, interactive Event-Driven ELT pipeline flow, and instant page rendering without blocking preloaders), Vanilla ES6+ JavaScript (interactive **Summary / Query profile (SQL)** SQLite WASM console (`sql.js@1.17.0`) in `#about`, FLIP project-filter transitions, true Skill → Project cross-filtering, Vim-style `j`/`k`/`gg`/`G`/`?` keyboard navigation, ScrollSpy `history.replaceState` URL hash syncing, Lightbox gallery navigation, Case Study mini-TOC & read time, progress-ring Back-to-Top, toast feedback, and DevTools `F12` banner + `window.hireTam()`).
* **Bilingual Support (EN / VI):** Dynamic `EN / VI` language switcher in the navbar (`i18n/common.js`, `i18n/home.js`, and 10 page-scoped modules in `i18n/projects/`) persisting preference in `localStorage` across the homepage, Data-flavored `404.html`, and all 10 case studies.
* **Interactive Case Study Widgets:** Built directly into `projects/aws-data-pipeline.html` (an event-driven **CloudOps DLQ Simulator**, dbt-style **Interactive Data Lineage Explorer**, `0–100%` **Before / After Comparison Slider**, and **FinOps & Scale Cost Estimator** `100K → 50M+`) and `projects/product-funnel.html` (a **Sensitivity What-If Funnel Simulator** anchored to verified Maven Fuzzy Factory denominators).
* **HR-First Navigation, Resume & 3D Roadmap:** Streamlined Hero CTAs (`Explore projects`, `Resume (PDF)`, plus utility links `Book a coffee chat` (Cal.com), `Copy email`, `GitHub`, `LinkedIn`), Projects prioritized directly after `About me`, public 1-page PDF resume (`assets/Ao-Minh-Tam-Resume.pdf`), **Education & Activities** (HCMUNRE + AWS First Cloud Journey), and a **Career Roadmap** section featuring interactive 3D flip cards (`3 / 5 / 10 Years`). Displays all **10 Case Studies** (3 DE/AE + 7 DA) with category filtering (`Featured (4)`, `DA`, `DE`) and **4-per-page pagination** (`#project-pagination`), keeping page height compact.
* **Transparent Case Studies:** Every project details its `Dataset & Scope` (source, exact row count, date range, simulated vs. public nature), methodological formulas/denominators, architecture diagrams & live verification results, and explicit separation between observed insights and A/B test hypotheses.
* **Technical SEO, PWA & Analytics:** Configured `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`, `apple-touch-icon.png` (`180×180`), `icon-192.png` / `icon-512.png`, per-page Open Graph (`og:image` + `secure_url` `1200x630` banner) & `canonical` tags, connected `@graph` JSON-LD schemas (`WebSite`, `ProfilePage`, `Person` with `hasCredential`, `CreativeWork`, `BreadcrumbList`), semantic `<main>` + `H1 → H2 → H3` headings, print-ready CSS (`@media print`), explicit `width`/`height` + `loading="lazy"` on diagrams, GA4 (`G-VRB4RENV7J`) across all pages, and a progress-ring Back-to-Top control.
* **Hosting & Deployment:** Continuous Deployment (CI/CD) via Vercel connected to GitHub (`vercel.json` `/index.html` → `/` canonical redirect, asset caching & security headers).

---

## 📂 Project Showcase & Case Studies

| Project | Track & Focus | Dataset & Scale | Stack |
| :--- | :--- | :--- | :--- |
| **[aws-data-pipeline](https://github.com/AOMINHTAM/aws-data-pipeline)** | Data Engineering (`V5.4.0` CloudOps, Star Schema & MetricFlow) | Olist Kaggle (`99,441` orders, `96,096` unique buyers, `112,650` items) | AWS CloudFormation, S3, SQS + DLQ, CloudWatch, SNS, Redshift Serverless, DuckDB ($0), Airflow 3 (`AssetWatcher`), dbt Core + MetricFlow (`161` tests, `36` metrics) |
| **[dbt-snowflake-data-pipeline](https://github.com/AOMINHTAM/dbt-snowflake-data-pipeline)** | Data Engineering (Cloud ELT & Star Schema) | Snowflake TPC-H Sample Data | Snowflake, dbt Core, Apache Airflow (Cosmos), Docker |
| **[olist-dbt-ae-lab](https://github.com/AOMINHTAM/olist-dbt-ae-lab)** | Analytics Engineering Practice Lab (Pure dbt Modeling & Testing) | Olist Kaggle (`99,441` orders, `112,650` items, `96,096` unique buyers, `32,951` products) | dbt Core 1.12, DuckDB 1.11, Incremental `delete+insert`, SCD2 Snapshot, Model Contracts, 3 dbt Unit Tests, 115 Data/Reconciliation Tests, SQLFluff |
| **[customer-rfm-segmentation-analysis](https://github.com/AOMINHTAM/customer-rfm-segmentation-analysis)** | Data Analytics (Customer 360 & RFM) | Simulated E-Commerce (`51,290` line-items / `25,728` orders / `17,415` customers, 2020–2023) | Python, Pandas, NumPy, Squarify, Seaborn |
| **[product-conversion-funnel-analysis](https://github.com/AOMINHTAM/product-conversion-funnel-analysis)** | Data Analytics (Funnel Diagnostics) | Maven Fuzzy Factory (`32,313` orders, `472,871` sessions, 2012–2015) | Python, Pandas, Plotly Funnel, Seaborn |
| **[cohort-retention-analysis](https://github.com/AOMINHTAM/cohort-retention-analysis)** | Data Analytics (Retention Modeling) | Simulated E-Commerce (`51,290` line-items / `17,415` customers, 2020–2023) | Python, Pandas, Cohort Heatmaps |
| **[user-journey-sankey-analysis](https://github.com/AOMINHTAM/user-journey-sankey-analysis)** | Data Analytics (Clickstream Flow DAGs) | Maven Fuzzy Factory (`1,188,124` pageviews, `472,871` sessions, 2012–2015) | Python, Pandas, Plotly (Sankey DAG) |
| **[market-basket-analysis](https://github.com/AOMINHTAM/market-basket-analysis)** | Data Analytics (Apriori Association Rules) | Simulated E-Commerce (`25,728` baskets / `51,290` items, 2020–2023) | Python, mlxtend (Apriori), TransactionEncoder |
| **[abc-inventory-analysis](https://github.com/AOMINHTAM/abc-inventory-analysis)** | Data Analytics (Pareto ABC Profitability) | Simulated E-Commerce (`51,290` line-items / `17,415` customers, 2020–2023) | Python, Pandas, Pareto ABC, IQR Auditing |
| **[pareto-revenue-analysis](https://github.com/AOMINHTAM/pareto-revenue-analysis)** | Data Analytics (Pareto 80/20 Revenue) | Maven Fuzzy Factory (`32,313` orders, 2012–2015) | Python, Pandas, Dual-Axis Pareto |

---

## 🚀 Local Development Setup

```bash
git clone https://github.com/AOMINHTAM/portfolio-data-analytics.git
cd portfolio-data-analytics
python -m http.server 8000
```
