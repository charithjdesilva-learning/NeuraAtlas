import { KnowledgeEdge, KnowledgeNode } from '../types/knowledge';

/**
 * ATLAS 8: BUSINESS INTELLIGENCE & MODERN DATA ANALYTICS (BI)
 * Complete bottom-up architecture from OLTP vs. OLAP, Analytical SQL & Star Schemas
 * through ELT/dbt, Columnar Warehouses, Data Lakehouses, OLAP Slice/Dice, KPIs & Semantic Layers,
 * Visual Storytelling, A/B Testing, Data Governance, and Agentic Text-to-SQL AI BI!
 */
export const BI_NODES: KnowledgeNode[] = [
  {
    id: 'bi-foundations-oltp-olap',
    label: 'BI Foundations: OLTP vs. OLAP',
    shortLabel: 'OLTP vs. OLAP',
    category: 'field',
    domains: ['business-intelligence', 'foundations'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 1993,
    tagline: 'Separating fast live checkout databases (OLTP) from massive strategic analytics (OLAP).',
    puzzleTier: 0,
    prerequisites: [],
    beginnerSummary:
      'Business Intelligence (BI) turns raw daily business records—orders, clicks, shipments, invoices—into clear strategic decisions. Its first golden architectural rule splits databases in two: OLTP (Online Transaction Processing) handles thousands of tiny real-time checkout writes per second without slowing down customers, while OLAP (Online Analytical Processing) scans millions of historical rows at once to answer executive questions like "Which region grew profit fastest this quarter?"',
    analogy:
      'OLTP is the busy grocery store checkout counter scanning one barcode at a time; OLAP is the corporate strategy room analyzing 3 years of receipts across 500 stores to decide what to stock next season.',
    whyItExists:
      'Running giant 5-year revenue aggregation queries directly on a live production checkout database locks tables and crashes customer orders—separating OLAP protects operations and speeds analytics 100×.',
    realWorldExample:
      'E-commerce checkout runs on PostgreSQL (OLTP), while nightly/streaming pipelines sync orders to BigQuery or Snowflake (OLAP) for Power BI, Tableau, and Looker dashboards.',
    technicalSummary:
      'OLTP optimizes low-latency row-oriented ACID point lookups/writes using normalized 3NF schemas and B-Tree indexes. OLAP optimizes high-throughput sequential analytical scans using denormalized Star Schemas and compressed columnar storage.',
    technical: {
      formula: '\\text{OLTP}: O(1)\\text{ row writes (3NF)} \\quad \\text{vs.} \\quad \\text{OLAP}: \\sum_{i=1}^{10^9} \\text{col}[i]\\text{ (Columnar)}',
      formulaCaption: 'Workload split between transactional point updates and analytical column scans',
      complexity: 'OLTP: ms per single row · OLAP: sub-second scan over billions of rows',
      pseudocode: `-- OLTP: fast single customer order write
INSERT INTO orders (id, user_id, total) VALUES (98421, 412, 89.50);

-- OLAP: aggregate 50M rows by region & quarter
SELECT region, quarter, SUM(revenue), AVG(margin)
FROM fact_sales GROUP BY 1, 2;`,
      keyProperties: [
        'Protects customer-facing production apps from heavy analytical queries',
        'Matches storage layout (row vs. column) to the exact access pattern',
        'Forms the foundational backbone of every modern BI & data stack',
      ],
      limitations: [
        'Requires reliable data replication/sync (CDC / ELT) so analytics stays fresh',
      ],
    },
    history: [
      { year: 1958, title: 'Hans Peter Luhn Coins "Business Intelligence"', detail: 'Published the seminal IBM Journal paper defining automated intelligence for decisions.' },
      { year: 1993, title: 'E. F. Codd Defines OLAP', detail: 'Formally distinguished multi-dimensional OLAP analysis from transactional OLTP.' },
    ],
    quiz: {
      prompt: 'Why shouldn’t an analyst run a 5-year revenue summary query directly on a live e-commerce OLTP checkout database?',
      options: [
        'OLTP databases cannot store numbers',
        'Heavy full-table analytical scans consume CPU/IO and can slow down or block live customer orders',
        'SQL does not support SUM() on OLTP databases',
        'OLAP databases only store text',
      ],
      correctIndex: 1,
      explanation: 'Separating OLAP analytics onto dedicated columnar warehouses protects live customer transactions while accelerating multi-million-row aggregations.',
    },
    learningObjectives: [
      'Contrast OLTP transactional workloads against OLAP analytical workloads',
      'Explain why separating storage & compute protects live applications',
    ],
  },

  {
    id: 'bi-relational-sql',
    label: 'Relational Databases & Analytical SQL',
    shortLabel: 'Analytical SQL',
    category: 'concept',
    domains: ['business-intelligence', 'dsa'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 1970,
    tagline: 'The universal language of BI: Joins, CTEs, GROUP BY & Window Functions.',
    puzzleTier: 0,
    prerequisites: ['bi-foundations-oltp-olap'],
    beginnerSummary:
      'SQL (Structured Query Language) is the universal superpower of Business Intelligence—declaratively stating WHAT answer you want while the query optimizer figures out HOW to fetch it using B+ Tree indexes and Hash Joins! Beyond basic SELECT and JOIN, Analytical SQL unlocks CTEs (clean readable steps) and Window Functions (OVER PARTITION BY) to calculate running totals, 7-day moving averages, top-3 products per region, and year-over-year growth in a single elegant query.',
    analogy:
      'Basic GROUP BY collapses rows into one summary number per bucket; a Window Function lets each row peek sideways at its neighbors (like yesterday’s sales or rank within its region) without losing row detail!',
    whyItExists:
      'Every BI tool—Power BI, Tableau, Looker, Snowflake, BigQuery, DuckDB, and Spark—speaks SQL underneath.',
    realWorldExample:
      'Computing 30-day rolling revenue, customer lifetime value (LTV), and month-over-month churn rate cleanly inside a data warehouse.',
    technicalSummary:
      'Grounded in E. F. Codd’s relational algebra (selection σ, projection π, join ⋈, aggregation γ). Cost-based optimizers translate SQL into physical plans combining B+ Tree index scans, Hash Joins O(n+m), Sort-Merge Joins, and partitioned window frames.',
    technical: {
      formula: '\\pi_{\\text{region}, \\text{rev}}(\\sigma_{\\text{yr}=2025}(\\text{FactSales} \\bowtie \\text{DimStore}))',
      formulaCaption: 'Relational algebra behind an analytical filter, join, and projection',
      complexity: 'Hash Join: O(n + m) · Indexed Lookup: O(log n)',
      pseudocode: `WITH regional_sales AS (
  SELECT region, month, SUM(revenue) AS rev
  FROM fact_sales GROUP BY 1, 2
)
SELECT region, month, rev,
       LAG(rev) OVER (PARTITION BY region ORDER BY month) AS prev_mo,
       SUM(rev) OVER (PARTITION BY region ORDER BY month) AS ytd_rev
FROM regional_sales;`,
      keyProperties: [
        'Declarative: specify business logic once; optimizer picks Hash vs. Merge Join',
        'Window functions (ROW_NUMBER, LAG, LEAD, SUM OVER) solve complex ranking & time-series cleanly',
        'CTEs structure multi-step transformations for readability and peer review',
      ],
      limitations: [
        'Poorly written cross-joins or unpartitioned scans can explode cloud query bills',
      ],
    },
    history: [
      { year: 1970, title: 'E. F. Codd Relational Model', detail: 'Proposed storing data as mathematically clean tables (relations).' },
      { year: 1974, title: 'Chamberlin & Boyce Design SEQUEL / SQL', detail: 'Built the first SQL engine at IBM System R.' },
      { year: 2003, title: 'SQL:2003 Standardizes Window Functions', detail: 'Transformed SQL into a powerhouse for analytical BI.' },
    ],
    quiz: {
      prompt: 'What is the key advantage of an Analytical SQL Window Function (e.g., LAG() OVER (...)) compared to a plain GROUP BY?',
      options: [
        'It deletes duplicate tables automatically',
        'It calculates running totals, ranks, or prior-period comparisons while keeping individual rows intact',
        'It removes the need for a database',
        'It only works on 10 rows or fewer',
      ],
      correctIndex: 1,
      explanation: 'GROUP BY collapses rows into one row per group, whereas Window Functions compute cross-row metrics (like YoY change or rank) alongside every row!',
    },
  },

  {
    id: 'bi-dimensional-star-schema',
    label: 'Dimensional Modeling: Star & Snowflake Schemas',
    shortLabel: 'Star Schema',
    category: 'architecture',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 1996,
    tagline: 'Kimball’s clean hub-and-spoke design: Fact events at the center, Dimensions around the rim.',
    puzzleTier: 1,
    prerequisites: ['bi-relational-sql'],
    beginnerSummary:
      'Production apps scatter data across 200 tangled tables so updates stay tidy—which is a nightmare for business analysts! Ralph Kimball’s Star Schema reshapes data into one crystal-clear picture: a central Fact Table storing measurable business events (Revenue, Quantity, Discount per sale), surrounded like points of a star by descriptive Dimension Tables (Dim_Customer, Dim_Product, Dim_Date, Dim_Store). Even better, Slowly Changing Dimensions (SCD Type 2) preserve history when a customer moves cities!',
    analogy:
      'A Fact Table is the bank ledger recording every dollar; Dimension Tables are the neatly labeled folders explaining WHO bought, WHAT they bought, WHERE, and WHEN.',
    whyItExists:
      'Makes BI queries drastically simpler (1-hop joins instead of 15-table tangles), prevents double-counting bugs, and lets Power BI / Tableau slice dashboards instantaneously.',
    realWorldExample:
      'Power BI’s VertiPaq engine and enterprise retail data marts are explicitly engineered to fly on Kimball Star Schemas.',
    technicalSummary:
      'Separates additive/semi-additive numerical facts at an explicit grain from denormalized, surrogate-keyed dimension tables. Snowflake schemas further normalize dimensions at the cost of extra joins. SCD Type 2 tracks attribute history via effective_from / effective_to / is_current columns.',
    technical: {
      formula: '\\text{FactSales}(\\underline{\\text{date\\_sk}}, \\underline{\\text{prod\\_sk}}, \\underline{\\text{store\\_sk}}, \\text{rev}, \\text{cost})',
      formulaCaption: 'Surrogate-keyed Fact table grain joined to descriptive Dimension tables',
      complexity: '1-hop star join between central Fact & small cached Dimensions',
      pseudocode: `-- Clean 1-hop Kimball Star Schema Query:
SELECT d.quarter, p.category, s.region,
       SUM(f.revenue) AS total_rev,
       SUM(f.revenue - f.cost) AS gross_profit
FROM fact_sales f
JOIN dim_date d    ON f.date_sk = d.date_sk
JOIN dim_product p ON f.prod_sk = p.prod_sk
JOIN dim_store s   ON f.store_sk = s.store_sk
GROUP BY 1, 2, 3;`,
      keyProperties: [
        'Explicit Grain declaration prevents fan-out & accidental metric double-counting',
        'Conformed Dimensions (shared Dim_Date / Dim_Customer) let Sales and Support data combine cleanly',
        'SCD Type 2 preserves historical accuracy when customer tiers or store regions change',
      ],
      limitations: [
        'Requires upfront modeling discipline and ETL/ELT pipeline maintenance',
      ],
    },
    history: [
      { year: 1996, title: 'Ralph Kimball — The Data Warehouse Toolkit', detail: 'Popularized Star Schema dimensional modeling worldwide.' },
      { year: 1992, title: 'Bill Inmon — Corporate Information Factory', detail: 'Championed normalized Enterprise Data Warehouses feeding departmental data marts.' },
    ],
    quiz: {
      prompt: 'In a retail Star Schema, which table holds measurable numeric events like `sale_amount` and `units_sold`, and which holds descriptive attributes like `product_category` and `store_city`?',
      options: [
        'Dimensions hold sales dollars; Facts hold city names',
        'The central Fact Table holds measurable events; surrounding Dimension Tables hold descriptive context',
        'Everything is concatenated into a single text column',
        'Star schemas only allow 2 columns',
      ],
      correctIndex: 1,
      explanation: 'Fact tables store quantitative business measurements at a clear grain; Dimension tables provide the who/what/where/when slicing context!',
    },
  },

  {
    id: 'bi-etl-elt-pipelines',
    label: 'ETL, Modern ELT & Transformation (dbt)',
    shortLabel: 'ETL / ELT & dbt',
    category: 'architecture',
    domains: ['business-intelligence', 'dsa'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2016,
    tagline: 'From fragile external scripts to version-controlled SQL DAG pipelines inside cloud warehouses.',
    puzzleTier: 1,
    prerequisites: ['bi-dimensional-star-schema'],
    beginnerSummary:
      'Raw operational data is messy—missing dates, duplicate customers, mismatched currencies. Historically, teams ran ETL (Extract → Transform on a slow separate server → Load). With cheap, elastic cloud warehouses, the industry flipped to Modern ELT: Extract raw data cleanly, Load it straight into the warehouse first, and Transform it inside the warehouse using version-controlled SQL DAGs (like dbt) complete with automated unit tests, documentation, and lineage graphs!',
    analogy:
      'Old ETL was chopping and cooking all vegetables in a tiny moving delivery van before arriving at the restaurant; Modern ELT delivers fresh raw ingredients straight into a huge industrial kitchen where chefs transform them transparently!',
    whyItExists:
      'Loading raw data first means if a business definition changes tomorrow, you never lose history—you simply update one SQL model and re-run the DAG cleanly.',
    realWorldExample:
      'Fivetran / Airbyte ingests Stripe, Salesforce, and Postgres tables into Snowflake/BigQuery, while dbt + Airflow orchestrate tested SQL models in Topological DAG order.',
    technicalSummary:
      'ELT leverages massively parallel warehouse compute for set-based SQL transformations, incremental merge strategies, automated data-quality assertions (not_null, unique, accepted_values, referential integrity), and Directed Acyclic Graph (DAG) dependency scheduling.',
    technical: {
      formula: '\\text{Raw Sources} \\xrightarrow{\\text{Extract+Load}} \\text{Staging} \\xrightarrow{\\text{DAG SQL (dbt)}} \\text{Marts}',
      formulaCaption: 'Modern ELT pipeline executing SQL models in topological DAG order',
      complexity: 'Incremental MERGE updates only changed partitions → O(Δ rows)',
      pseudocode: `-- dbt incremental model (models/marts/fact_orders.sql)
SELECT order_id, customer_id, amount_usd, updated_at
FROM {{ ref('stg_stripe_orders') }}
{% if is_incremental() %}
  WHERE updated_at > (SELECT MAX(updated_at) FROM {{ this }})
{% endif %}`,
      keyProperties: [
        'Preserves raw immutable landing data for instant replay & auditing',
        'Brings software engineering rigor (Git, CI/CD, automated tests) to analytics',
        'DAG topological execution runs independent SQL models in parallel',
      ],
      limitations: [
        'PII/sensitive fields may still require pre-load masking (EtLT) for compliance',
      ],
    },
    history: [
      { year: 1995, title: 'Classic GUI ETL Tools (Informatica)', detail: 'Transformed data on dedicated middle-tier servers before loading costly warehouses.' },
      { year: 2016, title: 'dbt Launches Analytics Engineering', detail: 'Turned in-warehouse SQL models into tested, Git-versioned DAGs.' },
    ],
    quiz: {
      prompt: 'What is the biggest practical benefit of Modern ELT (Load raw first, then Transform in SQL) over traditional ETL?',
      options: [
        'You never need to clean messy data',
        'Raw data is safely preserved in the warehouse so you can adjust business logic and re-run transformations anytime',
        'It eliminates SQL completely',
        'It only runs on spreadsheets',
      ],
      correctIndex: 1,
      explanation: 'Keeping an immutable raw copy lets analytics engineers fix bugs or refine KPI definitions and rebuild downstream marts cleanly without re-extracting source systems!',
    },
  },

  {
    id: 'bi-columnar-warehouses',
    label: 'Columnar Storage, Parquet & Cloud Warehouses',
    shortLabel: 'Columnar & Parquet',
    category: 'architecture',
    domains: ['business-intelligence', 'dsa'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2012,
    tagline: 'Why storing data column-by-column makes billion-row BI queries 50× faster and 10× smaller.',
    puzzleTier: 2,
    prerequisites: ['bi-foundations-oltp-olap', 'bi-etl-elt-pipelines'],
    beginnerSummary:
      'Suppose a table has 100 columns and 100 million rows, and your dashboard asks for `SUM(revenue)`! A traditional row-based database has to drag all 100 columns off disk just to read 1 number. A Columnar store (Apache Parquet, BigQuery, Snowflake, DuckDB) packs every column together into contiguous arrays! The engine reads ONLY the `revenue` column (99% less disk I/O!), compresses repeated country names with 10× dictionary/run-length encoding, and sums values in parallel using CPU SIMD vectors!',
    analogy:
      'Row storage is flipping through 10,000 full employee dossiers just to add up salaries; Columnar storage puts all 10,000 salaries on one compact sheet you can sum in a blink!',
    whyItExists:
      'Separating elastic cloud compute from compressed columnar storage is what made interactive sub-second BI over terabytes affordable for every company.',
    realWorldExample:
      'BigQuery (Capacitor), Snowflake (micro-partitions), Amazon Redshift, ClickHouse, and embedded DuckDB on laptops all fly because of columnar vectorized execution.',
    technicalSummary:
      'Stores homogeneous column values contiguously in row groups / micro-partitions with min/max Zone Maps (enabling partition pruning to skip 95%+ of blocks), dictionary + RLE + delta compression, and SIMD vectorized batch processing.',
    technical: {
      formula: '\\text{I/O Saved} = 1 - \\frac{k_{\\text{used columns}}}{K_{\\text{total columns}}} \\times \\text{ZoneMapPruning}',
      formulaCaption: 'Column pruning + min/max micro-partition skipping eliminate ~95%+ of disk reads',
      complexity: 'Vectorized SIMD column scan + O(1) metadata block skipping',
      pseudocode: `// Row Group Metadata (Parquet Zone Map):
// Block #1: date in [2024-01..2024-03] -> SKIP!
// Block #4: date in [2025-01..2025-03] -> READ ONLY col('revenue')!`,
      keyProperties: [
        'Reads only referenced columns (projection pushdown)',
        'Homogeneous column types compress 5×–15× via RLE & dictionary encoding',
        'Decoupled storage & compute lets warehouses scale up for Monday morning dashboards and auto-suspend at night',
      ],
      limitations: [
        'Slow for frequent single-row random UPDATE/DELETE mutations (use OLTP for those!)',
      ],
    },
    history: [
      { year: 2005, title: 'C-Store (Stonebraker et al.)', detail: 'Proved column-oriented databases crush row stores on analytical workloads.' },
      { year: 2012, title: 'BigQuery, Redshift & Apache Parquet', detail: 'Brought serverless/cloud columnar warehousing and open Parquet files mainstream.' },
    ],
    quiz: {
      prompt: 'Why does a query selecting 2 columns out of a 100-column table run dramatically faster on Apache Parquet / Snowflake than on a row-oriented database?',
      options: [
        'Parquet ignores WHERE filters',
        'Columnar storage reads only those 2 compressed column chunks and skips the other 98 columns completely',
        'Row databases cannot store more than 10 columns',
        'Parquet deletes the other 98 columns permanently',
      ],
      correctIndex: 1,
      explanation: 'Column pruning + high compression of identical data types slashes I/O by orders of magnitude while feeding CPU SIMD vector lanes cleanly!',
    },
  },

  {
    id: 'bi-data-lakehouse',
    label: 'Data Lakehouse & Medallion Architecture',
    shortLabel: 'Data Lakehouse',
    category: 'architecture',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2020,
    tagline: 'Uniting cheap open object storage (Parquet/Iceberg) with full ACID warehouse reliability.',
    puzzleTier: 2,
    prerequisites: ['bi-columnar-warehouses', 'bi-etl-elt-pipelines'],
    beginnerSummary:
      'For a decade, companies split their data across TWO expensive silos: structured tables in a Data Warehouse (for BI dashboards) and raw logs/images/text in a Data Lake (for Machine Learning)—often turning unmanaged lakes into "data swamps." The Data Lakehouse fuses both into ONE open platform: store open Parquet files on cheap cloud object storage, add an open ACID metadata transaction log (Apache Iceberg or Delta Lake) for Time Travel and schema enforcement, and organize data cleanly in Medallion tiers: Bronze (raw) → Silver (cleaned) → Gold (BI-ready Star Schemas)!',
    analogy:
      'A Data Lakehouse is a well-organized museum archive: Bronze = untouched incoming crates, Silver = cataloged & cleaned artifacts, Gold = curated public exhibits ready for both executives (BI) and AI researchers!',
    whyItExists:
      'Eliminates costly duplicate storage and vendor lock-in while serving BOTH sub-second BI dashboards AND massive ML/AI training from the exact same governed open tables.',
    realWorldExample:
      'Apache Iceberg, Delta Lake, Databricks Lakehouse, Snowflake Iceberg Tables, and Microsoft Fabric OneLake.',
    technicalSummary:
      'Open table formats (Iceberg/Delta/Hudi) layer atomic snapshot manifests, optimistic concurrency ACID transactions, schema evolution, partition evolution, and time-travel queries directly over immutable Parquet/ORC object storage.',
    technical: {
      formula: '\\text{Bronze (Raw)} \\to \\text{Silver (Conformed)} \\to \\text{Gold (Star KPIs + ML Features)}',
      formulaCaption: 'Medallion progression over open ACID Iceberg / Delta Parquet tables',
      complexity: 'Zero-copy multi-engine reads (Spark, DuckDB, Trino, Snowflake, PyTorch)',
      pseudocode: `-- Apache Iceberg / Delta Time-Travel Audit Query:
SELECT region, SUM(revenue)
FROM gold.fact_sales VERSION AS OF '2025-03-01T00:00:00Z'
GROUP BY region;`,
      keyProperties: [
        'ACID transactions prevent half-written dirty dashboard reads',
        'Open Parquet/Iceberg format lets any engine (BI SQL or Python ML) read without vendor lock-in',
        'Time Travel enables instant rollback and exact audit reproducibility',
      ],
      limitations: [
        'Requires regular table compaction & vacuuming to avoid the "small files problem"',
      ],
    },
    history: [
      { year: 2011, title: 'Hadoop & S3 Data Lakes', detail: 'Cheap raw storage, but lacked ACID guarantees and fast BI concurrency.' },
      { year: 2020, title: 'Open Lakehouse (Delta Lake & Apache Iceberg)', detail: 'Added full ACID warehouse capabilities directly over open cloud object storage.' },
    ],
    quiz: {
      prompt: 'In Medallion Lakehouse architecture, which layer serves clean, business-ready Star Schemas and KPIs directly to BI dashboards?',
      options: ['Bronze (raw landing)', 'Silver (deduplicated staging)', 'Gold (curated business-level marts & KPIs)', 'Temporary cache files'],
      correctIndex: 2,
      explanation: 'Bronze keeps untouched raw data, Silver cleans & conforms entities, and Gold delivers governed business-level marts ready for BI & executive reporting!',
    },
  },

  {
    id: 'bi-olap-cubes-slice-dice',
    label: 'OLAP Analysis: Roll-Up, Drill-Down, Slice & Dice',
    shortLabel: 'OLAP Slice & Dice',
    category: 'algorithm',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 1993,
    tagline: 'Interactive multi-dimensional exploration — with a live interactive OLAP & KPI Lab!',
    puzzleTier: 2,
    prerequisites: ['bi-dimensional-star-schema'],
    interactiveLab: 'bi-kpi-olap-lab',
    beginnerSummary:
      'Think of your business numbers as a 3D Rubik’s Cube whose axes are Time × Region × Product! OLAP lets decision-makers twist and explore that cube in real time using four intuitive moves: Roll-Up zooms out (Daily → Quarterly → Annual), Drill-Down zooms in (Region → City → Store) to hunt down WHY sales dipped, Slice locks one dimension (show ONLY Europe), and Dice filters multiple dimensions at once (Europe + APAC for Q3–Q4 Cloud Products)!',
    analogy:
      'Like Google Earth for business numbers: zoom out to see global revenue (Roll-Up), zoom straight into one underperforming store (Drill-Down), or turn on a single filter layer (Slice).',
    whyItExists:
      'Top-line averages hide critical problems—interactive Drill-Down & Slice-and-Dice expose the exact product, region, or quarter driving a profit swing in seconds.',
    realWorldExample:
      'Excel PivotTables, Power BI cross-filtering, Tableau drill-downs, and SQL GROUP BY CUBE / ROLLUP extensions.',
    technicalSummary:
      'Formalized by Jim Gray’s CUBE operator generating all 2ᵈ dimensional aggregation combinations. Modern BI replaces rigid precomputed MOLAP cubes with in-memory columnar engines (VertiPaq, DuckDB) and materialized aggregate tables (ROLAP/HOLAP).',
    technical: {
      formula: '\\text{GROUP BY CUBE}(d_1, d_2, \\dots, d_k) \\implies 2^k \\text{ aggregation cuboids}',
      formulaCaption: 'Jim Gray’s Data Cube operator computing every hierarchy subtotal cleanly',
      complexity: 'Pre-aggregated / columnar rollup: sub-second interactive slicing',
      pseudocode: `-- SQL Multi-Dimensional ROLLUP (Region -> Product -> Grand Total):
SELECT region, product_line,
       SUM(revenue) AS rev,
       ROUND(100.0 * SUM(profit) / SUM(revenue), 1) AS margin_pct
FROM gold_sales
GROUP BY ROLLUP (region, product_line);`,
      keyProperties: [
        'Roll-Up aggregates upward along hierarchies; Drill-Down exposes root-cause detail',
        'Slice fixes one dimension; Dice creates a sub-cube across multiple ranges',
        'Pivot rotates axes so executives compare trends side-by-side effortlessly',
      ],
      limitations: [
        'Precomputing all 2ᵈ cuboids explodes exponentially with high-cardinality dimensions (use columnar on-the-fly aggregation + targeted rollups)',
      ],
    },
    history: [
      { year: 1993, title: 'Codd’s 12 OLAP Rules', detail: 'Defined multi-dimensional interactive analysis for business intelligence.' },
      { year: 1997, title: 'Jim Gray et al. — Data Cube Paper', detail: 'Added CUBE and ROLLUP operators into the SQL standard.' },
    ],
    quiz: {
      prompt: 'Total company revenue looks flat, so you click "Europe" to zoom from Region → Country → City to find where sales fell. Which OLAP operation is that?',
      options: ['Roll-Up', 'Drill-Down', 'Encryption', 'Normalization'],
      correctIndex: 1,
      explanation: 'Moving down a hierarchy from coarse summary (Region) to fine detail (Country → City) to diagnose root causes is classic OLAP Drill-Down!',
    },
  },

  {
    id: 'bi-kpi-metrics-semantic',
    label: 'KPI Design, North-Star Metrics & Semantic Layer',
    shortLabel: 'KPIs & Semantic Layer',
    category: 'concept',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2021,
    tagline: 'One governed definition of "Active Customer" & "Gross Margin" across every dashboard and AI.',
    puzzleTier: 2,
    prerequisites: ['bi-etl-elt-pipelines', 'bi-olap-cubes-slice-dice'],
    beginnerSummary:
      'Every company has lived through the dreaded boardroom clash: Finance says Q3 Revenue was $14.2M, Sales says $15.1M, and Marketing shows $13.8M—because each dashboard invented its own hidden SQL formula! A Semantic Layer (LookML, dbt MetricFlow, Cube, Power BI Semantic Models) solves this forever by defining every KPI ONCE in version-controlled code—pairing one crisp North-Star Metric with guardrail metrics (so boosting short-term revenue doesn’t secretly destroy retention!) and avoiding "vanity metrics" like cumulative signups.',
    analogy:
      'A Semantic Layer is the company’s official dictionary: whether Power BI, Excel, Slack, or an AI Analyst asks for "Net Revenue Retention," every single one gets the exact same governed formula.',
    whyItExists:
      'Trust is the currency of BI—if two dashboards disagree on the same metric, executives stop trusting data entirely. It is also the #1 prerequisite for accurate AI Text-to-SQL!',
    realWorldExample:
      'Defining Gross Margin %, Net Dollar Retention (NDR), CAC Payback, and Daily Active Users once in LookML / dbt Semantic Layer and serving them everywhere.',
    technicalSummary:
      'Abstracts physical tables, join paths, metric aggregations, time-grain calendars, and row-level security into a centralized declarative metadata layer exposed via SQL, GraphQL, BI connectors, and LLM tool APIs.',
    technical: {
      formula: '\\text{NDR} = \\frac{\\text{ARR}_0 + \\text{Expansion} - \\text{Contraction} - \\text{Churn}}{\\text{ARR}_0}',
      formulaCaption: 'Example governed SaaS metric defined once in the Semantic Layer',
      complexity: 'O(1) single canonical definition → 0 conflicting dashboard formulas',
      pseudocode: `# Declarative Semantic Metric (MetricFlow / LookML style)
metric:
  name: gross_margin_pct
  type: ratio
  numerator: gross_profit
  denominator: net_revenue  # excludes refunds & tax consistently!`,
      keyProperties: [
        'Eliminates metric drift across teams, spreadsheets, and BI tools',
        'Separates actionable Leading/North-Star KPIs from misleading Vanity Metrics',
        'Gives AI BI copilots exact verified join & formula metadata so LLMs stop hallucinating SQL',
      ],
      limitations: [
        'Requires cross-team organizational agreement on canonical business definitions',
      ],
    },
    history: [
      { year: 1992, title: 'Kaplan & Norton Balanced Scorecard', detail: 'Linked financial KPIs with customer, operational, and learning metrics.' },
      { year: 2012, title: 'Looker Introduces Git-Backed LookML', detail: 'Pioneered modern code-defined semantic modeling.' },
      { year: 2022, title: 'Headless Semantic Layers (dbt MetricFlow / Cube)', detail: 'Decoupled governed metrics so every BI tool & AI agent shares one truth.' },
    ],
    quiz: {
      prompt: 'Why is "Total Cumulative App Downloads Since 2020" usually considered a Vanity Metric compared to "30-Day Retained Active Users"?',
      options: [
        'Downloads can only go up over time even if every single user abandons the app after 1 minute!',
        'Downloads cannot be stored in SQL',
        'Retained users is always a larger number',
        'Charts cannot plot cumulative numbers',
      ],
      correctIndex: 0,
      explanation: 'Cumulative totals always climb and mask real churn; actionable KPIs like 30-day retention directly measure ongoing customer value and respond to product improvements!',
    },
  },

  {
    id: 'bi-data-visualization-dashboards',
    label: 'Executive Dashboards & Visual Storytelling',
    shortLabel: 'Dashboards & Viz',
    category: 'concept',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 1983,
    tagline: 'Turning tables of numbers into instant insight via preattentive sight & high data-ink clarity.',
    puzzleTier: 3,
    prerequisites: ['bi-kpi-metrics-semantic'],
    beginnerSummary:
      'Human brains spot a tall red bar or a sudden dip in a line chart in 200 milliseconds—100× faster than reading a 200-cell spreadsheet! Great BI visualization follows Edward Tufte’s high Data-Ink Ratio (strip 3D pie charts, heavy gridlines, and rainbow clutter), uses preattentive color highlights ONLY for what needs action, starts bar charts honestly at zero, and structures every executive dashboard top-down: Headline KPIs (5-second pulse) → Trend & Breakdown charts → Interactive Drill-Down detail!',
    analogy:
      'An executive dashboard is an airplane cockpit, not an engineering textbook: you need altitude, speed, and a single amber warning light—not 400 tiny blinking dials!',
    whyItExists:
      'Even the world’s cleanest data warehouse creates zero business value if cluttered or misleading charts confuse decision-makers.',
    realWorldExample:
      'Choosing line charts for time trends, sorted horizontal bars for category rankings, scatter plots for correlations, and bullet charts for actual-vs-target KPIs.',
    technicalSummary:
      'Applies Cleveland & McGill’s perceptual accuracy hierarchy (position along common scale > length > angle/area > color hue), Tufte’s data-ink ratio, colorblind-safe palettes (Okabe–Ito / Viridis), and progressive disclosure dashboard hierarchy.',
    technical: {
      formula: '\\text{Data-Ink Ratio} = \\frac{\\text{Ink displaying actual data}}{\\text{Total ink on the chart}} \\to \\text{Maximize}',
      formulaCaption: 'Edward Tufte’s core principle for uncluttered, high-clarity visual analytics',
      complexity: '5-second glance test: KPIs → Comparisons → Drill-down exceptions',
      pseudocode: `// Visual Encoding Rule of Thumb:
// Time Series      -> Line Chart (never pie!)
// Category Compare -> Sorted Bar Chart (zero baseline!)
// Two Measures     -> Scatter Plot (spot outliers)
// Goal Progress    -> Bullet / Progress Gauge`,
      keyProperties: [
        'Position & length decode far more accurately than pie angles or 3D bubbles',
        'Accessible colorblind-safe palettes + calm contrast prevent visual fatigue',
        'Every chart title should state the insight or decision, not just raw column names',
      ],
      limitations: [
        'Truncated Y-axes on bar charts or dual-axis tricks can visually distort reality',
      ],
    },
    history: [
      { year: 1786, title: 'William Playfair Invents Bar & Line Charts', detail: 'Created modern statistical graphics in The Commercial and Political Atlas.' },
      { year: 1983, title: 'Edward Tufte — Visual Display of Quantitative Information', detail: 'Established timeless principles of clarity, integrity, and data-ink ratio.' },
    ],
    quiz: {
      prompt: 'According to perceptual research (Cleveland & McGill), why do sorted Bar Charts outperform 3D Pie Charts for comparing 8 regional sales figures?',
      options: [
        'Pie charts cannot show percentages',
        'Human eyes compare lengths along a shared baseline far more accurately than tilted 3D angles and areas',
        'Bar charts use fewer database rows',
        '3D pie charts only work on mobile',
      ],
      correctIndex: 1,
      explanation: 'Position/length along a common zero baseline is the most accurate human visual channel, while 3D perspective warps slice areas and hides real differences!',
    },
  },

  {
    id: 'bi-ab-testing-causal',
    label: 'A/B Testing, Cohorts & Causal Inference',
    shortLabel: 'A/B Testing & Cohorts',
    category: 'algorithm',
    domains: ['business-intelligence', 'machine-learning'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2007,
    tagline: 'Moving from "what happened?" to proving WHAT CAUSED IT with randomized experiments.',
    puzzleTier: 3,
    prerequisites: ['bi-kpi-metrics-semantic', 'bi-data-visualization-dashboards'],
    beginnerSummary:
      'Dashboards show correlations—for example, users who watch a tutorial video buy 3× more. Did the video CAUSE them to buy, or were motivated buyers simply more likely to watch videos? A/B Testing solves causality by randomly splitting users into Control (A) vs. Treatment (B) and testing statistical significance (p-value, confidence interval, sample size power). Meanwhile, Cohort Retention grids track each signup month separately so explosive new signups never hide silent customer churn, and watch out for Simpson’s Paradox!',
    analogy:
      'Comparing two fertilizers on two randomly split halves of the exact same sunlit field proves which fertilizer truly grows taller crops—not just which field had better rain!',
    whyItExists:
      'Prevents companies from celebrating false coincidences and proves which product, pricing, or marketing change genuinely moves profit.',
    realWorldExample:
      'Netflix, Airbnb, Booking.com, and Amazon run thousands of controlled A/B experiments yearly—and cohort heatmaps track SaaS retention from Month 0 to Month 12.',
    technicalSummary:
      'Randomized controlled experiments estimate Average Treatment Effect (ATE = E[Y|T=1] − E[Y|T=0]) using two-sample t/z-tests, power analysis (1 − β ≥ 0.8), SRM (Sample Ratio Mismatch) checks, CUPED variance reduction, and quasi-experimental Difference-in-Differences when randomization is impossible.',
    technical: {
      formula: 'z = \\frac{\\hat{p}_B - \\hat{p}_A}{\\sqrt{\\hat{p}(1-\\hat{p})\\left(\\frac{1}{n_A}+\\frac{1}{n_B}\\right)}}, \\quad n \\approx \\frac{16\\sigma^2}{\\delta^2}',
      formulaCaption: 'Two-proportion A/B test z-statistic and sample size rule for 80% statistical power',
      complexity: 'Check SRM + pre-set sample size before peeking to avoid false positives!',
      pseudocode: `// A/B Experiment Guardrails:
// 1. Define primary KPI + guardrail (e.g., conversion + latency)
// 2. Compute required sample size n BEFORE launch (avoid peeking!)
// 3. Verify 50/50 Sample Ratio Mismatch (SRM)
// 4. Report Lift % + 95% Confidence Interval (not just p < 0.05!)`,
      keyProperties: [
        'Randomization eliminates hidden confounding variables',
        'Cohort analysis separates acquisition spikes from true long-term retention',
        'Checking segments exposes Simpson’s Paradox (where a trend reverses when ungrouped!)',
      ],
      limitations: [
        'Peeking early and stopping as soon as p < 0.05 inflates false positives from 5% to 25%+',
        'Network effects (social/marketplace) can leak treatment between A and B',
      ],
    },
    history: [
      { year: 1925, title: 'Ronald Fisher — Randomized Experiments', detail: 'Established statistical hypothesis testing and randomized experimental design.' },
      { year: 2007, title: 'Ron Kohavi — Controlled Experiments on the Web', detail: 'Standardized trustworthy large-scale online A/B experimentation at Amazon & Microsoft.' },
    ],
    quiz: {
      prompt: 'Why is stopping an A/B test early the very first morning it hits p < 0.05 a dangerous analytics mistake?',
      options: [
        'Databases charge extra for short tests',
        'Repeatedly peeking at noisy random fluctuations dramatically inflates false-positive rates (seeing fake "wins")',
        'Control groups cannot run in the morning',
        'p < 0.05 means the test failed',
      ],
      correctIndex: 1,
      explanation: 'Pre-committing to your required sample size (or using sequential testing bounds) prevents false alarms caused by early random noise and weekday/weekend cycles!',
    },
  },

  {
    id: 'bi-data-governance-quality',
    label: 'Data Governance, Lineage & Observability',
    shortLabel: 'Governance & Quality',
    category: 'concept',
    domains: ['business-intelligence', 'ai-safety'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2018,
    tagline: 'Keeping data trustworthy, compliant, fresh, and traceable from raw source to board deck.',
    puzzleTier: 3,
    prerequisites: ['bi-etl-elt-pipelines', 'bi-data-lakehouse'],
    beginnerSummary:
      'What happens when an engineer quietly renames a column from `price_usd` to `price_cents` and Monday’s CEO revenue dashboard suddenly jumps 100×? Data Governance & Observability stops silent data disasters! Automated monitors watch 5 pillars—Freshness, Volume, Schema Drift, Distribution Anomalies, and Column-Level Lineage (tracing every chart back to its raw source)—while Row-Level Security (RBAC) and PII Masking keep GDPR/HIPAA customer privacy locked down.',
    analogy:
      'Data Governance is the water-treatment plant and pipeline pressure gauges: ensuring every glass of water (dashboard metric) is clean, fresh, safe, and traceable to its spring.',
    whyItExists:
      'Garbage-In, Garbage-Out kills both BI trust and AI accuracy—automated Data Contracts & Observability catch broken pipelines before executives see wrong numbers.',
    realWorldExample:
      'Row-Level Security so regional managers only see their own territory, automated freshness alerts on dbt/Monte Carlo/Great Expectations, and GDPR PII tokenization.',
    technicalSummary:
      'Combines column-level lineage graphs, schema Data Contracts between producers & consumers, automated anomaly detection across freshness/volume/null-rate SLAs, and fine-grained RBAC/ABAC policy tags.',
    technical: {
      formula: '\\text{Trustworthy BI} = \\text{Freshness} \\cap \\text{Schema Contract} \\cap \\text{Lineage} \\cap \\text{RBAC/PII}',
      formulaCaption: 'Four operational pillars safeguarding enterprise analytics & AI readiness',
      complexity: 'Automated O(1) metadata & row-count assertions on every pipeline run',
      pseudocode: `# Automated Data Contract & Quality Checks (dbt / YAML):
columns:
  - name: order_id
    tests: [unique, not_null]
  - name: net_revenue_usd
    tests: [not_null, {accepted_range: {min: 0, max: 10000000}}]`,
      keyProperties: [
        'Column-level lineage answers "which dashboards break if I change this column?" instantly',
        'Row-Level Security enforces least-privilege access without duplicating dashboards',
        'Data Contracts shift quality checks upstream to the producing engineering team',
      ],
      limitations: [
        'Overly rigid bureaucracy slows down exploration—modern governance automates guardrails instead of manual tickets',
      ],
    },
    history: [
      { year: 2018, title: 'GDPR & Modern Data Catalogs', detail: 'Elevated privacy masking, lineage, and audited data governance to board-level priority.' },
      { year: 2021, title: 'Data Observability & Data Contracts', detail: 'Brought software SRE reliability practices into analytics pipelines.' },
    ],
    quiz: {
      prompt: 'An upstream payment service stops syncing overnight. Which Data Observability pillar immediately alerts the BI team BEFORE the 9 AM executive meeting?',
      options: ['3D Pie Rendering', 'Freshness & Volume SLA monitoring', 'Horizontal Scaling', 'SCD Type 1'],
      correctIndex: 1,
      explanation: 'Freshness & Volume monitors immediately detect stale tables or sudden 0-row drops before stale numbers reach executive dashboards!',
    },
  },

  {
    id: 'bi-augmented-ai-analytics',
    label: 'Augmented BI, Text-to-SQL & AI Data Analysts',
    shortLabel: 'AI BI & Text-to-SQL',
    category: 'application',
    domains: ['business-intelligence', 'nlp', 'generative-ai'],
    atlases: ['bi-analytics'],
    isBiStarter: true,
    year: 2023,
    tagline: 'Asking plain-English business questions grounded on a governed Semantic Layer & Agentic SQL.',
    puzzleTier: 4,
    prerequisites: ['bi-kpi-metrics-semantic', 'bi-data-governance-quality', 'bi-ab-testing-causal'],
    beginnerSummary:
      'For 30 years, business leaders waited days in a ticket queue whenever a question wasn’t already on a static dashboard. Augmented BI & Agentic Data Analysts change the game: type "Why did European gross margin dip 3% in Q4?" and an AI Analyst grounded via RAG on your Semantic Layer writes verified SQL, executes it safely inside your warehouse with Row-Level Security, checks statistically significant sub-segments, renders a clean chart, and explains the exact root cause in seconds!',
    analogy:
      'Instead of handing every executive a stack of printed maps (static dashboards), Augmented BI gives them an expert navigator who checks live telemetry, runs verified queries, and highlights the exact roadblock!',
    whyItExists:
      'Bridges the gap between raw SQL engineers and everyday decision-makers—while preventing LLM hallucinations by grounding every query on governed Semantic Layer definitions.',
    realWorldExample:
      'Snowflake Cortex Analyst, Power BI Copilot, Looker Conversational Analytics, Databricks Genie, and MCP-connected AI BI agents.',
    technicalSummary:
      'Combines LLM Tool Use (SQL execution + chart synthesis) with Semantic Layer RAG (schema metadata, metric YAML, verified golden SQL examples), automated SQL AST validation, RBAC pass-through, and statistical anomaly detection.',
    technical: {
      formula: '\\text{Question} \\xrightarrow{\\text{RAG + Semantic Layer}} \\text{Verified SQL} \\xrightarrow{\\text{OLAP + RBAC}} \\text{Chart + Root-Cause Brief}',
      formulaCaption: 'Grounded Text-to-SQL & Agentic BI execution loop preventing metric hallucination',
      complexity: 'Semantic grounding lifts enterprise Text-to-SQL accuracy from ~40% → 90%+',
      pseudocode: `// Grounded AI BI Agent Loop:
// 1. Retrieve governed metric & table schema via RAG (Semantic Layer)
// 2. Generate read-only SQL + enforce user's RBAC row filter
// 3. Execute on Columnar Warehouse -> verify non-empty / sane bounds
// 4. Synthesize chart + plain-English drivers with SQL citation!`,
      keyProperties: [
        'Semantic Layer grounding prevents LLMs from inventing wrong joins or KPI formulas',
        'Shows exact generated SQL alongside every chart so analysts can 1-click verify',
        'Combines descriptive BI (what happened) + diagnostic BI (why) + predictive ML (what’s next)',
      ],
      limitations: [
        'Unstructured raw schemas without a Semantic Layer cause high Text-to-SQL error rates',
        'Requires strict read-only sandboxing and RBAC enforcement so prompts never leak restricted rows',
      ],
    },
    history: [
      { year: 2018, title: 'Spider Text-to-SQL Benchmark', detail: 'Catalyzed neural semantic parsing research across complex multi-table databases.' },
      { year: 2023, title: 'LLM + Semantic Layer AI BI Copilots', detail: 'Unlocked reliable conversational analytics grounded in governed enterprise metrics.' },
    ],
    quiz: {
      prompt: 'What is the #1 architectural ingredient that boosts enterprise AI Text-to-SQL accuracy from unreliable guesses (~40%) to boardroom-grade precision (90%+)?',
      options: [
        'Turning up LLM temperature to 1.8',
        'Grounding the AI on a clean, governed Semantic Layer with canonical metric & join definitions',
        'Removing all column names from the database',
        'Running SQL on a 1990s spreadsheet',
      ],
      correctIndex: 1,
      explanation: 'When the AI queries governed Semantic Layer metrics and documented Star Schemas instead of 500 cryptic raw tables, metric accuracy skyrockets!',
    },
  },

  /* ==================== VERIFIED BI LANDMARK PAPERS ==================== */
  {
    id: 'paper-codd-1970',
    label: 'Codd (1970): A Relational Model of Data for Large Shared Data Banks',
    shortLabel: 'Codd Relational (1970)',
    category: 'paper',
    domains: ['business-intelligence', 'dsa'],
    atlases: ['bi-analytics'],
    year: 1970,
    tagline: 'The Turing-Award-winning paper that invented modern relational tables and SQL.',
    puzzleTier: 0,
    prerequisites: ['bi-relational-sql'],
    beginnerSummary:
      'Before 1970, programmers had to write fragile pointer code navigating physical disk tracks just to query business data. IBM researcher Edgar F. Codd proposed representing all data as clean mathematical tables (relations) independent of physical disk layout—creating the entire $100B+ database & Business Intelligence industry.',
    analogy: 'Separating "what question you ask" from "which shelf the file sits on."',
    whyItExists: 'Enabled declarative SQL, query optimizers, Star Schemas, and modern cloud analytics.',
    realWorldExample: 'PostgreSQL, Snowflake, BigQuery, Oracle, and SQL Server all trace straight back to Codd (1970).',
    technicalSummary: 'Introduced relational algebra, data independence, primary/foreign keys, and database normalization in Communications of the ACM.',
    paperDetails: {
      authors: ['Edgar F. Codd'],
      year: 1970,
      venue: 'Communications of the ACM, Vol. 13, No. 6',
      doi: '10.1145/362384.362685',
      url: 'https://doi.org/10.1145/362384.362685',
      citationsEstimate: '21,000+',
      abstract: 'Future users of large data banks must be protected from having to know how the data is organized in the machine.',
      keyContribution: 'Invented the relational data model and relational algebra powering SQL and modern BI.',
    },
    history: [{ year: 1970, title: 'Published in CACM (Turing Award 1981)', detail: 'Laid the mathematical foundation for all relational databases.' }],
  },

  {
    id: 'paper-gray-datacube-1997',
    label: 'Gray et al. (1997): Data Cube — A Relational Aggregation Operator',
    shortLabel: 'Data Cube Paper (1997)',
    category: 'paper',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    year: 1997,
    tagline: 'Jim Gray’s formalization of multi-dimensional OLAP CUBE & ROLLUP operators in SQL.',
    puzzleTier: 2,
    prerequisites: ['bi-olap-cubes-slice-dice'],
    beginnerSummary:
      'Turing Award winner Jim Gray and colleagues bridged spreadsheets/OLAP cubes directly into SQL by introducing the CUBE and ROLLUP operators—computing every regional, temporal, and product subtotal cleanly in one relational pass.',
    analogy: 'Teaching SQL how to generate an entire multi-dimensional PivotTable in a single query.',
    whyItExists: 'Brought multi-dimensional OLAP slicing, dicing, and subtotals into standard relational warehouses.',
    realWorldExample: 'GROUP BY ROLLUP / CUBE / GROUPING SETS in PostgreSQL, Snowflake, BigQuery, and DuckDB.',
    technicalSummary: 'Generalized SQL GROUP BY into an N-dimensional lattice of 2ᴺ aggregation views with efficient shared-sort and hash computation strategies.',
    paperDetails: {
      authors: ['Jim Gray', 'Surajit Chaudhuri', 'Adam Bosworth', 'Andrew Layman', 'Don Reichart', 'Murali Venkatrao'],
      year: 1997,
      venue: 'Data Mining and Knowledge Discovery, Vol. 1',
      doi: '10.1023/A:1009726021843',
      url: 'https://doi.org/10.1023/A:1009726021843',
      citationsEstimate: '5,400+',
      abstract: 'Proposes the Data Cube operator generalizing standard SQL GROUP BY to support multi-dimensional OLAP analysis.',
      keyContribution: 'Formalized SQL CUBE & ROLLUP aggregation lattices for multi-dimensional BI.',
    },
    history: [{ year: 1997, title: 'Published in DMKD', detail: 'Adopted directly into the ISO SQL:1999 standard.' }],
  },

  {
    id: 'paper-lakehouse-2021',
    label: 'Armbrust et al. (2021): Lakehouse — Open Platforms for BI & AI',
    shortLabel: 'Lakehouse Paper (2021)',
    category: 'paper',
    domains: ['business-intelligence'],
    atlases: ['bi-analytics'],
    year: 2021,
    tagline: 'CIDR 2021 blueprint uniting cheap open Parquet Data Lakes with ACID BI Warehouses.',
    puzzleTier: 2,
    prerequisites: ['bi-data-lakehouse'],
    beginnerSummary:
      'Published at CIDR 2021, this landmark architecture paper argued that companies no longer need separate Data Lakes for AI and Data Warehouses for BI—open ACID metadata logs over Parquet object storage deliver both fast BI dashboards and scalable ML on one platform.',
    analogy: 'Replacing two duplicate buildings with one open, modern campus shared by both BI analysts and AI scientists.',
    whyItExists: 'Defined the modern Lakehouse category now adopted across Databricks, Snowflake, BigQuery, and Iceberg ecosystems.',
    realWorldExample: 'Delta Lake, Apache Iceberg, and Medallion architectures unifying BI + AI.',
    technicalSummary: 'Demonstrated that metadata layers (ACID logs, caching, Z-order/liquid clustering, auxiliary stats) over open cloud object storage match proprietary warehouse BI performance while natively supporting ML.',
    paperDetails: {
      authors: ['Michael Armbrust', 'Ali Ghodsi', 'Reynold Xin', 'Matei Zaharia'],
      year: 2021,
      venue: 'CIDR 2021 (Conference on Innovative Data Systems Research)',
      url: 'https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf',
      citationsEstimate: '1,200+',
      abstract: 'Argues that the data warehouse architecture as we know it today will wither in the coming years and be replaced by the Lakehouse.',
      keyContribution: 'Defined the open ACID Lakehouse architecture unifying SQL Business Intelligence and Machine Learning.',
    },
    history: [{ year: 2021, title: 'Presented at CIDR 2021', detail: 'Set the blueprint for unified BI + AI data platforms.' }],
  },
];

export const BI_EDGES: KnowledgeEdge[] = [
  /* ==================== INTERNAL BI PROGRESSION EDGES ==================== */
  {
    id: 'e-bi-sql-olap',
    source: 'bi-relational-sql',
    target: 'bi-foundations-oltp-olap',
    type: 'USES',
    status: 'verified',
    explanation: 'Analytical SQL (JOIN, GROUP BY, Window Functions) is the universal query language driving both OLTP and OLAP databases.',
    evidence: [
      {
        id: 'ev-bi-1',
        title: 'Codd (1970) — Relational Model & OLAP (1993)',
        sourceType: 'paper',
        year: 1970,
        identifier: 'DOI:10.1145/362384.362685',
        url: 'https://doi.org/10.1145/362384.362685',
        excerpt: 'Declarative relational queries abstract logical analysis cleanly away from physical storage.',
      },
    ],
  },
  {
    id: 'e-bi-codd-paper',
    source: 'bi-relational-sql',
    target: 'paper-codd-1970',
    type: 'INTRODUCED_BY',
    status: 'verified',
    explanation: 'Edgar F. Codd’s 1970 paper founded relational tables and algebraic querying.',
    evidence: [
      {
        id: 'ev-bi-2',
        title: 'A Relational Model of Data for Large Shared Data Banks (Codd, 1970)',
        sourceType: 'paper',
        year: 1970,
        identifier: 'DOI:10.1145/362384.362685',
        url: 'https://doi.org/10.1145/362384.362685',
        excerpt: 'CACM publication defining relational tables and data independence.',
      },
    ],
  },
  {
    id: 'e-bi-star-sql',
    source: 'bi-dimensional-star-schema',
    target: 'bi-relational-sql',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Kimball Star Schemas organize relational tables into central Fact events and surrounding Dimensions for fast, bug-free SQL.',
    evidence: [
      {
        id: 'ev-bi-3',
        title: 'Kimball & Ross — The Data Warehouse Toolkit (3rd Ed.)',
        sourceType: 'textbook',
        year: 2013,
        url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/data-warehouse-dw-toolkit/',
        excerpt: 'Dimensional modeling makes relational warehouses understandable to business users and blazing fast for BI queries.',
      },
    ],
  },
  {
    id: 'e-bi-elt-star',
    source: 'bi-etl-elt-pipelines',
    target: 'bi-dimensional-star-schema',
    type: 'APPLIED_TO',
    status: 'verified',
    explanation: 'Modern ELT / dbt pipelines transform raw operational sources into tested Star Schema Fact and Dimension marts.',
    evidence: [
      {
        id: 'ev-bi-4',
        title: 'dbt Labs — Analytics Engineering Best Practices',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://docs.getdbt.com/best-practices',
        excerpt: 'Modular staging-to-mart SQL DAGs build clean dimensional tables with automated data tests.',
      },
    ],
  },
  {
    id: 'e-bi-col-olap',
    source: 'bi-columnar-warehouses',
    target: 'bi-foundations-oltp-olap',
    type: 'IMPROVES',
    status: 'verified',
    explanation: 'Columnar storage (Parquet/Snowflake/BigQuery) accelerates OLAP scans 50× via column pruning, compression, and SIMD vectors.',
    evidence: [
      {
        id: 'ev-bi-5',
        title: 'Stonebraker et al. (2005) — C-Store: A Column-Oriented DBMS',
        sourceType: 'paper',
        year: 2005,
        url: 'https://db.csail.mit.edu/projects/cstore/vldb.pdf',
        excerpt: 'Storing attributes column-by-column slashes disk I/O for read-mostly analytical queries.',
      },
    ],
  },
  {
    id: 'e-bi-col-elt',
    source: 'bi-columnar-warehouses',
    target: 'bi-etl-elt-pipelines',
    type: 'USES',
    status: 'verified',
    explanation: 'Elastic cloud columnar compute enabled the industry shift from external ETL servers to in-warehouse ELT.',
    evidence: [
      {
        id: 'ev-bi-6',
        title: 'Dageville et al. (2016) — The Snowflake Elastic Data Warehouse (SIGMOD)',
        sourceType: 'paper',
        year: 2016,
        identifier: 'DOI:10.1145/2882903.2903741',
        url: 'https://doi.org/10.1145/2882903.2903741',
        excerpt: 'Separated cloud storage and elastic virtual warehouses handle ingestion, ELT, and concurrent BI seamlessly.',
      },
    ],
  },
  {
    id: 'e-bi-lake-col',
    source: 'bi-data-lakehouse',
    target: 'bi-columnar-warehouses',
    type: 'IMPROVES',
    status: 'verified',
    explanation: 'Data Lakehouses bring ACID transactions and warehouse speed directly onto open Parquet files in cheap cloud object storage.',
    evidence: [
      {
        id: 'ev-bi-7',
        title: 'Armbrust et al. (2021) — Lakehouse (CIDR)',
        sourceType: 'paper',
        year: 2021,
        url: 'https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf',
        excerpt: 'Open table formats unify BI warehouse reliability with open Data Lake economics.',
      },
    ],
  },
  {
    id: 'e-bi-lake-paper',
    source: 'bi-data-lakehouse',
    target: 'paper-lakehouse-2021',
    type: 'INTRODUCED_BY',
    status: 'verified',
    explanation: 'Armbrust, Ghodsi, Xin & Zaharia formally articulated the open Lakehouse architecture at CIDR 2021.',
    evidence: [
      {
        id: 'ev-bi-8',
        title: 'Lakehouse: A New Generation of Open Platforms (CIDR 2021)',
        sourceType: 'paper',
        year: 2021,
        url: 'https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf',
        excerpt: 'Unified BI and ML over open Parquet + ACID metadata transaction logs.',
      },
    ],
  },
  {
    id: 'e-bi-olap-star',
    source: 'bi-olap-cubes-slice-dice',
    target: 'bi-dimensional-star-schema',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'OLAP Roll-Up, Drill-Down, Slice, and Dice operate directly across Star Schema Fact measures and Dimension hierarchies.',
    evidence: [
      {
        id: 'ev-bi-9',
        title: 'Gray et al. (1997) — Data Cube',
        sourceType: 'paper',
        year: 1997,
        identifier: 'DOI:10.1023/A:1009726021843',
        url: 'https://doi.org/10.1023/A:1009726021843',
        excerpt: 'Multi-dimensional CUBE aggregations map cleanly onto star-schema fact tables.',
      },
    ],
  },
  {
    id: 'e-bi-cube-paper',
    source: 'bi-olap-cubes-slice-dice',
    target: 'paper-gray-datacube-1997',
    type: 'INTRODUCED_BY',
    status: 'verified',
    explanation: 'Jim Gray et al. (1997) formalized SQL CUBE and ROLLUP multi-dimensional OLAP operators.',
    evidence: [
      {
        id: 'ev-bi-10',
        title: 'Data Cube: A Relational Aggregation Operator (1997)',
        sourceType: 'paper',
        year: 1997,
        identifier: 'DOI:10.1023/A:1009726021843',
        url: 'https://doi.org/10.1023/A:1009726021843',
        excerpt: 'Extended relational SQL to compute all multi-dimensional OLAP aggregates.',
      },
    ],
  },
  {
    id: 'e-bi-kpi-olap',
    source: 'bi-kpi-metrics-semantic',
    target: 'bi-olap-cubes-slice-dice',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'The Semantic Layer codifies canonical KPI formulas so every OLAP slice and dashboard shares one single source of truth.',
    evidence: [
      {
        id: 'ev-bi-11',
        title: 'dbt Semantic Layer & MetricFlow Documentation',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl',
        excerpt: 'Centralized metric definitions ensure consistent slicing across BI tools and APIs.',
      },
    ],
  },
  {
    id: 'e-bi-viz-kpi',
    source: 'bi-data-visualization-dashboards',
    target: 'bi-kpi-metrics-semantic',
    type: 'USES',
    status: 'verified',
    explanation: 'Executive dashboards visualize governed Semantic Layer KPIs using high-clarity perceptual encodings.',
    evidence: [
      {
        id: 'ev-bi-12',
        title: 'Tufte (1983) — The Visual Display of Quantitative Information',
        sourceType: 'textbook',
        year: 1983,
        url: 'https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/',
        excerpt: 'Graphical excellence communicates complex quantitative ideas with clarity, precision, and efficiency.',
      },
    ],
  },
  {
    id: 'e-bi-ab-kpi',
    source: 'bi-ab-testing-causal',
    target: 'bi-kpi-metrics-semantic',
    type: 'USES',
    status: 'verified',
    explanation: 'A/B experiments and cohort analyses measure causal lift against well-defined North-Star & guardrail KPIs.',
    evidence: [
      {
        id: 'ev-bi-13',
        title: 'Kohavi, Tang & Xu (2020) — Trustworthy Online Controlled Experiments',
        sourceType: 'textbook',
        year: 2020,
        url: 'https://experimentguide.com/',
        excerpt: 'Aligning randomized experiments with an Overall Evaluation Criterion (OEC) drives causal product growth.',
      },
    ],
  },
  {
    id: 'e-bi-gov-lake',
    source: 'bi-data-governance-quality',
    target: 'bi-data-lakehouse',
    type: 'APPLIED_TO',
    status: 'verified',
    explanation: 'Governance, lineage, RBAC, and freshness SLAs keep Lakehouses and warehouses clean, compliant, and audit-ready.',
    evidence: [
      {
        id: 'ev-bi-14',
        title: 'Barr Moses et al. (2022) — Data Quality Fundamentals (O’Reilly)',
        sourceType: 'textbook',
        year: 2022,
        url: 'https://www.oreilly.com/library/view/data-quality-fundamentals/9781098112035/',
        excerpt: 'End-to-end observability across freshness, volume, schema, distribution, and lineage prevents silent BI failures.',
      },
    ],
  },
  {
    id: 'e-bi-ai-semantic',
    source: 'bi-augmented-ai-analytics',
    target: 'bi-kpi-metrics-semantic',
    type: 'USES',
    status: 'verified',
    explanation: 'AI BI copilots ground Text-to-SQL generation on the Semantic Layer so LLM answers match governed company metrics.',
    evidence: [
      {
        id: 'ev-bi-15',
        title: 'Sequeda et al. (2024) — Benchmark to Understand the Role of Knowledge Graphs on LLM Accuracy for QA over Enterprise SQL',
        sourceType: 'paper',
        year: 2024,
        identifier: 'arXiv:2311.07509',
        url: 'https://arxiv.org/abs/2311.07509',
        excerpt: 'Semantic/ontology grounding dramatically improves enterprise LLM SQL question-answering accuracy.',
      },
    ],
  },
  {
    id: 'e-bi-ai-gov',
    source: 'bi-augmented-ai-analytics',
    target: 'bi-data-governance-quality',
    type: 'USES',
    status: 'verified',
    explanation: 'Agentic BI enforces warehouse RBAC, PII masking, and read-only SQL sandboxes on every AI-generated query.',
    evidence: [
      {
        id: 'ev-bi-16',
        title: 'Enterprise AI Analytics Security & RBAC Governance',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst',
        excerpt: 'Conversational BI inherits role-based access control and verified semantic models automatically.',
      },
    ],
  },

  /* ==================== VERIFIED CROSS-ATLAS BRIDGES (BI -> DSA & AI!) ==================== */
  {
    id: 'e-bridge-bi-sql-btree',
    source: 'bi-relational-sql',
    target: 'dsa-trees-bst-heaps',
    type: 'USES',
    status: 'verified',
    explanation: 'Relational databases use B+ Tree indexes to locate rows and answer SQL range scans in O(log n) disk reads.',
    evidence: [
      {
        id: 'ev-bi-b1',
        title: 'Bayer & McCreight (1972) — B-Trees in Database Systems',
        sourceType: 'paper',
        year: 1972,
        identifier: 'DOI:10.1007/BF00288683',
        url: 'https://doi.org/10.1007/BF00288683',
        excerpt: 'Balanced high-fanout B-Trees minimize disk I/O for indexed database lookups and range scans.',
      },
    ],
  },
  {
    id: 'e-bridge-bi-sql-hash',
    source: 'bi-relational-sql',
    target: 'dsa-hash-tables',
    type: 'USES',
    status: 'verified',
    explanation: 'Analytical warehouses join multi-million-row Fact and Dimension tables in linear O(n + m) time using Hash Joins.',
    evidence: [
      {
        id: 'ev-bi-b2',
        title: 'Ramakrishnan & Gehrke — Database Management Systems (Hash Join)',
        sourceType: 'textbook',
        year: 2003,
        url: 'https://pages.cs.wisc.edu/~dbbook/',
        excerpt: 'Hash joins build an in-memory hash table on the smaller dimension table to probe large fact tables in O(1) per row.',
      },
    ],
  },
  {
    id: 'e-bridge-bi-elt-dag',
    source: 'bi-etl-elt-pipelines',
    target: 'dsa-graphs-bfs-dfs',
    type: 'USES',
    status: 'verified',
    explanation: 'dbt and Apache Airflow schedule SQL data pipelines by running Topological Sort over the model dependency DAG.',
    evidence: [
      {
        id: 'ev-bi-b3',
        title: 'dbt DAG Lineage & Execution Graph',
        sourceType: 'textbook',
        year: 2024,
        url: 'https://docs.getdbt.com/terms/dag',
        excerpt: 'SQL models form a Directed Acyclic Graph executed strictly in topological dependency order.',
      },
    ],
  },
  {
    id: 'e-bridge-bi-col-array',
    source: 'bi-columnar-warehouses',
    target: 'dsa-arrays-linked-lists',
    type: 'BUILT_ON',
    status: 'verified',
    explanation: 'Columnar engines store each column as a contiguous RAM/Parquet array to maximize L1 cache locality and SIMD vector math.',
    evidence: [
      {
        id: 'ev-bi-b4',
        title: 'Boncz et al. (2005) — MonetDB/X100 Vectorized Execution',
        sourceType: 'paper',
        year: 2005,
        url: 'https://www.cidrdb.org/cidr2005/papers/P19.pdf',
        excerpt: 'Contiguous column arrays let modern CPUs execute analytical aggregations in tight SIMD loops.',
      },
    ],
  },
  {
    id: 'e-bridge-bi-ai-rag',
    source: 'bi-augmented-ai-analytics',
    target: 'rag',
    type: 'USES',
    status: 'verified',
    explanation: 'Conversational BI retrieves schema metadata, KPI definitions, and verified SQL examples via RAG before querying the warehouse.',
    evidence: [
      {
        id: 'ev-bi-b5',
        title: 'RAG-Grounded Enterprise Text-to-SQL',
        sourceType: 'paper',
        year: 2024,
        identifier: 'arXiv:2311.07509',
        url: 'https://arxiv.org/abs/2311.07509',
        excerpt: 'Retrieving domain semantics into LLM context dramatically cuts SQL schema hallucinations.',
      },
    ],
  },
  {
    id: 'e-bridge-bi-ai-agent',
    source: 'bi-augmented-ai-analytics',
    target: 'agentic-ai',
    type: 'IS_A',
    status: 'verified',
    explanation: 'Autonomous Data Analysts are domain-specialized Agentic AI loops calling SQL execution, Python, and charting tools.',
    evidence: [
      {
        id: 'ev-bi-b6',
        title: 'Tool-Augmented Analytical Agents',
        sourceType: 'paper',
        year: 2024,
        url: 'https://arxiv.org/abs/2210.03629',
        excerpt: 'ReAct reasoning-and-acting loops iteratively query, inspect errors, and refine analytical conclusions.',
      },
    ],
  },
  {
    id: 'e-bridge-bi-ab-ml',
    source: 'bi-ab-testing-causal',
    target: 'supervised-learning',
    type: 'COMPARED_WITH',
    status: 'verified',
    explanation: 'Supervised ML predicts WHAT is likely to happen (churn/demand), while A/B Testing & Causal Inference prove WHAT intervention changes outcomes.',
    evidence: [
      {
        id: 'ev-bi-b7',
        title: 'Pearl & Mackenzie (2018) — The Book of Why',
        sourceType: 'textbook',
        year: 2018,
        url: 'https://bayes.cs.ucla.edu/WHY/',
        excerpt: 'Prediction relies on statistical association, whereas causal intervention requires experiments or structural causal models.',
      },
    ],
  },
];
