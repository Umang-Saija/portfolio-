export const projects = [
  {
    id: "wine-b2b",
    number: "01",
    title: "Luxury Wine & Spirits B2B Commerce",
    subtitle: "Salesforce B2B Commerce · Live in Production",
    category: "Salesforce B2B Commerce",
    year: "2026",
    summary: "Architected end-to-end quality assurance for an international luxury wine & spirits distributor portal, orchestrating complex account hierarchies, multi-tier contract pricing, and ERP synchronization.",
    client: "Global Beverage Enterprise",
    role: "Lead QA Engineer",
    image: "/assets/projects/wine-b2b.jpg",
    tags: ["Salesforce B2B", "Robot Framework", "Contract Pricing", "ERP Webhooks", "API Validation"],
    metrics: [
      { label: "Pricing Rules Validated", value: "2,400+" },
      { label: "Account Hierarchies", value: "8 Levels" },
      { label: "Regression Cycle", value: "-45% Time" },
      { label: "Critical Launch Bugs", value: "0" }
    ],
    challenge: "Validating dynamic tiered pricing matrices where custom contract discounts varied per buyer group, parent-child credit limits, and localized state excise tax regulations without delaying the go-live schedule.",
    solution: "Built a keyword-driven Robot Framework regression suite paired with Postman API tests that simulated multi-region distributor ordering, webhook delivery, and SAP ERP order acknowledgment in minutes.",
    deliverables: [
      "Automated distributor ordering smoke & regression test suites",
      "Parent-child credit limit & contract pricing test matrix",
      "ERP webhook event broker payload verification suite",
      "Multi-currency & localized VAT compliance auditing"
    ]
  },
  {
    id: "data-cloud-ai",
    number: "02",
    title: "Data Cloud & AI Prediction Engine",
    subtitle: "Salesforce Data Cloud · Snowflake BYOL Federation",
    category: "Data Cloud & Enterprise AI",
    year: "2025",
    summary: "Led QA strategy for unified customer data ingestion via Salesforce Data Cloud and zero-copy Snowflake BYOL federation, powering predictive RFM scoring and real-time Marketing Cloud activation.",
    client: "Enterprise Retail Group",
    role: "Lead QA Architect",
    image: "/assets/projects/data-cloud-ai.jpg",
    tags: ["Data Cloud", "Snowflake BYOL", "Marketing Cloud", "SQL Auditing", "Agentforce AI"],
    metrics: [
      { label: "Data Records Audited", value: "14M+" },
      { label: "Identity Match Rate", value: "99.4%" },
      { label: "Sync Latency", value: "< 2 min" },
      { label: "Data Integrity", value: "100%" }
    ],
    challenge: "Guaranteeing zero data leakage, exact reconciliation between Snowflake tables and Data Model Objects (DMOs), and deterministic rule-matching across multi-source customer profiles.",
    solution: "Developed automated SQL data validation pipelines and cross-system reconciliation scripts that audited calculated insights, identity resolution rules, and Marketing Cloud segment payload triggers.",
    deliverables: [
      "Automated cross-system SQL reconciliation test harnesses",
      "Identity resolution fuzzy vs exact matching rule test plan",
      "Calculated Insights & propensity score validation models",
      "Real-time Data Action & webhook event trigger verification"
    ]
  },
  {
    id: "shopify-overhaul",
    number: "03",
    title: "Shopify Plus Global Platform Overhaul",
    subtitle: "Shopify Plus · Headless Checkout & App Integrations",
    category: "Headless E-Commerce",
    year: "2024",
    summary: "Directed QA across an ambitious headless storefront redesign on Shopify Plus, verifying high-concurrency checkout flows, custom app extensions, and omnichannel inventory management.",
    client: "Direct-to-Consumer Lifestyle Brand",
    role: "Lead QA Engineer",
    image: "/assets/projects/shopify-overhaul.jpg",
    tags: ["Shopify Plus", "GraphQL Storefront", "Webhooks", "Mobile Matrix", "Load Testing"],
    metrics: [
      { label: "Device Combinations", value: "24+" },
      { label: "Launch Interruption", value: "0 min" },
      { label: "Checkout Conversion", value: "+18%" },
      { label: "Regression Speed", value: "3x Faster" }
    ],
    challenge: "Migrating high-volume peak flash-sale checkout flows with 30+ 3rd-party Shopify apps while preserving sub-second cart response times across iOS, Android, and desktop devices.",
    solution: "Architected a matrix of parallel mobile and web smoke tests, automated GraphQL query stress testing, and verified webhook idempotency during high-volume cart reservations.",
    deliverables: [
      "Responsive checkout validation across 20+ mobile device profiles",
      "GraphQL API schema & rate limit automated regression suite",
      "Third-party inventory & ERP synchronization validation",
      "WCAG 2.1 AA accessibility compliance audit across checkout flows"
    ]
  },
  {
    id: "sfcc-personal-care",
    number: "04",
    title: "SFCC Multi-Site Personal Care Launch",
    subtitle: "Salesforce B2C Commerce · 14 Global Locales",
    category: "Global E-Commerce Platforms",
    year: "2024",
    summary: "Led functional and localization QA for a world-renowned personal care brand spanning 14 international regional storefronts, custom cartridges, and regional payment gateway integrations.",
    client: "Global Beauty & Personal Care Conglomerate",
    role: "Senior QA Engineer",
    image: "/assets/projects/sfcc-personal-care.jpg",
    tags: ["SFCC Cartridges", "Business Manager", "WCAG AA", "14 Locales", "Adyen Payments"],
    metrics: [
      { label: "Global Locales", value: "14 Countries" },
      { label: "Payment Gateways", value: "8 Gateways" },
      { label: "Currencies Verified", value: "11 Currencies" },
      { label: "Defect Detection", value: "98.7% Pre-Prod" }
    ],
    challenge: "Handling market-specific compliance (GDPR, cookie consent), regional payment gateways (Klarna, iDEAL, PayPal, credit cards), and dynamic Business Manager promotion cartridges across multiple timezones.",
    solution: "Formulated a structured locale test matrix, automated multi-currency basket calculations, and audited promotion campaign triggers in Business Manager staging environments.",
    deliverables: [
      "Multi-locale checkout & localized currency test automation",
      "Business Manager promotion cartridge regression suites",
      "Third-party payment gateway integration verification",
      "International SEO, hreflang, and legal compliance audit"
    ]
  },
  {
    id: "travel-sfcc",
    number: "05",
    title: "SFCC Travel & Dynamic Bundling",
    subtitle: "Salesforce B2C Commerce & Service Cloud Integration",
    category: "Omnichannel Commerce",
    year: "2023",
    summary: "Managed QA testing for an international luggage and travel accessories brand, establishing rigorous validation for dynamic custom bundling, warranty registration, and customer service sync.",
    client: "Premium Travel Gear Enterprise",
    role: "QA Engineer",
    image: "/assets/projects/travel-sfcc.jpg",
    tags: ["SFCC Storefront", "Service Cloud", "Dynamic Bundling", "Robot Framework", "Postman"],
    metrics: [
      { label: "Bundle Combinations", value: "500+" },
      { label: "Warranty Sync", value: "100% Real-Time" },
      { label: "Post-Launch Defects", value: "< 2 Minor" },
      { label: "Test Automation", value: "85% Coverage" }
    ],
    challenge: "Preventing inventory desync and bundle discount calculation discrepancies when users dynamically mixed and matched colors, monogramming options, and accessory kits.",
    solution: "Designed automated tests simulating complex custom bundle configurations, inventory reservation holds, and real-time CRM warranty record creation via Service Cloud APIs.",
    deliverables: [
      "Dynamic kit bundle configuration automated testing suite",
      "Postman API collections for Service Cloud case & warranty sync",
      "High-concurrency order placement validation under flash sales",
      "User journey mapping & cross-browser exploratory testing"
    ]
  }
];
