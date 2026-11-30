window.__I18N_VI__ = window.__I18N_VI__ || {};

window.__I18N_VI__["aws-data-pipeline"] = {
  "DATA ENGINEERING &bull; V5.4.0 CLOUDFORMATION IaC, STAR SCHEMA &amp; METRICFLOW":
    "DATA ENGINEERING &bull; V5.4.0 CLOUDFORMATION IaC, STAR SCHEMA &amp; METRICFLOW",
  "AWS E-Commerce Modern Data Pipeline (V5)":
    "Pipeline Dữ liệu E-Commerce Hiện đại trên AWS (V5)",
  "<strong>Role:</strong> Data Engineer (Personal CloudOps Project)":
    "<strong>Vai trò:</strong> Data Engineer (Dự án CloudOps Cá nhân)",
  "<strong>Timeline:</strong> Oct 2026 – Nov 2026 (Tags <code>v4.0.1</code> &rarr; <code>5.4.0</code>)":
    "<strong>Thời gian:</strong> 10/2026 – 11/2026 (Tags <code>v4.0.1</code> &rarr; <code>5.4.0</code>)",
  "<strong>Stack:</strong> AWS (CloudFormation, S3, SQS + DLQ, CloudWatch, SNS, Redshift Serverless, IAM), Apache Airflow 3 (Astro CLI, Cosmos), dbt Core &amp; MetricFlow, DuckDB ($0), Docker":
    "<strong>Công nghệ:</strong> AWS (CloudFormation, S3, SQS + DLQ, CloudWatch, SNS, Redshift Serverless, IAM), Apache Airflow 3 (Astro CLI, Cosmos), dbt Core &amp; MetricFlow, DuckDB ($0), Docker",

  "1. Business Pain-Points, Dataset &amp; Objectives":
    "1. Bài toán Kinh doanh, Dữ liệu &amp; Mục tiêu",
  "<strong>Project Type</strong> Personal Cloud Engineering Project (AWS First Cloud Journey Standard)":
    "<strong>Loại dự án</strong> Dự án Cloud Engineering Cá nhân (Chuẩn AWS First Cloud Journey)",
  "<strong>Dataset Source</strong> Olist Brazilian E-Commerce Public Dataset (Kaggle, ~120 MB across 9 CSVs)":
    "<strong>Nguồn dữ liệu</strong> Olist Brazilian E-Commerce Public Dataset (Kaggle, ~120 MB gồm 9 file CSV)",
  "<strong>Data Scale &amp; Range</strong> 99,441 orders, 96,096 unique buyers, 112,650 items, 3,095 sellers (Sep 2016 – Oct 2018) &rarr; 4 BI CSVs (49.84 MB)":
    "<strong>Quy mô &amp; Thời gian</strong> 99.441 đơn, 96.096 khách duy nhất, 112.650 sản phẩm, 3.095 nhà bán (09/2016 – 10/2018) &rarr; 4 file BI CSV (49,84 MB)",
  "<strong>Verification Status</strong> <code>5.4.0</code> LIVE-verified on Redshift Serverless &amp; DuckDB ($0): 161 dbt tests, 36 MetricFlow metrics, 28/28 unit tests &amp; CI pass":
    "<strong>Trạng thái kiểm thử</strong> Bản <code>5.4.0</code> đã xác minh LIVE trên Redshift Serverless &amp; DuckDB ($0): 161 dbt tests, 36 chỉ số MetricFlow, 28/28 unit tests &amp; CI đạt",

  "In marketplace operations, raw transactional exports cannot be queried directly by Finance, Ops, or BI teams without breaking KPIs. Fixed batch polling wastes warehouse compute on empty runs, while naive reloads or multi-table joins introduce duplicate revenue, missed late updates, and miscounted repeat buyers. The goal was to turn a manual ETL prototype (<strong>V2</strong>) into an automated CloudOps &amp; Semantic platform (<strong>V5.4.0</strong>) delivering a 2-Fact / 3-Dim Star Schema and <strong>36 governed MetricFlow metrics</strong> at <strong>$0</strong> idle compute.":
    "Trong vận hành sàn thương mại điện tử, dữ liệu giao dịch thô không thể đưa thẳng cho Tài chính, Vận hành hay BI truy vấn vì dễ làm lệch KPI. Việc chạy cron theo lịch cố định gây lãng phí compute cho các lượt chạy rỗng, còn nạp đè đơn giản hoặc join nhiều bảng dễ gây tính trùng doanh thu, sót cập nhật muộn và đếm sai khách mua lại. Mục tiêu của dự án là nâng cấp bản ETL thủ công (<strong>V2</strong>) thành nền tảng CloudOps &amp; Semantic (<strong>V5.4.0</strong>) cung cấp Star Schema 2-Fact / 3-Dim và <strong>36 chỉ số MetricFlow chuẩn hóa</strong> với chi phí nhàn rỗi <strong>$0</strong>.",

  "Business Pain-Point": "Bài toán Kinh doanh",
  "Risk to Stakeholders (BI / Ops / Finance)": "Rủi ro với Bộ phận Liên quan (BI / Ops / Tài chính)",
  "Engineering &amp; Modeling Fix": "Giải pháp Kỹ thuật &amp; Modeling",
  "Business Value Delivered": "Giá trị Kinh doanh Mang lại",
  "<strong>Fragmented Feeds &amp; Partial Load Failures</strong>": "<strong>Dữ liệu Phân mảnh &amp; Lỗi Nạp Dở dang</strong>",
  "<code>TRUNCATE</code> + mid-load crashes or SQS retries cause missing orders or double-counted revenue on dashboards.":
    "Lệnh <code>TRUNCATE</code> + lỗi giữa chừng hoặc SQS retry dễ gây mất đơn hàng hoặc tính trùng doanh thu trên dashboard.",
  "Two-Phase <code>TEMP TABLE</code> swap + CSV header/empty-stage guards + <code>ops.pipeline_ingestion_audit</code> Safe ACK + S3 <code>VersionId</code> pinning.":
    "Hoán đổi <code>TEMP TABLE</code> hai pha + kiểm tra header CSV/bảng tạm rỗng + Safe ACK ghi nhận tại <code>ops.pipeline_ingestion_audit</code> + ghim S3 <code>VersionId</code>.",
  "<strong>Reconciled Revenue &amp; Order KPIs</strong> across 99,441 orders &amp; 112,650 items without manual backfills.":
    "<strong>KPI Doanh thu &amp; Đơn hàng Đồng nhất</strong> trên 99.441 đơn &amp; 112.650 chi tiết sản phẩm mà không cần xử lý bù tay.",
  "<strong>Split Customer IDs &amp; Unclear SLA Delays</strong>": "<strong>Phân mảnh ID Khách &amp; Thiếu Bóc tách Trễ SLA</strong>",
  "Olist issues a new <code>customer_id</code> per order (masking repeat LTV), while raw timestamps cannot isolate seller vs. carrier delays.":
    "Olist cấp <code>customer_id</code> mới cho mỗi đơn (che khuất LTV mua lại), còn mốc thời gian thô không tách được lỗi trễ do nhà bán hay vận chuyển.",
  "Incremental <code>dim_customers</code> (<code>96,096</code> unique buyers), <code>dim_sellers</code>, <code>fct_order_items</code> &amp; 3-stage SLA breakdown + <strong>36 MetricFlow metrics</strong>.":
    "Bảng incremental <code>dim_customers</code> (<code>96.096</code> khách duy nhất), <code>dim_sellers</code>, <code>fct_order_items</code> &amp; SLA 3 chặng + <strong>36 chỉ số MetricFlow</strong>.",
  "<strong>Zero LTV Double-Counting</strong> + seller late-dispatch diagnostics ready for BI &amp; MetricFlow CLI.":
    "<strong>Không Tính trùng LTV</strong> + chẩn đoán giao trễ từng nhà bán hàng sẵn sàng cho BI &amp; MetricFlow CLI.",
  "<strong>Stale SLA Alerts &amp; Idle Cron Costs</strong>": "<strong>Chậm Cảnh báo SLA &amp; Lãng phí Cron</strong>",
  "Fixed <code>*/5</code> polling burns warehouse budget when no files arrive, while silent poison CSVs stall <code>delivery_status</code> reporting.":
    "Cron <code>*/5</code> đốt ngân sách warehouse khi không có file mới, còn file lỗi âm thầm làm nghẽn báo cáo <code>delivery_status</code>.",
  "S3 &rarr; SQS (<code>20s</code> Long Poll) &rarr; Airflow 3 <code>AssetWatcher</code> + DLQ (<code>maxReceiveCount=3</code>) + 4 CloudWatch Alarms + SNS + DuckDB <code>$0</code> dev target.":
    "S3 &rarr; SQS (Long Poll <code>20s</code>) &rarr; Airflow 3 <code>AssetWatcher</code> + DLQ (<code>maxReceiveCount=3</code>) + 4 CloudWatch Alarms + SNS + DuckDB <code>$0</code> dev.",
  "<strong>$0 Idle Compute</strong> (0 empty runs) + real-time email alerting + <strong>161</strong> 3-layer dbt tests blocking bad data.":
    "<strong>$0 Chi phí Nhàn rỗi</strong> (0 lần chạy rỗng) + cảnh báo email tức thời + <strong>161</strong> dbt tests 3 tầng chặn dữ liệu lỗi.",
  "<strong>BI-Ready Business Outputs (<code>2 Facts + 3 Dimensions + Time Spine</code> &rarr; <code>4 BI CSVs, 49.84 MB</code>):</strong> Consolidates 9 raw marketplace tables into governed Gold marts and a <strong>dbt MetricFlow Semantic Layer</strong> supporting <strong>Revenue &amp; Payment Reconciliation</strong>, <strong>True Person-Level LTV</strong> (<code>96,096</code> unique customers), and <strong>3-Stage Logistics SLA &amp; Seller Diagnostics</strong>.":
    "<strong>Đầu ra Sẵn sàng cho BI (<code>2 Facts + 3 Dimensions + Time Spine</code> &rarr; <code>4 file BI CSV, 49,84 MB</code>):</strong> Hợp nhất 9 bảng dữ liệu thô thành các bảng Gold chuẩn hóa và <strong>dbt MetricFlow Semantic Layer</strong> phục vụ <strong>Đối soát Doanh thu &amp; Thanh toán</strong>, <strong>LTV Đích thực theo Người mua</strong> (<code>96.096</code> khách duy nhất) và <strong>Chẩn đoán SLA Giao hàng 3 chặng &amp; Nhà bán</strong>.",

  "2. V5.4.0 System Architecture &amp; Evolution (V2 &rarr; V4 &rarr; V5)":
    "2. Kiến trúc Hệ thống V5.4.0 &amp; Quá trình Tiến hóa (V2 &rarr; V4 &rarr; V5)",
  "End-to-End V5 CloudOps Architecture: CloudFormation IaC, S3 Versioning, SQS + DLQ, 4 CloudWatch Alarms + SNS, Airflow 3 AssetWatcher, and Redshift Serverless (expanded in V5.4.0 with 2-Fact/3-Dim Star Schema, DuckDB Dual-Target &amp; MetricFlow). (Click image to open full resolution)":
    "Kiến trúc End-to-End V5 CloudOps: CloudFormation IaC, S3 Versioning, SQS + DLQ, 4 CloudWatch Alarms + SNS, Airflow 3 AssetWatcher và Redshift Serverless (mở rộng ở V5.4.0 với Star Schema 2-Fact/3-Dim, DuckDB Dual-Target &amp; MetricFlow). (Bấm vào ảnh để phóng to)",
  "Architectural evolution across V2, V3, V4 (<code>v4.0.1</code>), and V5 (<code>5.0.0</code> E2E CloudOps &rarr; <code>5.4.0</code> 2-Fact/3-Dim Star Schema, 161 dbt tests &amp; MetricFlow Semantic Layer).":
    "Tiến hóa kiến trúc qua V2, V3, V4 (<code>v4.0.1</code>) và V5 (<code>5.0.0</code> E2E CloudOps &rarr; <code>5.4.0</code> Star Schema 2-Fact/3-Dim, 161 dbt tests &amp; MetricFlow Semantic Layer).",

  "Dimension": "Khía cạnh",
  "V2 (Manual Baseline)": "V2 (Chạy thủ công)",
  "V4 (<code>v4.0.1</code> — Data Core)": "V4 (<code>v4.0.1</code> — Lõi Dữ liệu)",
  "V5 (<code>5.0.0</code> &rarr; <code>5.4.0</code> — CloudOps &amp; Semantic Layer)":
    "V5 (<code>5.0.0</code> &rarr; <code>5.4.0</code> — CloudOps &amp; Semantic Layer)",
  "<strong>Provisioning</strong>": "<strong>Khởi tạo Hạ tầng</strong>",
  "Manual AWS Console / CLI": "Thao tác tay qua AWS Console / CLI",
  "Manual AWS infra + 3-job GitHub Actions CI": "Hạ tầng AWS thủ công + GitHub Actions CI 3 job",
  "<strong>AWS CloudFormation IaC</strong> (15 core + 4 conditional resources), <code>cfn-lint</code> &amp; <code>SQLFluff</code> CI, Native Auto-Rollback, <code>make cfn-delete</code>":
    "<strong>AWS CloudFormation IaC</strong> (15 tài nguyên lõi + 4 tùy chọn), CI <code>cfn-lint</code> &amp; <code>SQLFluff</code>, Auto-Rollback gốc, <code>make cfn-delete</code>",
  "<strong>Orchestration</strong>": "<strong>Điều phối (Orchestration)</strong>",
  "Manual trigger (<code>schedule=None</code>)": "Kích hoạt thủ công (<code>schedule=None</code>)",
  "Airflow 3 <code>Asset</code> + <code>AssetWatcher</code> (20s SQS Long Poll, zero <code>*/5</code> cron)":
    "Airflow 3 <code>Asset</code> + <code>AssetWatcher</code> (SQS Long Poll 20s, không dùng cron <code>*/5</code>)",
  "<code>AssetWatcher</code> hardened for Airflow 3 <code>Mapping</code> accessor, S3 hex <code>sequencer</code> ordering + <code>VisibilityTimeout=900s</code> heartbeat":
    "<code>AssetWatcher</code> tối ưu cho <code>Mapping</code> của Airflow 3, sắp thứ tự S3 hex <code>sequencer</code> + heartbeat <code>VisibilityTimeout=900s</code>",
  "<strong>Ingestion &amp; Atomicity</strong>": "<strong>Nạp dữ liệu &amp; Tính nguyên tử</strong>",
  "Static <code>COPY</code> / <code>TRUNCATE</code>": "Lệnh <code>COPY</code> / <code>TRUNCATE</code> tĩnh",
  "Per-table <code>TEMP TABLE</code> + <code>DELETE/INSERT</code> + Empty-Stage Guard":
    "<code>TEMP TABLE</code> từng bảng + <code>DELETE/INSERT</code> + kiểm tra bảng tạm rỗng",
  "<strong>Two-Phase Batch Staging</strong> + CSV Header Guard + S3 <code>VersionId</code> copy pinning + <code>ops.pipeline_ingestion_audit</code> + <strong>Two-Proof Safe ACK</strong>":
    "<strong>Staging hai pha theo lô</strong> + kiểm tra Header CSV + ghim S3 <code>VersionId</code> + sổ kiểm toán <code>ops.pipeline_ingestion_audit</code> + <strong>Safe ACK hai bằng chứng</strong>",
  "<strong>Modeling, Quality &amp; Alerting</strong>": "<strong>Modeling, Chất lượng &amp; Cảnh báo</strong>",
  "Basic rebuilds / manual check": "Dựng lại thủ công / tự kiểm tra log",
  "Incremental <code>fct_orders</code> + <code>9</code> dbt tests":
    "Incremental <code>fct_orders</code> + <code>9</code> dbt tests",
  "<strong>2-Fact/3-Dim Star Schema</strong> + <strong>MetricFlow (36 metrics)</strong> + Dual-Target (Redshift/DuckDB) + <strong>161 dbt tests</strong> + <strong>SQS DLQ + 4 CW Alarms + SNS</strong>":
    "<strong>Star Schema 2-Fact/3-Dim</strong> + <strong>MetricFlow (36 chỉ số)</strong> + Dual-Target (Redshift/DuckDB) + <strong>161 dbt tests</strong> + <strong>SQS DLQ + 4 CW Alarms + SNS</strong>",

  "3. Key Engineering Mechanisms &amp; Bug Fixes":
    "3. Cơ chế Kỹ thuật Trọng tâm &amp; Các Lỗi đã Khắc phục",
  "<strong>Declarative CloudFormation IaC (Dual Circular Dependency Fix):</strong> <code>infra/cloudformation/template.yaml</code> provisions S3 (AES256, Versioning, Lifecycle, HTTPS-only bucket policy), SQS + DLQ, split least-privilege IAM (<code>RedshiftS3ReadOnlyRole</code>, <code>AirflowRuntimePolicy</code>, <code>DlqOperatorPolicy</code>), 4 CloudWatch Alarms, and SNS. Resolved circular references between <code>S3RawBucket &harr; SqsMainQueuePolicy</code> and <code>SqsMainQueue &harr; SqsDeadLetterQueue</code> by constructing deterministic ARNs with <code>!Sub</code> instead of cross-referencing <code>!GetAtt</code>.":
    "<strong>CloudFormation IaC Khai báo (Xử lý tham chiếu vòng kép):</strong> File <code>infra/cloudformation/template.yaml</code> khởi tạo S3 (AES256, Versioning, Lifecycle, chính sách chỉ cho phép HTTPS), SQS + DLQ, phân tách quyền IAM tối thiểu (<code>RedshiftS3ReadOnlyRole</code>, <code>AirflowRuntimePolicy</code>, <code>DlqOperatorPolicy</code>), 4 CloudWatch Alarms và SNS. Xử lý triệt để tham chiếu vòng giữa <code>S3RawBucket &harr; SqsMainQueuePolicy</code> và <code>SqsMainQueue &harr; SqsDeadLetterQueue</code> bằng cách dựng ARN xác định qua <code>!Sub</code> thay vì gọi chéo <code>!GetAtt</code>.",
  "<strong>Live Airflow 3 Task SDK Bug &amp; S3 Ordering Hardening:</strong> During live testing, <code>extract_messages_from_asset_events</code> initially skipped runs because Airflow 3's <code>context[\"triggering_asset_events\"]</code> returns a <code>TriggeringAssetEventsAccessor</code> (<code>collections.abc.Mapping</code>, not a plain <code>dict</code>). Updated <code>include/sqs_parser.py</code> to validate against <code>Mapping</code> and added hex S3 <code>sequencer</code> coalescing (<code>_is_newer_s3_event</code>) + <code>VersionId</code> copy pinning (<code>build_s3_copy_source</code>) with unit-test regression coverage.":
    "<strong>Bắt lỗi Airflow 3 Task SDK &amp; Gia cố thứ tự S3:</strong> Trong lúc test trực tiếp, hàm <code>extract_messages_from_asset_events</code> ban đầu bỏ qua lượt chạy vì <code>context[\"triggering_asset_events\"]</code> của Airflow 3 trả về <code>TriggeringAssetEventsAccessor</code> (kiểu <code>collections.abc.Mapping</code> chứ không phải <code>dict</code> thuần). Đã sửa <code>include/sqs_parser.py</code> kiểm tra theo <code>Mapping</code>, bổ sung sắp xếp hex S3 <code>sequencer</code> (<code>_is_newer_s3_event</code>) + ghim <code>VersionId</code> khi copy (<code>build_s3_copy_source</code>) kèm unit test phòng ngừa tái diễn.",
  "<strong>Two-Phase Batch Staging (DB Atomicity vs. Cross-System Orchestration):</strong> In Redshift, <code>TRUNCATE</code> auto-commits immediately and cannot be rolled back if <code>COPY</code> fails. Task 1 validates headers (<code>validate_csv_header</code>), stages all batch CSVs into session <code>TEMP TABLE</code>s, and enforces <code>ensure_non_empty_stage (&gt; 0)</code> before touching target tables. Only when 100% of batch files pass staging does Phase B run <code>DELETE + INSERT</code> and write <code>SWAPPED</code> into <code>ops.pipeline_ingestion_audit</code> inside a single <code>autocommit=False</code> Redshift transaction (DB-level atomicity—<em>not</em> a distributed 2PC transaction across S3/SQS).":
    "<strong>Staging Hai Pha Theo Lô (Tính nguyên tử DB so với Điều phối liên hệ thống):</strong> Trên Redshift, <code>TRUNCATE</code> tự động commit ngay lập tức và không thể rollback nếu lệnh <code>COPY</code> lỗi. Task 1 kiểm tra header (<code>validate_csv_header</code>), nạp toàn bộ batch CSV vào các <code>TEMP TABLE</code> của phiên, và buộc thỏa mãn <code>ensure_non_empty_stage (&gt; 0)</code> trước khi chạm vào bảng đích. Chỉ khi 100% file trong batch đạt chuẩn, Pha B mới chạy <code>DELETE + INSERT</code> và ghi trạng thái <code>SWAPPED</code> vào <code>ops.pipeline_ingestion_audit</code> trong cùng một transaction <code>autocommit=False</code> trên Redshift (nguyên tử ở cấp DB—<em>không</em> phải giao dịch 2PC phân tán giữa S3/SQS).",
  "<strong>At-Least-Once Recovery, Deterministic Archive &amp; Safe ACK:</strong> SQS enforces <strong>at-least-once</strong> delivery (not strict exactly-once transport), so crashes between S3 archiving, audit logging, and SQS <code>DeleteMessage</code> trigger controlled redelivery within <code>VisibilityTimeout=900s</code>. Each S3 event uses a deterministic <code>event_token</code> (<code>versionId</code> / <code>eTag</code> / <code>sequencer</code>) mapping retries across different DAG Runs to the same <code>audit_id</code> and <code>archive/&lt;audit_id&gt;/&lt;filename&gt;</code> path. If a raw S3 key is missing on redelivery, Task 1 and Task 3 invoke <code>verify_safe_to_ack_when_raw_missing()</code>—permitting SQS ACK <em>only</em> when both <code>ops.pipeline_ingestion_audit</code> shows <code>ARCHIVED</code>/<code>COMPLETED</code> and the archived S3 key exists—while deferring multi-record SQS ACKs until the full batch finishes.":
    "<strong>Phục hồi At-Least-Once, Lưu trữ Xác định &amp; Safe ACK:</strong> SQS gửi tin theo cơ chế <strong>at-least-once</strong>, nên nếu sự cố xảy ra giữa bước lưu trữ S3, ghi audit và <code>DeleteMessage</code>, message sẽ được gửi lại có kiểm soát trong khung <code>VisibilityTimeout=900s</code>. Mỗi sự kiện S3 tạo một <code>event_token</code> cố định (<code>versionId</code> / <code>eTag</code> / <code>sequencer</code>) ánh xạ mọi lần thử lại vào cùng <code>audit_id</code> và đường dẫn <code>archive/&lt;audit_id&gt;/&lt;filename&gt;</code>. Nếu key raw trên S3 không còn khi gửi lại, Task 1 và Task 3 gọi <code>verify_safe_to_ack_when_raw_missing()</code>—chỉ cho phép ACK SQS khi cả <code>ops.pipeline_ingestion_audit</code> ghi nhận <code>ARCHIVED</code>/<code>COMPLETED</code> lẫn file trên S3 archive thực sự tồn tại—đồng thời hoãn ACK cả lô cho tới khi hoàn tất toàn bộ batch.",

  "4. Dimensional Modeling, MetricFlow Semantic Layer &amp; Quality Scope":
    "4. Mô hình hóa Dữ liệu, MetricFlow Semantic Layer &amp; Kiểm thử",
  "dbt Core Data Lineage (<code>V5.0</code> core graph; expanded in <code>V5.4.0</code> to 9 <code>raw_data</code> sources &rarr; 8 <code>public_staging</code> Silver views &rarr; 2 Facts + 3 Dims + <code>metricflow_time_spine</code> &amp; MetricFlow Semantic Layer).":
    "Biểu đồ Lineage dbt Core (đồ thị lõi <code>V5.0</code>; mở rộng ở <code>V5.4.0</code> thành 9 nguồn <code>raw_data</code> &rarr; 8 view Silver <code>public_staging</code> &rarr; 2 Facts + 3 Dims + <code>metricflow_time_spine</code> &amp; MetricFlow Semantic Layer).",
  "<strong>2-Fact / 3-Dim Star Schema, Unique Customer Grain &amp; Redshift Physical Design:</strong> <code>fct_orders</code> (<code>99,441</code> rows, <code>DISTKEY(customer_unique_id)</code>) and <code>fct_order_items</code> (<code>112,650</code> rows, <code>DISTKEY(order_id)</code>) run incremental <code>delete+insert</code> via a 5-source <code>affected_order_ids</code> union and compute a 3-stage non-negative SLA breakdown (<code>payment_approval_days</code>, <code>seller_handling_days</code>, <code>carrier_transit_days</code>, <code>is_seller_late_dispatch</code>). In <code>5.3.0</code>, <code>dim_customers</code> upgraded to true person-level grain (<code>unique_key='customer_unique_id'</code>, <strong><code>96,096</code> rows</strong>), eliminating LTV double-counting (verified by singular test <code>assert_dim_customers_ltv_matches_fct_orders</code>), paired with <code>dim_products</code> (<code>32,951</code> rows) and <code>dim_sellers</code> (<code>3,095</code> rows, <code>DISTSTYLE ALL</code>).":
    "<strong>Star Schema 2-Fact / 3-Dim, Grain Khách hàng Duy nhất &amp; Thiết kế Vật lý Redshift:</strong> Bảng <code>fct_orders</code> (<code>99.441</code> dòng, <code>DISTKEY(customer_unique_id)</code>) và <code>fct_order_items</code> (<code>112.650</code> dòng, <code>DISTKEY(order_id)</code>) chạy incremental <code>delete+insert</code> qua hợp nhất <code>affected_order_ids</code> từ 5 nguồn và tính SLA 3 chặng không âm (<code>payment_approval_days</code>, <code>seller_handling_days</code>, <code>carrier_transit_days</code>, <code>is_seller_late_dispatch</code>). Từ bản <code>5.3.0</code>, <code>dim_customers</code> nâng cấp lên grain người mua duy nhất (<code>unique_key='customer_unique_id'</code>, <strong><code>96.096</code> dòng</strong>), triệt tiêu tính trùng LTV (xác minh bởi singular test <code>assert_dim_customers_ltv_matches_fct_orders</code>), kết hợp cùng <code>dim_products</code> (<code>32.951</code> dòng) và <code>dim_sellers</code> (<code>3.095</code> dòng, <code>DISTSTYLE ALL</code>).",
  "<strong>dbt MetricFlow Semantic Layer &amp; Dual-Target (`Redshift` + `DuckDB $0`):</strong> Declared <code>5</code> semantic models, <strong><code>36</code> governed metrics</strong> (GMV, net delivered revenue, freight share, AOV, UPT, repeat buyer rate, LTV, seller late-dispatch rate, SLA delay impact), <code>5</code> saved queries, and a daily <code>metricflow_time_spine</code> (`2016–2020`) in <code>semantic_models.yml</code> / <code>metrics.yml</code>, queryable via <code>scripts/query_semantic_metrics.py</code> across both <strong>Amazon Redshift Serverless</strong> and <strong>local DuckDB ($0)</strong>.":
    "<strong>dbt MetricFlow Semantic Layer &amp; Dual-Target (`Redshift` + `DuckDB $0`):</strong> Khai báo <code>5</code> semantic models, <strong><code>36</code> chỉ số chuẩn hóa</strong> (GMV, doanh thu thực giao, tỷ trọng phí ship, AOV, UPT, tỷ lệ mua lại, LTV, tỷ lệ nhà bán giao trễ, tác động trễ SLA), <code>5</code> saved queries và lịch <code>metricflow_time_spine</code> (`2016–2020`) trong <code>semantic_models.yml</code> / <code>metrics.yml</code>, truy vấn qua <code>scripts/query_semantic_metrics.py</code> trên cả <strong>Amazon Redshift Serverless</strong> lẫn <strong>DuckDB local ($0)</strong>.",
  "<strong>Scope of Automated Testing &amp; CI (Separated by Execution Layer):</strong> <ul> <li><em>28 Python &amp; Semantic Unit Tests + 5 DAG Pytests (Executed on every GitHub Actions CI run):</em> Verify SQS event parsing, Airflow 3 <code>Mapping</code> accessors, S3 <code>VersionId</code> pinning, hex <code>sequencer</code> ordering, header/empty-stage guards, deferred ACKs, recovery gates, and MetricFlow compilation across all <code>36</code> metrics &amp; <code>5</code> saved queries (&times;2 dialects) alongside Ruff, <code>cfn-lint</code>, <code>SQLFluff</code> (Redshift dialect across models &amp; tests), offline <code>dbt parse</code> (<code>14</code> models, <code>161</code> tests at <strong>$0</strong> AWS cost), and Astro Docker build.</li> <li><em>161 3-Layer dbt Tests (LIVE Verified in <code>5.4.0</code> on Redshift Serverless &amp; DuckDB):</em> Enforce contracts across Bronze (<code>44</code> source tests), Silver (<code>48</code> view tests), and Gold (<code>63</code> schema tests + <code>6</code> singular SQL reconciliation tests). Live Redshift Serverless runs passed targeted full-refresh (<code>PASS=74, WARN=0, ERROR=0</code> in <code>216.19s</code>) and incremental (<code>PASS=63, WARN=0, ERROR=0</code> in <code>122.74s</code>) with exact MetricFlow parity against local DuckDB <code>$0</code> full build (<code>PASS=174, WARN=1, ERROR=0</code> in <code>25.12s</code>).</li> </ul>":
    "<strong>Phạm vi Kiểm thử Tự động &amp; CI (Tách theo từng tầng thực thi):</strong> <ul> <li><em>28 Python &amp; Semantic Unit Tests + 5 DAG Pytests (Chạy ở mọi lần GitHub Actions CI):</em> Xác minh phân tích SQS, <code>Mapping</code> Airflow 3, ghim S3 <code>VersionId</code>, sắp xếp hex <code>sequencer</code>, kiểm tra header/bảng tạm, hoãn ACK, cổng phục hồi và biên dịch MetricFlow cho toàn bộ <code>36</code> chỉ số &amp; <code>5</code> saved queries (&times;2 dialect) cùng Ruff, <code>cfn-lint</code>, <code>SQLFluff</code> (dialect Redshift trên model &amp; test), <code>dbt parse</code> offline (<code>14</code> model, <code>161</code> test với chi phí AWS <strong>$0</strong>) và Astro Docker build.</li> <li><em>161 dbt Tests 3 Tầng (Đã xác minh LIVE ở bản <code>5.4.0</code> trên Redshift Serverless &amp; DuckDB):</em> Bảo vệ hợp đồng dữ liệu từ Bronze (<code>44</code> source tests), Silver (<code>48</code> view tests) tới Gold (<code>63</code> schema tests + <code>6</code> singular SQL đối soát). Chạy thật trên Redshift Serverless đạt full-refresh (<code>PASS=74, WARN=0, ERROR=0</code> trong <code>216,19s</code>) và incremental (<code>PASS=63, WARN=0, ERROR=0</code> trong <code>122,74s</code>), khớp hoàn toàn kết quả MetricFlow với DuckDB local <code>$0</code> (<code>PASS=174, WARN=1, ERROR=0</code> trong <code>25,12s</code>).</li> </ul>",
  "<strong>Transparent FinOps Mechanics:</strong> Idle compute stays at <strong>$0</strong> when local Astro stops polling (<code>astro dev stop</code>), because Redshift Serverless (4 RPUs) bills RPU-seconds only during active queries and <code>AssetWatcher</code> spawns <strong>0 empty DAG runs</strong>; local Semantic Layer &amp; dbt iteration runs on DuckDB at <strong>$0</strong>. SQS Long Polling (~104k requests/month if kept running 24/7) fits inside the 1M/month AWS Free Tier, backed by a $5/month AWS Budget alert.":
    "<strong>Cơ chế FinOps Minh bạch:</strong> Chi phí compute nhàn rỗi duy trì <strong>$0</strong> khi dừng Astro local (<code>astro dev stop</code>), do Redshift Serverless (4 RPUs) chỉ tính tiền theo giây RPU khi có truy vấn và <code>AssetWatcher</code> tạo <strong>0 lượt chạy rỗng</strong>; việc phát triển Semantic Layer &amp; dbt chạy trực tiếp trên DuckDB ở mức <strong>$0</strong>. SQS Long Polling (~104 nghìn request/tháng nếu bật 24/7) nằm gọn trong AWS Free Tier 1 triệu/tháng, kèm cảnh báo AWS Budget $5/tháng.",

  "5. Live AWS Verification Evidence (<code>5.0.0</code> E2E &rarr; <code>5.4.0</code> Redshift &amp; DuckDB)":
    "5. Bằng chứng Kiểm thử Thực tế (<code>5.0.0</code> E2E &rarr; <code>5.4.0</code> Redshift &amp; DuckDB)",
  "All AWS Console screenshots below were captured live on <code>us-east-1</code> during the <code>5.0.0</code> E2E release verification (Happy Path 17/17 + Empty-CSV Poison Isolation &rarr; DLQ &rarr; CloudWatch Alarms &rarr; SNS Gmail &rarr; DLQ Redrive recovery). Release <code>5.4.0</code> was subsequently <strong>LIVE verified on Amazon Redshift Serverless</strong> (full-refresh <code>PASS=74, WARN=0, ERROR=0</code> in <code>216.19s</code>; incremental <code>PASS=63, WARN=0, ERROR=0</code> in <code>122.74s</code>) with exact MetricFlow parity against local DuckDB <code>$0</code> (<code>PASS=174, WARN=1, ERROR=0</code>), alongside <code>28/28</code> unit tests, <code>5/5</code> DAG pytests, <code>SQLFluff</code>, <code>cfn-lint</code>, and <code>Ruff</code> in GitHub Actions CI.":
    "Toàn bộ ảnh chụp AWS Console bên dưới được ghi lại trực tiếp trên vùng <code>us-east-1</code> trong đợt xác minh E2E bản <code>5.0.0</code> (Luồng chuẩn 17/17 + Cô lập CSV rỗng &rarr; DLQ &rarr; CloudWatch Alarms &rarr; SNS Gmail &rarr; Phục hồi DLQ Redrive). Sau đó bản <code>5.4.0</code> tiếp tục được <strong>xác minh LIVE trên Amazon Redshift Serverless</strong> (full-refresh <code>PASS=74, WARN=0, ERROR=0</code> trong <code>216,19s</code>; incremental <code>PASS=63, WARN=0, ERROR=0</code> trong <code>122,74s</code>), đối chiếu MetricFlow khớp tuyệt đối với DuckDB local <code>$0</code> (<code>PASS=174, WARN=1, ERROR=0</code>), cùng <code>28/28</code> unit tests, <code>5/5</code> DAG pytests, <code>SQLFluff</code>, <code>cfn-lint</code> và <code>Ruff</code> trên GitHub Actions CI.",
  "<strong>Happy Path (17/17 Tasks):</strong> Triggered automatically by <code>AssetWatcher</code> on S3 file arrival with zero scheduled empty runs.":
    "<strong>Luồng chuẩn (17/17 Tasks):</strong> Tự động kích hoạt bởi <code>AssetWatcher</code> khi file lên S3 mà không có lượt chạy rỗng theo lịch.",
  "<strong>Audit Ledger:</strong> <code>ops.pipeline_ingestion_audit</code> logging <code>FAILED</code> (0-row guard) and recovery <code>SWAPPED &rarr; ARCHIVED &rarr; COMPLETED</code>.":
    "<strong>Sổ kiểm toán (Audit Ledger):</strong> Bảng <code>ops.pipeline_ingestion_audit</code> ghi nhận trạng thái <code>FAILED</code> (bị chặn do 0 dòng) và quá trình phục hồi <code>SWAPPED &rarr; ARCHIVED &rarr; COMPLETED</code>.",
  "<strong>Fault Isolation &amp; CloudWatch:</strong> Poison 0-row CSV moved to SQS DLQ after 3 retries, triggering CloudWatch <code>ALARM</code> state.":
    "<strong>Cô lập lỗi &amp; CloudWatch:</strong> File CSV 0 dòng bị đẩy sang SQS DLQ sau 3 lần thử lại, kích hoạt trạng thái <code>ALARM</code> trên CloudWatch.",
  "<strong>SNS Alert Delivery:</strong> Real-time incident notification delivered to Gmail via <code>PipelineAlertTopicPolicy</code> before DLQ Redrive recovery.":
    "<strong>Cảnh báo SNS tức thời:</strong> Thông báo sự cố gửi thẳng về Gmail qua <code>PipelineAlertTopicPolicy</code> trước khi thực hiện DLQ Redrive khôi phục.",
  "LinkedIn Write-up ↗": "Bài phân tích trên LinkedIn ↗",

  "INTERACTIVE SIMULATOR &bull; TEST V5.4.0 FAULT ISOLATION":
    "MÔ PHỎNG TƯƠNG TÁC &bull; KIỂM THỬ CÔ LẬP LỖI V5.4.0",
  "Break &amp; Recover the Pipeline": "Giả lập Sự cố &amp; Khôi phục Pipeline",
  "&#9654; Push Valid Olist Batch": "&#9654; Chạy lô Olist hợp lệ",
  "&#128165; Inject Corrupt File (Test DLQ)": "&#128165; Bơm file lỗi (Test DLQ)",
  "&#8635; Redrive DLQ": "&#8635; Khôi phục DLQ",
  "INGEST": "NẠP DỮ LIỆU",
  "QUEUE": "HÀNG ĐỢI",
  "TRIGGER": "KÍCH HOẠT",
  "ATOMIC SWAP": "HOÁN ĐỔI AN TOÀN",
  "MARTS &amp; ACK": "BẢNG MART &amp; ACK",
  "MAX RETRIES = 3": "THỬ LẠI TỐI ĐA = 3",
  "METRIC BREACH": "VƯỢT NGƯỠNG CHỈ SỐ",
  "INCIDENT": "CẢNH BÁO SỰ CỐ",

  "INTERACTIVE LINEAGE &bull; DBT DOCS &amp; METRICFLOW V5.4.0":
    "LINEAGE TƯƠNG TÁC &bull; DBT DOCS &amp; METRICFLOW V5.4.0",
  "Trace Upstream Sources &amp; Downstream Business KPIs":
    "Truy vết Nguồn Đầu vào &amp; Chỉ số Kinh doanh Đầu ra",
  "Hover or click any node": "Rê chuột hoặc bấm vào bất kỳ node nào",
  "BRONZE (<code>raw_data</code>)": "TẦNG BRONZE (<code>raw_data</code>)",
  "SILVER (<code>public_staging</code>)": "TẦNG SILVER (<code>public_staging</code>)",
  "GOLD MARTS &amp; METRICFLOW": "TẦNG GOLD MARTS &amp; METRICFLOW",
  "GMV &amp; 3-Stage Delivery SLA": "GMV &amp; SLA Giao hàng 3 Chặng",
  "Line-Item Sales &amp; Late Dispatch": "Doanh thu Từng dòng &amp; Giao Trễ",
  "Unique Buyer LTV (96,096)": "LTV Khách Duy nhất (96.096)",
  "Seller SLA Diagnostics (3,095)": "Chẩn đoán SLA Nhà bán (3.095)",

  "BEFORE / AFTER &bull; DRAG SLIDER TO COMPARE":
    "TRƯỚC / SAU &bull; KÉO THANH TRƯỢT ĐỂ SO SÁNH",
  "Raw Olist CSVs &amp; Cron vs. V5.4.0 Star Schema &amp; MetricFlow":
    "CSV Thô &amp; Cron Cố định so với Star Schema &amp; MetricFlow V5.4.0",
  "AFTER &bull; V5.4.0 STAR SCHEMA &amp; METRICFLOW":
    "SAU &bull; STAR SCHEMA &amp; METRICFLOW V5.4.0",
  "BEFORE &bull; RAW CSVs &amp; BATCH CRON": "TRƯỚC &bull; FILE CSV THÔ &amp; CRON",
  "<strong>2-Fact / 3-Dim Star Schema:</strong> <code>fct_orders</code>, <code>fct_order_items</code>, <code>dim_customers</code>, <code>dim_products</code>, <code>dim_sellers</code> + <code>4</code> BI CSVs (49.84 MB).":
    "<strong>Star Schema 2-Fact / 3-Dim:</strong> <code>fct_orders</code>, <code>fct_order_items</code>, <code>dim_customers</code>, <code>dim_products</code>, <code>dim_sellers</code> + <code>4</code> BI CSVs (49,84 MB).",
  "<strong>True Person-Level LTV:</strong> Deduplicated <code>96,096</code> <code>customer_unique_id</code> rows eliminating fan-out &amp; double-counting.":
    "<strong>LTV Đích thực theo Người mua:</strong> Khử trùng còn <code>96.096</code> dòng <code>customer_unique_id</code>, triệt tiêu fan-out &amp; tính trùng.",
  "<strong>Governed Semantic Layer:</strong> <code>5</code> MetricFlow models, <code>36</code> KPIs &amp; <code>5</code> saved queries across Redshift + DuckDB (<code>$0</code>).":
    "<strong>Semantic Layer Chuẩn hóa:</strong> <code>5</code> model MetricFlow, <code>36</code> KPI &amp; <code>5</code> saved queries chạy trên Redshift + DuckDB (<code>$0</code>).",
  "<strong>Event-Driven FinOps:</strong> S3 &rarr; SQS &rarr; Airflow 3 <code>AssetWatcher</code> + Two-Phase atomic swaps (<strong>$0</strong> idle compute).":
    "<strong>FinOps Hướng sự kiện:</strong> S3 &rarr; SQS &rarr; Airflow 3 <code>AssetWatcher</code> + hoán đổi 2 pha nguyên tử (<strong>$0</strong> compute nhàn rỗi).",
  "<strong>3-Layer Data Contracts:</strong> SQS DLQ + <code>4</code> CW Alarms + SNS + <strong>161 dbt tests</strong> + <code>28/28</code> unit tests.":
    "<strong>Hợp đồng Dữ liệu 3 Tầng:</strong> SQS DLQ + <code>4</code> CW Alarms + SNS + <strong>161 dbt tests</strong> + <code>28/28</code> unit tests.",
  "<strong>Fragmented Schema:</strong> <code>9</code> raw CSVs (~120 MB) requiring heavy manual joins per report.":
    "<strong>Schema Phân mảnh:</strong> <code>9</code> file CSV thô (~120 MB) phải join thủ công nặng nề ở mỗi báo cáo.",
  "<strong>Broken Retention KPI:</strong> Olist resets <code>customer_id</code> per order, hiding repeat buyers.":
    "<strong>Sai lệch Retention KPI:</strong> Olist cấp lại <code>customer_id</code> sau mỗi đơn, che khuất khách hàng quay lại.",
  "<strong>Metric Drift &amp; Unsplit SLAs:</strong> Ad-hoc BI formulas disagree; seller vs. carrier delays are unmeasured.":
    "<strong>Lệch Chỉ số &amp; Thiếu Bóc tách SLA:</strong> Công thức BI rời rạc dễ lệch nhau; chưa tách được trễ do nhà bán hay vận chuyển.",
  "<strong>Idle Compute Waste:</strong> Fixed <code>*/5</code> cron polling burns warehouse credits on empty runs.":
    "<strong>Lãng phí Compute Nhàn rỗi:</strong> Lịch cron <code>*/5</code> đốt credit warehouse cho các lượt chạy rỗng.",
  "<strong>Silent Failures:</strong> Poison 0-row feeds fail silently without DLQ or email alerts.":
    "<strong>Lỗi Âm thầm:</strong> File lỗi 0 dòng ngưng trệ lặng lẽ, không có DLQ hay cảnh báo email.",

  "FINOPS &amp; SCALE SIMULATOR &bull; ILLUSTRATIVE MODEL":
    "MÔ PHỎNG FINOPS &amp; QUY MÔ &bull; MÔ HÌNH ƯỚC TÍNH",
  "Monthly Cost vs. Order Volume (<code>100K &rarr; 50M+</code>)":
    "Chi phí Hàng tháng theo Sản lượng Đơn (<code>100K &rarr; 50M+</code>)",
  "Event-Driven Serverless (S3 + SQS + Redshift RPU-s)":
    "Serverless Hướng sự kiện (S3 + SQS + Redshift RPU-s)",
  "Always-On 24/7 Cluster / */5 Cron Baseline":
    "Cụm Cluster Chạy 24/7 / Cron */5 Truyền thống",
  "<strong>System Design Threshold (50M+ rows/mo):</strong> Single-worker Python CSV header checks and monolithic <code>COPY</code> batches hit memory &amp; runtime bottlenecks at 50M+ scale. Recommended evolution: split Bronze ingest onto <strong>AWS Glue / EMR Spark</strong> writing partitioned <strong>Parquet / Iceberg</strong> on S3 before warehouse serving.":
    "<strong>Ngưỡng Kiến trúc (50M+ dòng/tháng):</strong> Kiểm tra CSV đơn luồng bằng Python và các batch <code>COPY</code> lớn sẽ chạm giới hạn bộ nhớ &amp; thời gian ở quy mô 50M+. Hướng nâng cấp kiến trúc: tách tầng ingest Bronze sang <strong>AWS Glue / EMR Spark</strong> ghi file <strong>Parquet / Iceberg</strong> phân vùng trên S3 trước khi đưa vào warehouse.",
  "Illustrative cost estimates assume Redshift Serverless on-demand RPU-seconds, SQS Free Tier (1M req/mo), and <code>dc2.large</code>-class 24/7 cluster comparisons (storage GB/mo &amp; NAT excluded).":
    "Số liệu ước tính minh họa dựa trên mô hình trả phí theo giây RPU của Redshift Serverless, gói Free Tier SQS (1 triệu req/tháng) và cụm chạy 24/7 chuẩn <code>dc2.large</code> (chưa tính phí lưu trữ GB/tháng &amp; NAT).",
};
