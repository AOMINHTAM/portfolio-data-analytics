window.__I18N_VI__ = window.__I18N_VI__ || {};

window.__I18N_VI__["olist-dbt-ae-lab"] = {
  "AE PRACTICE LAB &bull; DBT CORE 1.12 &amp; DUCKDB &bull; CASE STUDY":
    "LAB THỰC HÀNH AE &bull; DBT CORE 1.12 &amp; DUCKDB &bull; CASE STUDY",
  "Olist dbt Analytics Engineering Practice Lab":
    "Lab Thực hành Analytics Engineering với dbt &amp; DuckDB (Olist)",
  "<strong>Role:</strong> Analytics Engineer (Hands-on Practice Lab)":
    "<strong>Vai trò:</strong> Analytics Engineer (Lab tự thực hành từ đầu)",
  "<strong>Timeline:</strong> Dec 2026 (5 Progressive Tickets)":
    "<strong>Thời gian:</strong> 12/2026 (5 Ticket thực hành theo cấp độ)",
  "<strong>Stack:</strong> dbt Core 1.12, DuckDB 1.11, SQL, Python, SQLFluff":
    "<strong>Công nghệ:</strong> dbt Core 1.12, DuckDB 1.11, SQL, Python, SQLFluff",

  "1. Lab Purpose, Dataset &amp; Engineering Scope":
    "1. Mục tiêu Lab, Dữ liệu &amp; Phạm vi Kỹ thuật",
  "<strong>Project Type</strong> Self-Guided Analytics Engineering Practice Lab (Built from Scratch)":
    "<strong>Loại dự án</strong> Lab tự luyện Analytics Engineering (Tự thiết kế &amp; code từ đầu)",
  "<strong>Dataset Source</strong> Olist Brazilian E-Commerce (9 CSVs loaded to DuckDB <code>raw_data.*</code>)":
    "<strong>Nguồn dữ liệu</strong> Olist Brazilian E-Commerce (9 file CSV nạp vào DuckDB <code>raw_data.*</code>)",
  "<strong>Warehouse Scale</strong> 99,441 orders, 112,650 order items, 96,096 unique buyers, 32,951 products":
    "<strong>Quy mô kho dữ liệu</strong> 99.441 đơn hàng, 112.650 món hàng, 96.096 khách hàng, 32.951 sản phẩm",
  "<strong>Verification Status</strong> 14 models, 115 data tests, 3 dbt unit tests, 1 SCD2 snapshot, SQLFluff Exit 0":
    "<strong>Trạng thái kiểm chứng</strong> 14 models, 115 data tests, 3 dbt unit tests, 1 SCD2 snapshot, SQLFluff Exit 0",

  'While the flagship <a href="aws-data-pipeline.html">AWS Event-Driven ELT Pipeline (V5.4.0)</a> focuses on cloud infrastructure and orchestration (CloudFormation, S3, SQS DLQ, Airflow 3, Redshift Serverless), this repository was created as a clean, distraction-free sandbox to sharpen <strong>pure Analytics Engineering craft</strong> locally on DuckDB—without copying old models or delegating SQL/YAML authoring to code generators.':
    'Trong khi dự án trọng điểm <a href="aws-data-pipeline.html">AWS Event-Driven ELT Pipeline (V5.4.0)</a> tập trung vào hạ tầng CloudOps và điều phối (CloudFormation, S3, SQS DLQ, Airflow 3, Redshift Serverless), kho mã nguồn này được tách thành một sandbox gọn nhẹ trên DuckDB để rèn <strong>kỹ năng Analytics Engineering thuần túy</strong>—tự thiết kế và viết tay toàn bộ SQL/YAML thay vì copy từ dự án cũ.',
  'Work was structured into <strong>5 engineering tickets</strong> (<a href="https://github.com/AOMINHTAM/olist-dbt-ae-lab/blob/master/TICKETS.md" target="_blank" rel="noopener noreferrer"><code>TICKETS.md</code></a>), enforcing explicit ERD &amp; grain design before writing each SQL layer and requiring clean <code>dbt build</code> + <code>SQLFluff</code> gates at every milestone.':
    'Quá trình thực hành chia làm <strong>5 ticket kỹ thuật tăng dần</strong> (<a href="https://github.com/AOMINHTAM/olist-dbt-ae-lab/blob/master/TICKETS.md" target="_blank" rel="noopener noreferrer"><code>TICKETS.md</code></a>), bắt buộc chốt ERD và grain trước khi viết SQL ở từng tầng và phải vượt qua toàn bộ cổng kiểm thử <code>dbt build</code> + <code>SQLFluff</code> sau mỗi cột mốc.',

  "2. Medallion Layers, Grain Design &amp; Star Schema":
    "2. Kiến trúc Medallion, Thiết kế Grain &amp; Star Schema",
  "In marketplace order modeling, joining <code>orders</code> directly to <code>order_items</code>, <code>order_payments</code>, and <code>order_reviews</code> creates a multiplicative <code>1-N</code> fan-out that silently inflates LTV and revenue totals. Introducing a dedicated <code>main_intermediate</code> aggregation layer collapses every child entity strictly to <code>1 order_id</code> before joining into Gold marts.":
    "Khi mô hình hóa dữ liệu sàn thương mại điện tử, việc join trực tiếp <code>orders</code> với <code>order_items</code>, <code>order_payments</code> và <code>order_reviews</code> sẽ gây ra lỗi nhân dòng <code>1-N</code> (fan-out) làm đội khống LTV và doanh thu. Tầng <code>main_intermediate</code> đóng vai trò gom toàn bộ bảng con về đúng grain <code>1 order_id</code> trước khi hợp nhất sang tầng Gold.",
  "Layer / Model": "Tầng / Model",
  "Materialization": "Vật chất hóa",
  "Grain": "Độ hạt (Grain)",
  "Verified Rows": "Số dòng đã kiểm chứng",
  "Key Design Pattern": "Kỹ thuật Thiết kế Chính",
  "View": "View",
  "1:1 with source": "1:1 với bảng nguồn",
  "No joins/aggregations; explicit <code>CAST</code>, snake_case naming, column typo cleanup":
    "Không join/gộp nhóm; ép kiểu <code>CAST</code> tường minh, chuẩn hóa <code>snake_case</code>, sửa lỗi tên cột gốc",
  "Pre-aggregates items, split payments (<code>ROW_NUMBER()</code> primary type), and reviews":
    "Gom nhóm món hàng, tách phương thức thanh toán chính bằng <code>ROW_NUMBER()</code> và điểm đánh giá",
  "Enforced Model Contract, <code>IS DISTINCT FROM</code> diff, delivery SLA flags":
    "Bật Model Contract nghiêm ngặt, đối chiếu thay đổi an toàn NULL với <code>IS DISTINCT FROM</code>, gắn cờ SLA giao hàng",
  "Surrogate <code>order_item_key</code>, composite uniqueness test, product &amp; buyer FKs":
    "Tạo surrogate key <code>order_item_key</code>, kiểm thử duy nhất tổ hợp khóa và đầy đủ khóa ngoại",
  "Enforced Model Contract, deduplicated latest address via <code>ROW_NUMBER()</code>":
    "Bật Model Contract, khử trùng lấy địa chỉ đơn hàng gần nhất bằng <code>ROW_NUMBER()</code>",
  "Table": "Table",
  "Portuguese-to-English category translation with <code>coalesce(..., 'unknown')</code> fallback":
    "Dịch tên danh mục từ tiếng Bồ Đào Nha sang tiếng Anh kèm fallback <code>coalesce(..., 'unknown')</code>",
  "Customer state version": "Phiên bản lịch sử khách hàng",
  "Tracks SCD Type 2 changes across <code>city</code>, <code>state</code>, <code>zip_code</code>, <code>customer_segment</code>":
    "Theo dõi lịch sử SCD Type 2 trên các thuộc tính <code>city</code>, <code>state</code>, <code>zip_code</code>, <code>customer_segment</code>",

  "3. Testing Rigor, Contracts &amp; Software Engineering Craft":
    "3. Chuẩn Kiểm thử, Model Contracts &amp; Kỹ thuật Phần mềm",
  "Ticket": "Ticket",
  "Engineering Standard Applied": "Chuẩn Kỹ thuật Áp dụng",
  "Implementation Details": "Chi tiết Triển khai",
  "Source Governance &amp; Generic Tests": "Quản trị Nguồn &amp; Custom Generic Tests",
  "Declared 9 <code>raw_data</code> sources; built custom generic tests <code>composite_unique</code> (for <code>order_reviews</code> and <code>order_items</code>) and <code>non_negative</code>; handled 13 untranslated categories via intentional <code>severity: warn</code>.":
    "Khai báo 9 bảng nguồn <code>raw_data</code>; tự viết generic test <code>composite_unique</code> (cho <code>order_reviews</code> và <code>order_items</code>) và <code>non_negative</code>; xử lý 13 danh mục chưa có bản dịch bằng cấu hình <code>severity: warn</code>.",
  "Accounting Reconciliation Tests": "Kiểm thử Đối soát Kế toán (Singular Tests)",
  "4 singular tests in <code>dbt/tests/</code> verifying <code>fct_orders.total_order_cost == stg_order_items.total_item_value</code> (&le; 0.01), <code>dim_customers.lifetime_spend == fct_orders.total_payment_value</code> (&le; 0.01), item-to-order reconciliation, and SLA flag consistency.":
    "4 bài test đối soát trong <code>dbt/tests/</code> kiểm tra <code>fct_orders.total_order_cost == stg_order_items.total_item_value</code> (&le; 0,01), <code>dim_customers.lifetime_spend == fct_orders.total_payment_value</code> (&le; 0,01), khớp số lượng/giá trị từng món và tính nhất quán của cờ SLA.",
  "Idempotent Incremental &amp; SCD Type 2": "Incremental Idempotent &amp; SCD Type 2",
  "<code>fct_orders</code>, <code>fct_order_items</code>, and <code>dim_customers</code> compare incoming rows against <code>{{ this }}</code> via <code>IS DISTINCT FROM</code> to safely absorb <code>NULL</code> and late-arriving updates across cold-start and incremental runs; <code>snap_customers</code> tracks slow-changing attributes only.":
    "<code>fct_orders</code>, <code>fct_order_items</code> và <code>dim_customers</code> đối chiếu bản ghi mới với <code>{{ this }}</code> qua <code>IS DISTINCT FROM</code> để xử lý an toàn <code>NULL</code> và dữ liệu cập nhật trễ qua cả lần chạy đầu lẫn chạy incremental; <code>snap_customers</code> chỉ theo dõi các thuộc tính chậm đổi.",
  "Contracts, Unit Tests, Exposures &amp; Lint": "Model Contracts, Unit Tests, Exposures &amp; SQLFluff",
  "Enforced schema contracts (<code>contract: { enforced: true }</code>) on <code>fct_orders</code> and <code>dim_customers</code>; wrote 3 isolated dbt unit tests (<code>_unit_tests.yml</code>) mocking pending delivery, multi-tender payments, and customer deduplication; declared <code>olist_executive_dashboard</code> exposure, generated <code>dbt docs</code>, and passed <code>SQLFluff</code>.":
    "Bật kiểm soát lược đồ bắt buộc (<code>contract: { enforced: true }</code>) cho <code>fct_orders</code> và <code>dim_customers</code>; tự viết 3 dbt unit test độc lập (<code>_unit_tests.yml</code>) giả lập đơn chưa giao, thanh toán nhiều phương thức và khử trùng khách hàng; khai báo <code>olist_executive_dashboard</code> trong <code>exposures.yml</code>, sinh <code>dbt docs</code> và đạt chuẩn <code>SQLFluff</code>.",

  "4. Verification Summary &amp; Local Workflow":
    "4. Tổng kết Kiểm chứng &amp; Quy trình Local",
  'Verified end-to-end against DuckDB <code>warehouse.duckdb</code> (loaded via <code>scripts/load_raw_olist.py</code> with portable <code>OLIST_DATA_DIR</code> override) and documented alongside an Airflow production migration guide (<a href="https://github.com/AOMINHTAM/olist-dbt-ae-lab/blob/master/docs/AIRFLOW_DBT_PRODUCTION_GUIDE.md" target="_blank" rel="noopener noreferrer"><code>AIRFLOW_DBT_PRODUCTION_GUIDE.md</code></a>):':
    'Toàn bộ pipeline đã được kiểm chứng end-to-end trên DuckDB <code>warehouse.duckdb</code> (nạp qua <code>scripts/load_raw_olist.py</code> hỗ trợ biến môi trường <code>OLIST_DATA_DIR</code>) kèm tài liệu hướng dẫn mở rộng lên Airflow chuẩn Production (<a href="https://github.com/AOMINHTAM/olist-dbt-ae-lab/blob/master/docs/AIRFLOW_DBT_PRODUCTION_GUIDE.md" target="_blank" rel="noopener noreferrer"><code>AIRFLOW_DBT_PRODUCTION_GUIDE.md</code></a>):',
  "<strong>Isolated Unit Tests:</strong> <code>dbt test --select test_type:unit</code> &rarr; <strong>3/3 PASS</strong> (0 errors, 1.58s, zero database dependency).":
    "<strong>Unit Test độc lập:</strong> <code>dbt test --select test_type:unit</code> &rarr; <strong>3/3 PASS</strong> (0 lỗi, 1,58 giây, không cần kết nối database).",
  "<strong>Full-Refresh &amp; Incremental Build:</strong> <code>dbt build --full-refresh</code> and incremental <code>dbt build</code> &rarr; <strong>132 PASS, 1 expected warning, 0 ERROR</strong> across 14 models, 115 data tests, 3 unit tests, 1 snapshot, and 1 exposure.":
    "<strong>Build Full-Refresh &amp; Incremental:</strong> cả hai lượt chạy <code>dbt build --full-refresh</code> và incremental <code>dbt build</code> đều đạt <strong>132 PASS, 1 warning dự kiến, 0 ERROR</strong> trên 14 models, 115 data tests, 3 unit tests, 1 snapshot và 1 exposure.",
  "<strong>SQL Style &amp; Documentation:</strong> <code>sqlfluff lint dbt/models/ dbt/tests/</code> exited cleanly with code <code>0</code>; <code>dbt docs generate</code> compiled the full catalog and lineage manifest.":
    "<strong>Chuẩn hóa SQL &amp; Tài liệu:</strong> <code>sqlfluff lint dbt/models/ dbt/tests/</code> trả về mã thoát <code>0</code> sạch lỗi; <code>dbt docs generate</code> biên dịch đầy đủ catalog và đồ thị lineage.",
};
