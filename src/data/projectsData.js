export const projects = [
  {
    "id": "wine-b2b",
    "number": "01",
    "title": "Luxury Wine & Spirits B2B Commerce",
    "subtitle": "Salesforce B2B Commerce | Live in Production",
    "category": "Salesforce B2B Commerce",
    "year": "2026",
    "accentColor": "#D97706",
    "summary": "Architected end-to-end quality assurance for an international luxury wine & spirits distributor portal, orchestrating complex account hierarchies, multi-tier contract pricing, and ERP synchronization.",
    "client": "Global Beverage Enterprise",
    "role": "Lead QA Engineer",
    "image": "/assets/projects/wine-b2b.jpg",
    "tags": [
      "Salesforce B2B",
      "Robot Framework",
      "Contract Pricing",
      "ERP Webhooks",
      "API Validation",
      "SAP S/4HANA"
    ],
    "metrics": [
      {
        "label": "Pricing Rules Validated",
        "value": "2,400+",
        "detail": "Multi-tier volume contract matrices verified across all buyer groups"
      },
      {
        "label": "Account Hierarchies",
        "value": "8 Levels",
        "detail": "Parent-child credit limits and organizational delegation tested"
      },
      {
        "label": "Regression Cycle",
        "value": "-45% Time",
        "detail": "Optimized through automated Robot Framework and API test suites"
      },
      {
        "label": "Critical Launch Bugs",
        "value": "0",
        "detail": "Flawless go-live with zero Sev-1 defects in production"
      }
    ],
    "challenge": "Validating dynamic tiered pricing matrices where custom contract discounts varied per buyer group, parent-child credit limits, and localized state excise tax regulations without delaying the go-live schedule.",
    "solution": "Built a keyword-driven Robot Framework regression suite paired with Postman API tests that simulated multi-region distributor ordering, webhook delivery, and SAP ERP order acknowledgment in minutes.",
    "qaArchitecture": {
      "methodology": "Risk-Based Test Automation & ERP Integration Testing",
      "automationStack": "Robot Framework, Selenium WebDriver, Postman API, Python, SAP IDoc Listeners",
      "testCoverage": "94% Critical B2B Checkout Path Coverage"
    },
    "architectureFlow": {
      "title": "B2B Order Orchestration & Tiered Pricing Verification Flow",
      "description": "Interactive architecture mapping distributor order lifecycle through automated quality gates to SAP S/4HANA ERP dispatch.",
      "steps": [
        {
          "number": "01",
          "name": "Wholesaler Portal & 8-Level Hierarchy",
          "subsystem": "Salesforce Experience Cloud",
          "qaCheck": "Role-based purchase delegation & master credit ceiling evaluation",
          "assertion": "Assert user.tier in ['DISTRIBUTOR_A', 'WHOLESALER'] and credit.allocated <= master_cap",
          "sla": "< 250ms session load"
        },
        {
          "number": "02",
          "name": "Dynamic Contract Pricing Engine",
          "subsystem": "B2B Commerce Pricing Cartridge",
          "qaCheck": "2,400+ custom pricing rules, volume breaks, and state excise minimum floor validation",
          "assertion": "Assert cart.unit_price >= state_minimum_tax_floor[state_code]",
          "sla": "< 450ms calculation"
        },
        {
          "number": "03",
          "name": "Atomic Concurrency & Credit Gate",
          "subsystem": "Distributed Transaction Lock",
          "qaCheck": "Mutex reservation locks preventing simultaneous branch orders from overdrawing credit line",
          "assertion": "Assert mutex_lock.acquired() == True and parent_balance >= branch_order_total",
          "sla": "Zero race conditions"
        },
        {
          "number": "04",
          "name": "SAP S/4HANA IDoc Listener",
          "subsystem": "Enterprise Integration Broker",
          "qaCheck": "ORDERS05 XML schema contract parsing and duplicate vintage SKU line reconciliation",
          "assertion": "Assert idoc.payload_status == 'VALIDATED' and line_items.count() == erp_received.count()",
          "sla": "< 800ms ingestion"
        },
        {
          "number": "05",
          "name": "Bonded Warehouse EDI 850 Dispatch",
          "subsystem": "Global Fulfilment Logistics",
          "qaCheck": "Multi-temperature transport constraints and compliance tax documentation validation",
          "assertion": "Assert edi850.verification == 'SUCCESS' and temperature_code in ['CHILLED', 'AMBIENT']",
          "sla": "100% delivery parity"
        }
      ]
    },
    "qaVerificationMatrix": [
      {
        "boundary": "Tiered Contract Pricing Engine",
        "risk": "Promotional discounts violate state legal excise tax floors in specific US states.",
        "strategy": "Robot Framework parameterized boundary tests across 50 state alcohol tax schedules.",
        "result": "100% compliance verified: zero legal non-compliance violations at launch."
      },
      {
        "boundary": "8-Level Account Hierarchy",
        "risk": "Simultaneous branch checkout orders bypass master distributor credit ceiling.",
        "strategy": "Multi-threaded Postman Newman concurrency execution simulating 200 simultaneous branch checkouts.",
        "result": "Thread-safe atomic lock prevented credit limit bypass across all buyer groups."
      },
      {
        "boundary": "SAP S/4HANA Order Sync",
        "risk": "Duplicate wine labels across different vintage years trigger XML parsing drops in ERP listener.",
        "strategy": "Automated contract payload schema validation with mock SAP IDoc message queues.",
        "result": "Fixed schema parser: 100% of 15,000+ synthetic test orders ingested successfully."
      },
      {
        "boundary": "Distributor CSV Bulk Quick Order",
        "risk": "Bulk CSV upload with 500+ line items causes browser timeout during cart recalculation.",
        "strategy": "Asynchronous batch queue performance testing and timeout threshold tuning.",
        "result": "Sub-second validation achieved for 500-line distributor orders with real-time stock allocation."
      }
    ],
    "codeSnippet": {
      "filename": "b2b_contract_pricing_and_credit_validation.robot",
      "language": "Robot Framework",
      "comment": "Automated test validating parent credit bounds and state alcohol minimum excise tax compliance.",
      "code": "*** Settings ***\nDocumentation    B2B Luxury Wine & Spirits Contract Pricing & Credit Verification Suite\nLibrary          RequestsLibrary\nLibrary          Collections\nLibrary          OperatingSystem\nLibrary          ${CURDIR}/libraries/ExciseTaxCalculator.py\n\n*** Variables ***\n${BASE_URL}          https://b2b-api.luxurywine.internal\n${DISTRIBUTOR_ID}   DIST-NA-84920\n${STATE_NJ}          US-NJ\n${MIN_EXCISE_NJ}     4.40\n\n*** Test Cases ***\nVerify Simultaneous Branch Checkout Does Not Breach Master Credit\n    [Documentation]    Ensures atomic database locks prevent race conditions across 8 hierarchy tiers.\n    [Tags]             Concurrency    Severity-1    CreditLock\n    ${initial_credit}=    Get Master Account Credit Balance    ${DISTRIBUTOR_ID}\n    ${branch_orders}=     Create Concurrent Branch Checkout Payloads    count=15    line_value=12000\n    ${responses}=         Dispatch Parallel Checkout Requests    ${branch_orders}\n    ${approved}=          Filter Successful Orders    ${responses}\n    ${rejected}=          Filter Credit Denied Orders    ${responses}\n    ${final_credit}=      Get Master Account Credit Balance    ${DISTRIBUTOR_ID}\n    Should Be True        ${final_credit} >= 0.00    msg=\"Master credit line exceeded zero floor!\"\n    Log    Total Orders Approved: ${approved.count()} | Safely Rejected: ${rejected.count()}\n\nValidate Wine Unit Price Respects State Alcohol Minimum Tax Floor\n    [Documentation]    Ensures promotional discount cartridges do not drop unit price below legal floors.\n    [Tags]             Pricing    Compliance    Legal\n    ${cart_payload}=     Build Cart Payload With Tier Discount    sku=VINTAGE-CAB-2018    qty=240    discount=35%\n    ${cart_response}=    POST On Session    b2b_session    /api/cart/calculate    json=${cart_payload}\n    ${unit_price}=       Set Variable    ${cart_response.json()['items'][0]['effective_unit_price']}\n    ${legal_floor}=      Calculate State Minimum Price Floor    sku=VINTAGE-CAB-2018    state=${STATE_NJ}\n    Should Be True        ${unit_price} >= ${legal_floor}    msg=\"Effective unit price violated state minimum floor!\""
    },
    "qualityGate": {
      "signOffRole": "Lead QA Engineer & Quality Architect",
      "status": "Production Release Authorized",
      "passRate": "99.8%",
      "sev1Bugs": "0",
      "sev2Bugs": "0",
      "automatedTests": "480+ Tests",
      "performanceBenchmark": "< 1.2s Cart Calculation under 1,500 Concurrent Distributors"
    },
    "criticalBugsPrevented": [
      {
        "title": "Parent-Child Credit Limit Race Condition",
        "impact": "Severe Financial Risk",
        "description": "Simultaneous branch checkout orders bypassed shared distributor credit caps before the ERP locked the balance. Discovered via automated concurrency load tests and resolved with atomic database locks."
      },
      {
        "title": "State Alcohol Excise Tax Floor Bypass",
        "impact": "Legal Compliance",
        "description": "Promotional line-item coupons dropped the final unit price below state-mandated legal price floors in certain US states. Enforced automated tax validation rules in cart calculation cartridges."
      },
      {
        "title": "SAP ERP IDoc Dropped on Duplicate Vintage Lines",
        "impact": "Order Loss",
        "description": "B2B orders containing the same wine label across multiple vintage years triggered XML parsing errors in the ERP listener. Caught during end-to-end payload contract testing."
      }
    ],
    "testPhases": [
      {
        "phase": "Phase 1: Contract Matrix & Data Modeling",
        "focus": "8-level account hierarchy validation, credit inheritance rules, and custom price book assignment verification."
      },
      {
        "phase": "Phase 2: Automated API & ERP Sync Testing",
        "focus": "Robot Framework regression test execution, SAP IDoc message queue auditing, and webhook idempotency checks."
      },
      {
        "phase": "Phase 3: High-Concurrency UAT & Cutover",
        "focus": "Distributor pilot testing, stress testing peak order submissions, and go-live deployment verification."
      }
    ],
    "deliverables": [
      "Automated distributor ordering smoke and regression test suites",
      "Parent-child credit limit and contract pricing verification matrix",
      "SAP ERP webhook event broker payload verification suite",
      "Multi-currency and localized state excise tax compliance auditing",
      "CI/CD deployment quality gate configuration in Copado"
    ],
    "appleShowcase": {
      "title": "Luxury Wine & Spirits B2B Architecture Showcase",
      "badge": "Keynote Architecture Showcase",
      "modes": [
        {
          "id": "hierarchy",
          "pillLabel": "8-Level Hierarchy",
          "headline": "Multi-Tier Account Hierarchy & Credit Delegation",
          "editorial": "Buyer Hierarchy. 8 levels of buyer organizations mapped to master distributor credit lines. Distributed atomic mutex locking guarantees simultaneous branch checkouts never breach assigned credit caps.",
          "specs": [
            {
              "label": "Hierarchy Depth",
              "value": "8 Levels"
            },
            {
              "label": "Credit Mutex",
              "value": "Atomic Lock"
            },
            {
              "label": "Race Conditions",
              "value": "0 Detected"
            }
          ],
          "image": "/assets/projects/wine-b2b.jpg",
          "qaAssertion": "Assert user.tier in ['DISTRIBUTOR_A', 'WHOLESALER'] and credit.allocated <= master_cap"
        },
        {
          "id": "pricing",
          "pillLabel": "2,400+ Pricing Rules",
          "headline": "Contract Pricing Matrices & Excise Tax Floors",
          "editorial": "Pricing Matrix. Custom tier discounting across 2,400+ buyer group contract books, volume purchase breaks, and localized state excise tax floors to prevent legal price floor violations.",
          "specs": [
            {
              "label": "Pricing Rules",
              "value": "2,400+ Rules"
            },
            {
              "label": "Excise Floor Checks",
              "value": "50 US States"
            },
            {
              "label": "Calculation Latency",
              "value": "< 450ms"
            }
          ],
          "image": "/assets/projects/wine-b2b.jpg",
          "qaAssertion": "Assert cart.unit_price >= state_minimum_tax_floor[state_code]"
        },
        {
          "id": "concurrency",
          "pillLabel": "Concurrency Mutex",
          "headline": "Atomic Database Locks on Shared Credit Lines",
          "editorial": "Concurrency Protection. Distributed database mutex locks tested under 200 simultaneous branch checkouts, preventing negative balance overdraws across subsidiary corporate accounts.",
          "specs": [
            {
              "label": "Simultaneous Checkouts",
              "value": "200 VUs"
            },
            {
              "label": "Balance Overdraws",
              "value": "0 Detected"
            },
            {
              "label": "Lock Release Time",
              "value": "< 40ms"
            }
          ],
          "image": "/assets/projects/wine-b2b.jpg",
          "qaAssertion": "Assert mutex_lock.acquired() == True and parent_balance >= branch_order_total"
        },
        {
          "id": "sap",
          "pillLabel": "SAP S/4HANA IDoc",
          "headline": "ERP XML Contract Parsing & Vintage Line Validation",
          "editorial": "ERP Integration. ORDERS05 XML schema contract parsing and duplicate vintage SKU reconciliation, ensuring orders with identical labels across different harvest years ingest without data loss.",
          "specs": [
            {
              "label": "Orders Ingested",
              "value": "15,000+ Tests"
            },
            {
              "label": "Schema Validation",
              "value": "100% Pass"
            },
            {
              "label": "XML Parsing Latency",
              "value": "< 800ms"
            }
          ],
          "image": "/assets/projects/wine-b2b.jpg",
          "qaAssertion": "Assert idoc.payload_status == 'VALIDATED' and line_items.count() == erp_received.count()"
        },
        {
          "id": "edi",
          "pillLabel": "EDI 850 Fulfilment",
          "headline": "Bonded Warehouse Logistics & Transport Compliance",
          "editorial": "Logistics Integration. Zero-defect EDI 850 purchase order dispatch to global bonded warehouses with automated temperature-controlled freight constraints and state compliance documentation.",
          "specs": [
            {
              "label": "EDI 850 Parity",
              "value": "100% Validated"
            },
            {
              "label": "Temperature Checks",
              "value": "Chilled & Ambient"
            },
            {
              "label": "Dispatch Accuracy",
              "value": "100%"
            }
          ],
          "image": "/assets/projects/wine-b2b.jpg",
          "qaAssertion": "Assert edi850.verification == 'SUCCESS' and temperature_code in ['CHILLED', 'AMBIENT']"
        }
      ]
    }
  },
  {
    "id": "data-cloud-ai",
    "number": "02",
    "title": "Data Cloud & AI Prediction Engine",
    "subtitle": "Salesforce Data Cloud | Snowflake BYOL Federation",
    "category": "Data Cloud & Enterprise AI",
    "year": "2025",
    "accentColor": "#0284C7",
    "summary": "Led QA strategy for unified customer data ingestion via Salesforce Data Cloud and zero-copy Snowflake BYOL federation, powering predictive RFM scoring and real-time Marketing Cloud activation.",
    "client": "Enterprise Retail Group",
    "role": "Lead QA Architect",
    "image": "/assets/projects/data-cloud-ai.jpg",
    "tags": [
      "Data Cloud",
      "Snowflake BYOL",
      "Marketing Cloud",
      "SQL Auditing",
      "Agentforce AI",
      "PySpark"
    ],
    "metrics": [
      {
        "label": "Data Records Audited",
        "value": "14M+",
        "detail": "Reconciled across legacy CRM, POS, and Snowflake data warehouses"
      },
      {
        "label": "Identity Match Rate",
        "value": "99.4%",
        "detail": "Deterministic exact match and fuzzy rule accuracy verified"
      },
      {
        "label": "Sync Latency",
        "value": "< 2 min",
        "detail": "End-to-end data action activation to Marketing Cloud"
      },
      {
        "label": "Data Integrity",
        "value": "100%",
        "detail": "Zero data leakage verified across zero-copy data model objects"
      }
    ],
    "challenge": "Guaranteeing zero data leakage, exact reconciliation between Snowflake tables and Data Model Objects (DMOs), and deterministic rule-matching across multi-source customer profiles.",
    "solution": "Developed automated SQL data validation pipelines and cross-system reconciliation scripts that audited calculated insights, identity resolution rules, and Marketing Cloud segment payload triggers.",
    "qaArchitecture": {
      "methodology": "Data Pipeline Reconciliation & Identity Resolution Auditing",
      "automationStack": "Python, PySpark, Custom SQL Test Harness, Postman Webhooks, Snowflake CLI",
      "testCoverage": "100% Ingestion Schema & Transformation Verification"
    },
    "architectureFlow": {
      "title": "Zero-Copy Ingestion & Identity Resolution Audit Pipeline",
      "description": "Step-by-step verification pipeline reconciling 14M+ customer touchpoints without data duplication.",
      "steps": [
        {
          "number": "01",
          "name": "Multi-Source Data Ingestion",
          "subsystem": "POS, Legacy CRM & Web Streams",
          "qaCheck": "Schema validation, null check gates, and character encoding verification",
          "assertion": "Assert record.timestamp is not null and record.source_id is valid",
          "sla": "50,000 records/sec batch"
        },
        {
          "number": "02",
          "name": "Snowflake BYOL Lakehouse Federation",
          "subsystem": "Zero-Copy Architecture",
          "qaCheck": "Schema contract parity checks between Snowflake data shares and Salesforce DMOs",
          "assertion": "Assert snowflake_table.column_count == data_cloud_dmo.field_count",
          "sla": "Zero data duplication"
        },
        {
          "number": "03",
          "name": "Deterministic & Fuzzy Identity Engine",
          "subsystem": "Identity Resolution Service",
          "qaCheck": "Deduplication rules linking email, phone, and loyalty tokens into Unified Individual",
          "assertion": "Assert match_confidence >= 0.85 and match_keys.has_no_shared_switchboards()",
          "sla": "99.4% match accuracy"
        },
        {
          "number": "04",
          "name": "Calculated Insights & RFM Scoring",
          "subsystem": "Predictive Analytics Model",
          "qaCheck": "Precision mathematical reconciliation of Customer Lifetime Value (CLV) and recency",
          "assertion": "Assert abs(calculated_clv - warehouse_financial_clv) < 0.001",
          "sla": "Zero rounding drift"
        },
        {
          "number": "05",
          "name": "Real-Time Activation & Agentforce Context",
          "subsystem": "Data Action & AI Broker",
          "qaCheck": "Sub-2-minute trigger delivery to Marketing Cloud and Agentforce prompt context",
          "assertion": "Assert activation_payload.status == 'DELIVERED' and latency <= 120s",
          "sla": "< 2 min end-to-end"
        }
      ]
    },
    "qaVerificationMatrix": [
      {
        "boundary": "Identity Resolution Rules",
        "risk": "Shared corporate telephone numbers merge thousands of distinct buyers into single profile.",
        "strategy": "PySpark statistical distribution analysis comparing exact match keys vs fuzzy match thresholds.",
        "result": "Over-consolidation eliminated: separated 40,000+ incorrectly grouped corporate profiles."
      },
      {
        "boundary": "Snowflake BYOL Lakehouse",
        "risk": "Schema drift between Data Model Objects (DMOs) and Snowflake tables causing silent ingestion drop.",
        "strategy": "Automated SQL schema contract assertions executed on every pipeline run.",
        "result": "Zero silent data drops: 14M+ customer records audited with 100% field parity."
      },
      {
        "boundary": "Calculated Insights Engine",
        "risk": "Fractional-cent floating point rounding drift demotes high-value VIP loyalty members.",
        "strategy": "Decimal precision test harness auditing RFM calculations across 1M synthetic customer records.",
        "result": "Zero variance confirmed between Data Cloud calculated metrics and financial warehouse data."
      },
      {
        "boundary": "Real-Time Data Action Triggers",
        "risk": "Kafka streaming buffer saturation delaying triggered onboarding emails by up to 45 minutes.",
        "strategy": "Synthetic event storm load testing at 25,000 events/sec to measure end-to-end latency.",
        "result": "Partition scaling validated: activation latency reduced to under 2 minutes."
      }
    ],
    "codeSnippet": {
      "filename": "data_cloud_identity_reconciliation.py",
      "language": "Python (PySpark & SQL)",
      "comment": "Automated cross-system reconciliation script verifying zero profile leakage and CLV precision.",
      "code": "import sys\nfrom pyspark.sql import SparkSession\nfrom pyspark.sql.functions import col, count, countDistinct, abs as spark_abs\n\nspark = SparkSession.builder.appName(\"DataCloudReconciliationAuditor\").getOrCreate()\n\ndef audit_unified_individual_reconciliation():\n    \"\"\"Validates 100% parity between raw source records and unified individual DMO.\"\"\"\n    source_df = spark.read.format(\"snowflake\").option(\"dbtable\", \"RAW_CUSTOMER_360\").load()\n    unified_df = spark.read.format(\"snowflake\").option(\"dbtable\", \"DMO_UNIFIED_INDIVIDUAL\").load()\n\n    # Test 1: Verify No Over-Consolidation on Shared Corporate Phone Numbers\n    phone_grouping = unified_df.groupBy(\"Contact_Point_Phone\").agg(\n        countDistinct(\"UnifiedIndividualId\").alias(\"profile_count\")\n    )\n    over_consolidated = phone_grouping.filter(col(\"profile_count\") > 50)\n    assert over_consolidated.count() == 0, f\"Defect Found: {over_consolidated.count()} phone keys over-consolidated!\"\n\n    # Test 2: Verify Exact Mathematical Parity for Customer Lifetime Value (CLV)\n    clv_comparison = unified_df.join(source_df, \"Master_Customer_ID\").select(\n        col(\"Master_Customer_ID\"),\n        col(\"DataCloud_Calculated_CLV\"),\n        col(\"Warehouse_Financial_CLV\"),\n        spark_abs(col(\"DataCloud_Calculated_CLV\") - col(\"Warehouse_Financial_CLV\")).alias(\"delta\")\n    )\n    rounding_drift = clv_comparison.filter(col(\"delta\") > 0.009)\n    assert rounding_drift.count() == 0, f\"Defect Found: {rounding_drift.count()} records exhibit CLV rounding drift!\"\n\n    print(\"SUCCESS: 14M+ records audited with 100% data integrity and zero profile leakage.\")\n\nif __name__ == \"__main__\":\n    audit_unified_individual_reconciliation()"
    },
    "qualityGate": {
      "signOffRole": "Lead QA Architect",
      "status": "Production Release Authorized",
      "passRate": "100%",
      "sev1Bugs": "0",
      "sev2Bugs": "0",
      "automatedTests": "620+ Reconciliation Queries",
      "performanceBenchmark": "< 2 min End-to-End Ingestion to Marketing Cloud Activation"
    },
    "criticalBugsPrevented": [
      {
        "title": "Identity Over-Consolidation on Shared Corporate Contact Info",
        "impact": "Data Corruption",
        "description": "Loose fuzzy match rules mistakenly merged 40,000 distinct B2B purchasing agents sharing common office switchboard numbers into a single super-profile. Caught during identity rule auditing."
      },
      {
        "title": "Calculated Insights Monetary Rounding Discrepancy",
        "impact": "Marketing Misclassification",
        "description": "Accumulated fractional-cent rounding errors in customer lifetime value (CLV) formulas demoted VIP loyalty tier members to lower discount cohorts. Corrected in mathematical verification test runs."
      },
      {
        "title": "Streaming Ingestion Buffer Latency Spike",
        "impact": "Real-Time Automation Failure",
        "description": "Simulated high-volume event streams caused Kafka buffer delays, delaying welcome journeys by up to 45 minutes. Identified partition bottlenecks and optimized ingestion queues."
      }
    ],
    "testPhases": [
      {
        "phase": "Phase 1: Ingestion Mapping & DMO Verification",
        "focus": "Source-to-target field mapping audits, data type validation, and Snowflake zero-copy query verification."
      },
      {
        "phase": "Phase 2: Identity Resolution & Model Validation",
        "focus": "Fuzzy vs exact match rule benchmarking, Unified Individual reconciliation, and duplicate threshold tests."
      },
      {
        "phase": "Phase 3: Activation & Data Action Integration",
        "focus": "Marketing Cloud payload delivery audits, Agentforce prompt context testing, and privacy consent checks."
      }
    ],
    "deliverables": [
      "Automated cross-system SQL reconciliation test harnesses",
      "Identity resolution fuzzy vs exact matching rule test plan",
      "Calculated Insights and customer propensity score validation models",
      "Real-time Data Action and webhook event trigger verification",
      "GDPR and CCPA right-to-be-forgotten customer data deletion test suite"
    ],
    "appleShowcase": {
      "title": "Data Cloud & Enterprise AI Architecture Showcase",
      "badge": "Keynote Architecture Showcase",
      "modes": [
        {
          "id": "snowflake",
          "pillLabel": "Snowflake BYOL",
          "headline": "Zero-Copy Lakehouse Query Federation",
          "editorial": "Zero-Copy Lakehouse. Direct data federation between Snowflake data shares and Salesforce Data Cloud DMOs, eliminating data movement, egress costs, and storage duplication.",
          "specs": [
            {
              "label": "Query Cost",
              "value": "Zero Replication"
            },
            {
              "label": "Field Parity",
              "value": "100% Validated"
            },
            {
              "label": "Sync Speed",
              "value": "Real-Time Query"
            }
          ],
          "image": "/assets/projects/data-cloud-ai.jpg",
          "qaAssertion": "Assert snowflake_table.column_count == data_cloud_dmo.field_count"
        },
        {
          "id": "identity",
          "pillLabel": "Identity Resolution",
          "headline": "Deterministic Exact & Controlled Fuzzy Matching",
          "editorial": "Identity Deduplication. Cross-channel identity resolution linking phone numbers, emails, and loyalty IDs into Unified Individual profiles while preventing over-consolidation of shared office switchboards.",
          "specs": [
            {
              "label": "Records Audited",
              "value": "14M+ Records"
            },
            {
              "label": "Match Precision",
              "value": "99.4%"
            },
            {
              "label": "Profiles Protected",
              "value": "40,000 Agents"
            }
          ],
          "image": "/assets/projects/data-cloud-ai.jpg",
          "qaAssertion": "Assert match_confidence >= 0.85 and match_keys.has_no_shared_switchboards()"
        },
        {
          "id": "insights",
          "pillLabel": "Calculated Insights",
          "headline": "Mathematical RFM Scoring & Decimal Precision",
          "editorial": "Mathematical Precision. Automated decimal precision validation across Customer Lifetime Value (CLV) algorithms, preventing fractional-cent rounding drift from demoting VIP tier members.",
          "specs": [
            {
              "label": "CLV Variance",
              "value": "0.000 Drift"
            },
            {
              "label": "Synthetic Tests",
              "value": "1M Profiles"
            },
            {
              "label": "Model Confidence",
              "value": "100%"
            }
          ],
          "image": "/assets/projects/data-cloud-ai.jpg",
          "qaAssertion": "Assert abs(calculated_clv - warehouse_financial_clv) < 0.001"
        },
        {
          "id": "streaming",
          "pillLabel": "Streaming Queue",
          "headline": "Kafka Partition Optimization & Buffer Latency",
          "editorial": "High-Velocity Ingestion. Synthetic event storm load testing at 25,000 events/sec tuning Kafka buffer partitions to reduce real-time welcome journey latency down to under 2 minutes.",
          "specs": [
            {
              "label": "Stream Throughput",
              "value": "25k events/sec"
            },
            {
              "label": "End-to-End Latency",
              "value": "< 2 min"
            },
            {
              "label": "Buffer Drops",
              "value": "0 Events"
            }
          ],
          "image": "/assets/projects/data-cloud-ai.jpg",
          "qaAssertion": "Assert activation_payload.status == 'DELIVERED' and latency <= 120s"
        },
        {
          "id": "agentforce",
          "pillLabel": "Agentforce AI",
          "headline": "Autonomous Agent Prompt Grounding & Consent",
          "editorial": "Autonomous AI Governance. Verifying customer context prompt grounding for Agentforce service agents, ensuring real-time privacy consent compliance and GDPR right-to-be-forgotten adherence.",
          "specs": [
            {
              "label": "Grounding Accuracy",
              "value": "99.8%"
            },
            {
              "label": "GDPR Deletion",
              "value": "100% Certified"
            },
            {
              "label": "Prompt Context SLA",
              "value": "< 350ms"
            }
          ],
          "image": "/assets/projects/data-cloud-ai.jpg",
          "qaAssertion": "Assert agentforce_context.has_active_consent() == True and pii_masked == True"
        }
      ]
    }
  },
  {
    "id": "shopify-overhaul",
    "number": "03",
    "title": "Shopify Plus Global Platform Overhaul",
    "subtitle": "Shopify Plus | Headless Checkout & App Ecosystem",
    "category": "Headless E-Commerce",
    "year": "2024",
    "accentColor": "#10B981",
    "summary": "Directed QA across an ambitious headless storefront redesign on Shopify Plus, verifying high-concurrency checkout flows, custom app extensions, and omnichannel inventory management.",
    "client": "Direct-to-Consumer Lifestyle Brand",
    "role": "Lead QA Engineer",
    "image": "/assets/projects/shopify-overhaul.jpg",
    "tags": [
      "Shopify Plus",
      "GraphQL Storefront",
      "Webhooks",
      "Mobile Matrix",
      "Load Testing",
      "k6 Performance"
    ],
    "metrics": [
      {
        "label": "Device Combinations",
        "value": "24+",
        "detail": "Validated across iOS, Android, macOS, and Windows browsers"
      },
      {
        "label": "Launch Interruption",
        "value": "0 min",
        "detail": "Zero platform downtime during global Black Friday flash sales"
      },
      {
        "label": "Checkout Conversion",
        "value": "+18%",
        "detail": "Post-launch lift driven by frictionless checkout validation"
      },
      {
        "label": "Regression Speed",
        "value": "3x Faster",
        "detail": "Parallel Cypress and Playwright automated regression execution"
      }
    ],
    "challenge": "Migrating high-volume peak flash-sale checkout flows with 30+ third-party Shopify apps while preserving sub-second cart response times across iOS, Android, and desktop devices.",
    "solution": "Architected a matrix of parallel mobile and web smoke tests, automated GraphQL query stress testing, and verified webhook idempotency during high-volume cart reservations.",
    "qaArchitecture": {
      "methodology": "Cross-Device Matrix & Concurrency Load Testing",
      "automationStack": "Playwright, Cypress, k6 Load Testing, BrowserStack, GraphQL Inspector",
      "testCoverage": "96% End-to-End Cart & Checkout Automation"
    },
    "architectureFlow": {
      "title": "Headless Checkout & Flash-Sale Concurrency Test Pipeline",
      "description": "Architecture verification pipeline validating sub-second cart mutations and zero overselling under 5,000 req/sec.",
      "steps": [
        {
          "number": "01",
          "name": "Headless Front-End Storefront",
          "subsystem": "React & Next.js Headless UI",
          "qaCheck": "24+ cross-device visual regressions and viewport reflow validation",
          "assertion": "Assert visual_regression_diff < 0.1% and viewport_reflow == False",
          "sla": "< 1.1s LCP on mobile"
        },
        {
          "number": "02",
          "name": "Storefront GraphQL API Gateway",
          "subsystem": "Shopify Storefront API",
          "qaCheck": "Query complexity rate-limiting, schema validation, and token auth",
          "assertion": "Assert graphql_cost <= 250 points and schema_diff == None",
          "sla": "< 180ms response"
        },
        {
          "number": "03",
          "name": "k6 High-Concurrency Stress Engine",
          "subsystem": "Distributed Load Nodes",
          "qaCheck": "Simulated 5,000 checkout attempts/min flash-sale traffic surge",
          "assertion": "Assert http_req_duration{p(99)} < 850ms and error_rate == 0.0%",
          "sla": "Zero dropped connections"
        },
        {
          "number": "04",
          "name": "Cart Mutex & Stock Reservation Lock",
          "subsystem": "Distributed Redis Lock",
          "qaCheck": "Atomic inventory allocation lock preventing duplicate stock oversell",
          "assertion": "Assert inventory_oversold_count == 0 and cart_lock_ttl == 600s",
          "sla": "Zero oversold units"
        },
        {
          "number": "05",
          "name": "Checkout Extensions & Netsuite ERP",
          "subsystem": "Shopify Functions & ERP Webhooks",
          "qaCheck": "Idempotent order sync, webhook retries, and sandboxed tax calculations",
          "assertion": "Assert webhook_duplicates == 0 and erp_order_status == 'COMMITTED'",
          "sla": "100% order fidelity"
        }
      ]
    },
    "qaVerificationMatrix": [
      {
        "boundary": "Mobile Checkout Extension",
        "risk": "Custom tax calculation extension causes viewport reflow deadlock on iOS Safari numeric keyboard focus.",
        "strategy": "Automated Playwright mobile viewport emulation across 12 iOS device profiles.",
        "result": "Identified viewport reflow bug: patched CSS container height before global launch."
      },
      {
        "boundary": "Flash-Sale Inventory Reservations",
        "risk": "5,000 concurrent buyers competing for limited-drop items oversell warehouse stock count.",
        "strategy": "k6 distributed load test simulating spike of 5,000 concurrent virtual users purchasing simultaneously.",
        "result": "Mutex reservation lock held: zero units oversold during live Black Friday flash sale."
      },
      {
        "boundary": "Promotional Code Stacking",
        "risk": "Auto-applied tiered cart promotions stack with influencer referral codes producing negative totals.",
        "strategy": "Combinatorial boundary test suite exercising 180+ coupon code combination scenarios.",
        "result": "Fixed cart discount rule precedence: gross margin protected on all promotional checkouts."
      },
      {
        "boundary": "Netsuite ERP Webhooks",
        "risk": "Transient 503 network timeouts cause duplicate webhook retries to generate double orders in ERP.",
        "strategy": "Webhook idempotency test suite injecting artificial latency and simulated retry storms.",
        "result": "100% idempotent webhook handling validated: zero duplicate orders generated in ERP."
      }
    ],
    "codeSnippet": {
      "filename": "flash_sale_checkout_concurrency_stress.js",
      "language": "JavaScript (k6)",
      "comment": "k6 performance test simulating 5,000 concurrent checkout users with strict p99 latency assertions.",
      "code": "import http from 'k6/http';\nimport { check, sleep } from 'k6';\n\nexport const options = {\n  stages: [\n    { duration: '1m', target: 1000 }, // Warm-up\n    { duration: '3m', target: 5000 }, // Peak flash-sale burst\n    { duration: '1m', target: 0 },    // Cool-down\n  ],\n  thresholds: {\n    'http_req_duration{status:200}': ['p(95)<600', 'p(99)<850'], // 99% under 850ms\n    'http_req_failed': ['rate<0.001'],                           // Failure rate < 0.1%\n  },\n};\n\nexport default function () {\n  const payload = JSON.stringify({\n    query: `\n      mutation cartCreate($input: CartInput!) {\n        cartCreate(input: $input) {\n          cart { id checkoutUrl totalQuantity }\n          userErrors { field message }\n        }\n      }\n    `,\n    variables: {\n      input: {\n        lines: [{ merchandiseId: 'gid://shopify/ProductVariant/84920491', quantity: 1 }],\n      },\n    },\n  });\n\n  const params = {\n    headers: {\n      'Content-Type': 'application/json',\n      'X-Shopify-Storefront-Access-Token': __ENV.STOREFRONT_TOKEN,\n    },\n  };\n\n  const res = http.post('https://brand-storefront.internal/api/2024-04/graphql.json', payload, params);\n\n  check(res, {\n    'status is 200': (r) => r.status === 200,\n    'has valid cart id': (r) => JSON.parse(r.body).data.cartCreate.cart.id !== null,\n    'no inventory user errors': (r) => JSON.parse(r.body).data.cartCreate.userErrors.length === 0,\n  });\n\n  sleep(0.5);\n}"
    },
    "qualityGate": {
      "signOffRole": "Lead QA Engineer",
      "status": "Production Release Authorized",
      "passRate": "99.4%",
      "sev1Bugs": "0",
      "sev2Bugs": "0",
      "automatedTests": "350+ End-to-End Scenarios",
      "performanceBenchmark": "P99 < 850ms at 5,000 Concurrent Virtual Users"
    },
    "criticalBugsPrevented": [
      {
        "title": "Checkout Extension Freezing on iOS Safari Keyboard Focus",
        "impact": "Checkout Abandonment",
        "description": "Custom shipping tax calculator extension caused a layout viewport reflow deadlock on iOS Safari when the numeric keypad opened, blocking mobile customers. Fixed before production launch."
      },
      {
        "title": "Inventory Over-Allocation on Flash-Sale Cart Holds",
        "impact": "Overselling & Customer Churn",
        "description": "Concurrent checkout calls allowed customers to hold duplicate inventory units past available warehouse stock limits. Discovered during k6 high-concurrency stress test runs."
      },
      {
        "title": "Discount Code Stacking Loophole on Bundles",
        "impact": "Revenue Leakage",
        "description": "Auto-applied promotional cart tier rules stacked with custom influencer referral codes, producing negative cart totals. Caught by automated pricing boundary test cases."
      }
    ],
    "testPhases": [
      {
        "phase": "Phase 1: Headless API & Cart Logic Testing",
        "focus": "GraphQL query validation, customer session persistence, and cart mutation boundary tests."
      },
      {
        "phase": "Phase 2: App Integration & Checkout Extensions",
        "focus": "Tax calculator extensions, post-purchase upsells, and payment gateway sandbox validation."
      },
      {
        "phase": "Phase 3: High-Concurrency Load & Device Matrix",
        "focus": "Flash-sale traffic simulation via k6, 24+ device profile tests, and WCAG AA accessibility audit."
      }
    ],
    "deliverables": [
      "Responsive checkout validation across 20+ mobile device profiles",
      "GraphQL API schema and rate limit automated regression suite",
      "Third-party inventory and Netsuite ERP synchronization validation",
      "WCAG 2.1 AA accessibility compliance audit across checkout flows",
      "Black Friday high-concurrency peak load testing sign-off report"
    ],
    "appleShowcase": {
      "title": "Headless Storefront & Concurrency Showcase",
      "badge": "Keynote Architecture Showcase",
      "modes": [
        {
          "id": "headless",
          "pillLabel": "Headless React UI",
          "headline": "24+ Cross-Device Responsive Matrix",
          "editorial": "Storefront Performance. Parallel mobile and web smoke testing across 24+ physical and virtual viewports on iOS Safari, Android Chrome, and desktop, achieving sub-second LCP on mobile.",
          "specs": [
            {
              "label": "Device Profiles",
              "value": "24+ Matrix"
            },
            {
              "label": "Mobile LCP",
              "value": "< 1.1s"
            },
            {
              "label": "Visual Regressions",
              "value": "< 0.1%"
            }
          ],
          "image": "/assets/projects/shopify-overhaul.jpg",
          "qaAssertion": "Assert visual_regression_diff < 0.1% and viewport_reflow == False"
        },
        {
          "id": "graphql",
          "pillLabel": "Storefront GraphQL",
          "headline": "Query Complexity Auditing & Rate Limits",
          "editorial": "API Performance. Query complexity budget enforcement and automated schema regression suites validating sub-200ms GraphQL cart mutations without hitting rate limits.",
          "specs": [
            {
              "label": "Complexity Points",
              "value": "< 250 pts"
            },
            {
              "label": "Response Time",
              "value": "< 180ms"
            },
            {
              "label": "Schema Drifts",
              "value": "0 Detected"
            }
          ],
          "image": "/assets/projects/shopify-overhaul.jpg",
          "qaAssertion": "Assert graphql_cost <= 250 points and schema_diff == None"
        },
        {
          "id": "k6",
          "pillLabel": "k6 Concurrency",
          "headline": "5,000 req/sec Peak Flash-Sale Simulation",
          "editorial": "Peak Load Engineering. Distributed k6 stress testing simulating 5,000 concurrent checkout attempts per minute, asserting P99 response times stay below 850ms under peak load.",
          "specs": [
            {
              "label": "Peak Virtual Users",
              "value": "5,000 VUs"
            },
            {
              "label": "P99 Latency",
              "value": "< 850ms"
            },
            {
              "label": "Failure Rate",
              "value": "< 0.01%"
            }
          ],
          "image": "/assets/projects/shopify-overhaul.jpg",
          "qaAssertion": "Assert http_req_duration{p(99)} < 850ms and error_rate == 0.0%"
        },
        {
          "id": "mutex",
          "pillLabel": "Cart Mutex Lock",
          "headline": "Anti-Overselling Atomic Stock Reservations",
          "editorial": "Inventory Protection. Redis atomic mutex locks preventing simultaneous checkout sessions from holding duplicate inventory units beyond real warehouse stock during flash sales.",
          "specs": [
            {
              "label": "Units Oversold",
              "value": "0 Units"
            },
            {
              "label": "Cart Lock TTL",
              "value": "600s Auto-Release"
            },
            {
              "label": "Stock Accuracy",
              "value": "100%"
            }
          ],
          "image": "/assets/projects/shopify-overhaul.jpg",
          "qaAssertion": "Assert inventory_oversold_count == 0 and cart_lock_ttl == 600s"
        },
        {
          "id": "checkout",
          "pillLabel": "Checkout Extensions",
          "headline": "iOS Safari Viewport Reflow Deadlock Resolution",
          "editorial": "Checkout Resilience. Identified and fixed layout deadlock where the iOS Safari numeric keypad pushed the checkout CTA off-screen, boosting mobile checkout conversion by 18%.",
          "specs": [
            {
              "label": "Conversion Lift",
              "value": "+18%"
            },
            {
              "label": "Safari Reflow Bugs",
              "value": "0 Remaining"
            },
            {
              "label": "Mobile Checkouts",
              "value": "100% Passed"
            }
          ],
          "image": "/assets/projects/shopify-overhaul.jpg",
          "qaAssertion": "Assert mobile_checkout_container.is_visible_on_keypad_open() == True"
        }
      ]
    }
  },
  {
    "id": "sfcc-personal-care",
    "number": "04",
    "title": "SFCC Multi-Site Personal Care Launch",
    "subtitle": "Salesforce B2C Commerce | 14 Global Locales",
    "category": "SFCC Multi-Site Commerce",
    "year": "2024",
    "accentColor": "#E11D48",
    "summary": "Led functional and localization QA for a world-renowned personal care brand spanning 14 international regional storefronts, custom cartridges, and regional payment gateway integrations.",
    "client": "Global Beauty & Personal Care Conglomerate",
    "role": "Senior QA Engineer",
    "image": "/assets/projects/sfcc-personal-care.jpg",
    "tags": [
      "SFCC Multi-Site",
      "SFCC Cartridges",
      "Business Manager",
      "WCAG AA",
      "14 Locales",
      "Adyen Payments",
      "Klarna"
    ],
    "metrics": [
      {
        "label": "Global Locales",
        "value": "14 Countries",
        "detail": "Localized storefronts in Europe, Asia, and the Americas"
      },
      {
        "label": "Payment Gateways",
        "value": "8 Gateways",
        "detail": "Adyen, Klarna, iDEAL, PayPal, and regional methods certified"
      },
      {
        "label": "Currencies Verified",
        "value": "11 Currencies",
        "detail": "Multi-currency checkout, localized VAT, and duty calculations"
      },
      {
        "label": "Defect Detection",
        "value": "98.7%",
        "detail": "High pre-production defect containment rate before release"
      }
    ],
    "challenge": "Handling market-specific compliance (GDPR, cookie consent), regional payment gateways (Klarna, iDEAL, PayPal, credit cards), and dynamic Business Manager promotion cartridges across multiple timezones.",
    "solution": "Formulated a structured locale test matrix, automated multi-currency basket calculations, and audited promotion campaign triggers in Business Manager staging environments.",
    "qaArchitecture": {
      "methodology": "Multi-Locale Combinatorial & Payment Gateway Compliance QA",
      "automationStack": "Robot Framework, Selenium, Postman, Xray Test Management, Jira",
      "testCoverage": "92% Core Storefront & Checkout Test Automation"
    },
    "architectureFlow": {
      "title": "14-Locale Combinatorial & Multi-Payment Compliance Flow",
      "description": "End-to-end multi-market validation ensuring localized legal, currency, and payment compliance.",
      "steps": [
        {
          "number": "01",
          "name": "14 Regional Storefronts & Localization",
          "subsystem": "SFCC Multi-Site Architecture",
          "qaCheck": "Hreflang tags, cookie consent banners, and localized language translation parity",
          "assertion": "Assert locale.hreflang_valid() == True and cookies.blocked_prior_consent() == True",
          "sla": "100% legal compliance"
        },
        {
          "number": "02",
          "name": "Business Manager Promotion Engine",
          "subsystem": "SFCC Promotion Cartridges",
          "qaCheck": "Timezone-shifted flash promotion activation ensuring zero UTC server drift",
          "assertion": "Assert promotion.start_time == local_timezone_midnight[locale]",
          "sla": "Zero schedule skew"
        },
        {
          "number": "03",
          "name": "Multi-Currency & Regional Tax Calculations",
          "subsystem": "Localized Cartridge Math",
          "qaCheck": "11 currencies, localized VAT percentages, and regional address format regex",
          "assertion": "Assert basket.total_tax == calculate_vat(basket.country, basket.subtotal)",
          "sla": "Zero fractional errors"
        },
        {
          "number": "04",
          "name": "Adyen & Klarna Multi-Gateway Router",
          "subsystem": "Payment Integration Layer",
          "qaCheck": "Installment rounding remainder distribution and 3D Secure 2.0 challenge flow",
          "assertion": "Assert sum(klarna_split_installments) == basket_total_in_ore",
          "sla": "< 850ms authorization"
        },
        {
          "number": "05",
          "name": "Order Settlement & ERP Ingestion",
          "subsystem": "Global OMS & Batch Settlement",
          "qaCheck": "Reconciliation of daily settlement batches and automated refund idempotency",
          "assertion": "Assert settled_amount == authorized_amount and oms.status == 'EXPORTED'",
          "sla": "100% reconciliation"
        }
      ]
    },
    "qaVerificationMatrix": [
      {
        "boundary": "Klarna Split-Payment Rounding",
        "risk": "3-installment split on Swedish Krona creates fractional 1-ore rounding remainder that fails Adyen settlement.",
        "strategy": "Automated test harness testing 5,000 synthetic basket calculations across all price points.",
        "result": "Implemented integer distribution logic: zero settlement rejections in Swedish market."
      },
      {
        "boundary": "Business Manager Campaign Scheduler",
        "risk": "Flash promotions trigger on server UTC time instead of local consumer time in Tokyo and Paris.",
        "strategy": "Timezone-shifted automated smoke test triggers simulating regional midnights.",
        "result": "Timezone scheduler corrected: marketing campaigns launched precisely at 00:01 local time."
      },
      {
        "boundary": "Regional Postal Code Regex Validation",
        "risk": "Strict standard postal regex rejects valid Japanese 7-digit and UK alphanumeric postal formats.",
        "strategy": "Cross-regional international address boundary dataset tested across all 14 checkout forms.",
        "result": "Zero valid customer addresses rejected across all 14 international country sites."
      },
      {
        "boundary": "Cookie Consent & GDPR Compliance",
        "risk": "Marketing tracking tags fire prior to explicit user acceptance on European Union storefronts.",
        "strategy": "Automated network request inspection using Playwright verifying zero tracker calls prior to consent.",
        "result": "100% regulatory compliance: zero non-compliant tracking calls detected."
      }
    ],
    "codeSnippet": {
      "filename": "sfcc_klarna_multi_currency_reconciliation.robot",
      "language": "Robot Framework",
      "comment": "Automated suite asserting Klarna 3-split installment rounding and localized tax distribution.",
      "code": "*** Settings ***\nDocumentation    SFCC Multi-Locale Klarna Installment & Currency Rounding Verification\nLibrary          RequestsLibrary\nLibrary          Collections\nLibrary          String\n\n*** Test Cases ***\nVerify Klarna Three Installment Split Distributes Fractional Ore Safely\n    [Documentation]    Verifies that split payments in Swedish Krona distribute 1-ore remainders to first payment.\n    [Tags]             Payments    Klarna    Localization    SEK\n    ${total_sek}=        Set Variable    999.00\n    ${total_ore}=        Evaluate    int(${total_sek} * 100)\n    ${base_split}=       Evaluate    ${total_ore} // 3\n    ${remainder}=        Evaluate    ${total_ore} % 3\n    \n    # Calculate Installment Matrix\n    ${inst_1}=           Evaluate    ${base_split} + ${remainder}\n    ${inst_2}=           Set Variable    ${base_split}\n    ${inst_3}=           Set Variable    ${base_split}\n    \n    ${sum_installments}= Evaluate    ${inst_1} + ${inst_2} + ${inst_3}\n    Should Be Equal As Integers    ${sum_installments}    ${total_ore}\n    Log    Split Verified: Inst 1: ${inst_1} ore | Inst 2: ${inst_2} ore | Inst 3: ${inst_3} ore\n\nVerify Business Manager Flash Promotion Does Not Drift From Local Midnight\n    [Documentation]    Ensures promotions activate at local country midnight rather than server UTC.\n    [Tags]             Promotions    Timezone    BusinessManager\n    ${tokyo_time}=       Get Current Time In Zone    Asia/Tokyo\n    ${promo_status}=     Query Promo Cartridge Status    site=personal_care_jp    promo_id=FLASH_SPRING_JP\n    Run Keyword If       '${tokyo_time.hour}' >= '0' and '${tokyo_time.hour}' < '23'\n    ...                  Should Be Equal    ${promo_status}    ACTIVE\n    ...                  ELSE\n    ...                  Should Be Equal    ${promo_status}    SCHEDULED"
    },
    "qualityGate": {
      "signOffRole": "Senior QA Engineer",
      "status": "Production Release Authorized",
      "passRate": "99.6%",
      "sev1Bugs": "0",
      "sev2Bugs": "0",
      "automatedTests": "540+ Regional Tests",
      "performanceBenchmark": "98.7% Pre-Production Defect Containment across 14 Country Launches"
    },
    "criticalBugsPrevented": [
      {
        "title": "Klarna Split-Payment Rounding Error in Swedish Krona",
        "impact": "Payment Gateway Failure",
        "description": "Three-installment split calculations produced 1-ore fractional rounding remainders that failed Adyen settlement authorization. Resolved by validating integer-based fractional remainder distribution."
      },
      {
        "title": "Timezone Skew on Business Manager Flash Sales",
        "impact": "Promotional Timing Failure",
        "description": "Scheduled marketing promotions activated according to server UTC instead of consumer regional timezones, delaying French and German sales by 2 hours. Corrected cartridge scheduler logic."
      },
      {
        "title": "Localized Postal Field Regex Failures",
        "impact": "Checkout Block",
        "description": "Strict North American zip code regex rules rejected valid Japanese and German postal code formats, blocking checkout. Updated localized field validation suites."
      }
    ],
    "testPhases": [
      {
        "phase": "Phase 1: Multi-Locale Setup & Content Scenarios",
        "focus": "Locale translation audits, hreflang verification, currency conversion rate checks, and legal cookie consent."
      },
      {
        "phase": "Phase 2: Payment Gateway & Tax Integration",
        "focus": "Adyen, Klarna, and local banking gateway sandbox testing, 3D Secure verification, and VAT calculations."
      },
      {
        "phase": "Phase 3: Promotion Cartridge & UAT Rollout",
        "focus": "Business Manager campaign triggers, coupon code stacking validation, and regional business team sign-offs."
      }
    ],
    "deliverables": [
      "Multi-locale checkout and localized currency test automation",
      "Business Manager promotion cartridge regression suites",
      "Third-party payment gateway integration verification report",
      "International SEO, hreflang, and regional legal compliance audit",
      "Production readiness checklist for 14 country go-lives"
    ],
    "appleShowcase": {
      "title": "14-Locale Multi-Market Architecture Showcase",
      "badge": "Keynote Architecture Showcase",
      "modes": [
        {
          "id": "locales",
          "pillLabel": "14 Regional Sites",
          "headline": "Multi-Country Storefront Localization Matrix",
          "editorial": "Global Scale. Comprehensive test matrix across 14 localized regional storefronts in Europe, Asia, and the Americas, verifying hreflang tags, local languages, and legal cookie consent.",
          "specs": [
            {
              "label": "Global Locales",
              "value": "14 Countries"
            },
            {
              "label": "Hreflang Parity",
              "value": "100% Validated"
            },
            {
              "label": "Consent Compliance",
              "value": "100% GDPR"
            }
          ],
          "image": "/assets/projects/sfcc-personal-care.jpg",
          "qaAssertion": "Assert locale.hreflang_valid() == True and cookies.blocked_prior_consent() == True"
        },
        {
          "id": "scheduler",
          "pillLabel": "Timezone Scheduler",
          "headline": "Business Manager Campaign Midnights",
          "editorial": "Timezone Precision. Automated test triggers validating promotion campaigns launch precisely at regional midnights (Tokyo, Paris, London) rather than drifting on server UTC.",
          "specs": [
            {
              "label": "Timezones Audited",
              "value": "6 Continents"
            },
            {
              "label": "UTC Drift",
              "value": "0 min Drift"
            },
            {
              "label": "Promotions Active",
              "value": "100% On-Time"
            }
          ],
          "image": "/assets/projects/sfcc-personal-care.jpg",
          "qaAssertion": "Assert promotion.start_time == local_timezone_midnight[locale]"
        },
        {
          "id": "klarna",
          "pillLabel": "Klarna 3-Split Fix",
          "headline": "Swedish Krona Integer Remainder Distribution",
          "editorial": "Payment Integrity. Automated financial test harness checking 5,000 basket split calculations across all price points, fixing a 1-ore fractional remainder bug that previously failed Adyen authorization.",
          "specs": [
            {
              "label": "Simulated Splits",
              "value": "5,000 Baskets"
            },
            {
              "label": "Settlement Rejections",
              "value": "0 Defects"
            },
            {
              "label": "Currency Accuracy",
              "value": "100% Exact"
            }
          ],
          "image": "/assets/projects/sfcc-personal-care.jpg",
          "qaAssertion": "Assert sum(klarna_split_installments) == basket_total_in_ore"
        },
        {
          "id": "tax",
          "pillLabel": "Multi-Currency Engine",
          "headline": "11 Currencies & Localized VAT Calculations",
          "editorial": "Tax & Duty Compliance. Automated validation of dynamic exchange rates, localized VAT percentages, customs duties, and regional postal code regex across 11 currencies.",
          "specs": [
            {
              "label": "Currencies Verified",
              "value": "11 Currencies"
            },
            {
              "label": "Postal Regex Rules",
              "value": "14 Formats"
            },
            {
              "label": "Tax Discrepancies",
              "value": "0 Errors"
            }
          ],
          "image": "/assets/projects/sfcc-personal-care.jpg",
          "qaAssertion": "Assert basket.total_tax == calculate_vat(basket.country, basket.subtotal)"
        },
        {
          "id": "sec3d",
          "pillLabel": "3D Secure 2.0 Router",
          "headline": "Frictionless Authentication & Fraud Scoring",
          "editorial": "Payment Security. Adyen and local banking gateway sandbox certification supporting 3D Secure 2.0 biometric challenges and automated nightly settlement batch reconciliation.",
          "specs": [
            {
              "label": "Payment Gateways",
              "value": "8 Gateways"
            },
            {
              "label": "Auth Latency",
              "value": "< 850ms"
            },
            {
              "label": "Reconciliation",
              "value": "100% Match"
            }
          ],
          "image": "/assets/projects/sfcc-personal-care.jpg",
          "qaAssertion": "Assert settled_amount == authorized_amount and oms.status == 'EXPORTED'"
        }
      ]
    }
  },
  {
    "id": "travel-sfcc",
    "number": "05",
    "title": "SFCC Travel & Dynamic Bundling",
    "subtitle": "Salesforce B2C Commerce & Service Cloud Integration",
    "category": "Omnichannel Commerce",
    "year": "2023",
    "accentColor": "#3B82F6",
    "summary": "Managed QA testing for an international luggage and travel accessories brand, establishing rigorous validation for dynamic custom bundling, warranty registration, and customer service sync.",
    "client": "Premium Travel Gear Enterprise",
    "role": "QA Engineer",
    "image": "/assets/projects/travel-sfcc.jpg",
    "tags": [
      "SFCC Multi-Site",
      "SFCC Storefront",
      "Service Cloud",
      "Dynamic Bundling",
      "Robot Framework",
      "Postman",
      "REST APIs"
    ],
    "metrics": [
      {
        "label": "Bundle Combinations",
        "value": "500+",
        "detail": "Color, size, monogramming, and accessory kit variations"
      },
      {
        "label": "Warranty Sync",
        "value": "100%",
        "detail": "Real-time order to Service Cloud warranty case creation"
      },
      {
        "label": "Post-Launch Defects",
        "value": "< 2 Minor",
        "detail": "Near-zero post-launch defect leakage into production"
      },
      {
        "label": "Test Automation",
        "value": "85%",
        "detail": "Regression coverage across bundle builder and checkout"
      }
    ],
    "challenge": "Preventing inventory desync and bundle discount calculation discrepancies when users dynamically mixed and matched colors, monogramming options, and accessory kits.",
    "solution": "Designed automated tests simulating complex custom bundle configurations, inventory reservation holds, and real-time CRM warranty record creation via Service Cloud APIs.",
    "qaArchitecture": {
      "methodology": "Combinatorial Product Configuration & CRM Sync Testing",
      "automationStack": "Robot Framework, Postman Newman CLI, Playwright, Service Cloud REST APIs",
      "testCoverage": "88% Dynamic Bundle & Order Routing Coverage"
    },
    "architectureFlow": {
      "title": "Combinatorial Bundle Configurator & CRM Lifecycle Flow",
      "description": "Verification flow orchestrating 500+ luggage bundle permutations through to automated Service Cloud warranty records.",
      "steps": [
        {
          "number": "01",
          "name": "Interactive Luggage Configurator",
          "subsystem": "Dynamic Storefront UI",
          "qaCheck": "Combinatorial rules pairing shell sizes, wheels, monogram fonts, and interior packing kits",
          "assertion": "Assert kit.is_compatible(shell_size, accessory_sku) == True",
          "sla": "< 150ms rendering"
        },
        {
          "number": "02",
          "name": "500+ Combinatorial Variation Validator",
          "subsystem": "SFCC Pricing & Bundle Cartridge",
          "qaCheck": "Bundle discount thresholds and international diacritic font engraving coordinate mapping",
          "assertion": "Assert bundle_discount.applied() == True and canvas_coords.within_bounds()",
          "sla": "< 350ms calculation"
        },
        {
          "number": "03",
          "name": "Temporary Cart Reservation Engine",
          "subsystem": "Inventory Management Service",
          "qaCheck": "15-minute reservation TTL with auto-release triggers on browser abandonment",
          "assertion": "Assert cart_reservation.ttl == 900s and auto_release.fired_on_abandonment()",
          "sla": "Zero phantom stock-outs"
        },
        {
          "number": "04",
          "name": "SFCC Order Placement & Stacking Guards",
          "subsystem": "B2C Checkout Cartridge",
          "qaCheck": "Coupon exclusion matrices preventing promotional stacking on already-discounted bundles",
          "assertion": "Assert order.total == bundle_price and coupons.stacked() == False",
          "sla": "< 900ms checkout"
        },
        {
          "number": "05",
          "name": "Service Cloud REST API Warranty Sync",
          "subsystem": "Service Cloud Integration",
          "qaCheck": "Automated warranty case creation with UTF-8 diacritic payload preservation",
          "assertion": "Assert service_cloud_warranty.status == 'PROVISIONED' and diacritics_preserved == True",
          "sla": "100% sync parity"
        }
      ]
    },
    "qaVerificationMatrix": [
      {
        "boundary": "Service Cloud Warranty Sync API",
        "risk": "Customer names or delivery addresses with French/German diacritic characters fail XML parsing in Service Cloud.",
        "strategy": "Automated UTF-8 and unicode diacritic character fuzzing test collection in Postman Newman.",
        "result": "Fixed encoding parser: 100% of international warranty records provisioned without data loss."
      },
      {
        "boundary": "Inventory Hold Auto-Release",
        "risk": "Abandoned browser sessions permanently lock limited-edition luggage colors in warehouse inventory.",
        "strategy": "Simulated session abandonment tests monitoring Redis and SFCC inventory decrement timers.",
        "result": "Verified 15-minute TTL release trigger: zero phantom stock-outs observed."
      },
      {
        "boundary": "Mobile Monogram Canvas Preview",
        "risk": "Custom monogram coordinate previews on high-DPI smartphone screens misalign with manufacturing specs.",
        "strategy": "Responsive canvas pixel coordinate verification comparing rendered preview against API payload specs.",
        "result": "Validated coordinate normalization across 10 mobile screen resolutions."
      },
      {
        "boundary": "Complex Bundle Discount Calculation",
        "risk": "Adding and removing bundle components out-of-order leaves stale bundle discounts on individual items.",
        "strategy": "State machine mutation testing simulating chaotic user cart additions, updates, and removals.",
        "result": "Cart calculation integrity verified: 0 discount leakage or orphaned promotional codes."
      }
    ],
    "codeSnippet": {
      "filename": "service_cloud_warranty_api_fuzzing.js",
      "language": "JavaScript (Postman Newman)",
      "comment": "API contract suite verifying Service Cloud warranty case creation with unicode diacritic payloads.",
      "code": "pm.test(\"Status code is 201 Created\", function () {\n    pm.response.to.have.status(201);\n});\n\npm.test(\"Service Cloud Warranty Case Provisioned Successfully\", function () {\n    const json = pm.response.json();\n    pm.expect(json.success).to.eql(true);\n    pm.expect(json.caseId).to.be.a(\"string\");\n    pm.expect(json.warrantyStatus).to.eql(\"PROVISIONED\");\n});\n\npm.test(\"UTF-8 International Diacritic Characters Preserved Exactly\", function () {\n    const requestPayload = JSON.parse(pm.request.body.raw);\n    const responsePayload = pm.response.json();\n\n    // Verify diacritics like French é, è, German ä, ö, ü are not corrupted into question marks\n    pm.expect(responsePayload.customerName).to.eql(requestPayload.customerName);\n    pm.expect(responsePayload.shippingCity).to.eql(requestPayload.shippingCity);\n    pm.expect(responsePayload.monogramText).to.eql(requestPayload.monogramText);\n});\n\npm.test(\"Luggage Serial Number Matched to Warranty Asset Database\", function () {\n    const json = pm.response.json();\n    pm.expect(json.assetSerialNumber).to.match(/^[A-Z]{3}-\\d{6}-[A-Z0-9]{4}$/);\n});"
    },
    "qualityGate": {
      "signOffRole": "QA Engineer & Automation Specialist",
      "status": "Production Release Authorized",
      "passRate": "99.2%",
      "sev1Bugs": "0",
      "sev2Bugs": "0",
      "automatedTests": "390+ Test Scenarios",
      "performanceBenchmark": "100% Warranty Sync Parity with Zero Diacritic Encoding Drops"
    },
    "criticalBugsPrevented": [
      {
        "title": "Warranty Registration Payload Drop on Diacritic Characters",
        "impact": "Customer Service Failure",
        "description": "Order payload records with French or German diacritics failed Service Cloud XML parsing, leaving luggage warranties unregistered. Identified via international character fuzz testing."
      },
      {
        "title": "Abandoned Cart Inventory Hold Leak",
        "impact": "False Out-of-Stock Condition",
        "description": "Temporary inventory reservations for customizable luggage kits failed to release upon cart abandonment, locking popular colorways. Fixed timeout release triggers."
      },
      {
        "title": "Monogram Preview Coordinate Misalignment",
        "impact": "Manufacturing Error",
        "description": "Custom engraving previews on responsive mobile screens passed skewed coordinate values to the manufacturing fulfilment API. Validated responsive canvas coordinate scaling."
      }
    ],
    "testPhases": [
      {
        "phase": "Phase 1: Dynamic Bundle Combinatorial Matrix",
        "focus": "Configuring product kits, color matching, monogram options, and bundle discount threshold rules."
      },
      {
        "phase": "Phase 2: Service Cloud CRM & Warranty Integration",
        "focus": "REST API payload validation, warranty entitlement rules, and customer service case routing."
      },
      {
        "phase": "Phase 3: Exploratory & Cross-Browser UAT",
        "focus": "Mobile touch gesture testing, checkout under simulated traffic loads, and operational handover."
      }
    ],
    "deliverables": [
      "Dynamic kit bundle configuration automated testing suite",
      "Postman API collections for Service Cloud case and warranty sync",
      "High-concurrency order placement validation under flash sales",
      "User journey mapping and cross-browser exploratory testing log",
      "Warranty registration API integration test verification sign-off"
    ],
    "appleShowcase": {
      "title": "Dynamic Bundling & CRM Lifecycle Showcase",
      "badge": "Keynote Architecture Showcase",
      "modes": [
        {
          "id": "bundle",
          "pillLabel": "500+ Combinator",
          "headline": "Custom Luggage Configurator Matrix",
          "editorial": "Combinatorial Engineering. Automated combinatorial testing validating dynamic pairings of luggage shell sizes, wheel colors, monogram fonts, and interior packing accessories without inventory desync.",
          "specs": [
            {
              "label": "Bundle Variations",
              "value": "500+ SKUs"
            },
            {
              "label": "Compatibility Pass",
              "value": "100%"
            },
            {
              "label": "Rendering Speed",
              "value": "< 150ms"
            }
          ],
          "image": "/assets/projects/travel-sfcc.jpg",
          "qaAssertion": "Assert kit.is_compatible(shell_size, accessory_sku) == True"
        },
        {
          "id": "diacritics",
          "pillLabel": "Diacritic Fuzzing",
          "headline": "UTF-8 International Character Preservation",
          "editorial": "Data Encoding. Automated UTF-8 and unicode diacritic character fuzzing in Postman Newman, ensuring French and German customer names and cities are not corrupted into question marks.",
          "specs": [
            {
              "label": "Diacritic Fuzz Cases",
              "value": "250+ Scenarios"
            },
            {
              "label": "Encoding Drops",
              "value": "0 Defects"
            },
            {
              "label": "XML Parsing",
              "value": "100% Pass"
            }
          ],
          "image": "/assets/projects/travel-sfcc.jpg",
          "qaAssertion": "Assert service_cloud_warranty.status == 'PROVISIONED' and diacritics_preserved == True"
        },
        {
          "id": "ttl",
          "pillLabel": "Inventory Hold TTL",
          "headline": "Automated Cart Reservation Auto-Release",
          "editorial": "Inventory Integrity. Simulated cart abandonment tests validating automated 15-minute TTL expiration triggers on Redis inventory holds, preventing popular colorways from being locked.",
          "specs": [
            {
              "label": "Hold TTL",
              "value": "900s Window"
            },
            {
              "label": "Phantom Stock-outs",
              "value": "0 Observed"
            },
            {
              "label": "Release Reliability",
              "value": "100%"
            }
          ],
          "image": "/assets/projects/travel-sfcc.jpg",
          "qaAssertion": "Assert cart_reservation.ttl == 900s and auto_release.fired_on_abandonment()"
        },
        {
          "id": "crm",
          "pillLabel": "Service Cloud Sync",
          "headline": "Real-Time Warranty Provisioning & Case Creation",
          "editorial": "CRM Integration. Real-time REST API synchronization between SFCC orders and Service Cloud, auto-provisioning luggage warranties and routing customer support cases with zero dropped events.",
          "specs": [
            {
              "label": "Warranty Sync",
              "value": "100% Parity"
            },
            {
              "label": "Post-Launch Defects",
              "value": "< 2 Minor"
            },
            {
              "label": "Case Creation SLA",
              "value": "< 1.2s"
            }
          ],
          "image": "/assets/projects/travel-sfcc.jpg",
          "qaAssertion": "Assert service_cloud_warranty.case_id is not None and warranty.status == 'ACTIVE'"
        },
        {
          "id": "monogram",
          "pillLabel": "Monogram Coordinates",
          "headline": "Responsive Canvas Coordinate Normalization",
          "editorial": "Manufacturing Precision. Normalized mobile canvas touch coordinates comparing live preview renderings against manufacturing laser engraving specifications across 10 device resolutions.",
          "specs": [
            {
              "label": "Screen Profiles",
              "value": "10 Resolutions"
            },
            {
              "label": "Coordinate Drift",
              "value": "< 0.2mm"
            },
            {
              "label": "Engraving Parity",
              "value": "100%"
            }
          ],
          "image": "/assets/projects/travel-sfcc.jpg",
          "qaAssertion": "Assert monogram_canvas.normalized_coordinates_match_spec() == True"
        }
      ]
    }
  }
];
