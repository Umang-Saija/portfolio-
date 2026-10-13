/**
 * Single source of truth for every fact on the site.
 * Everything here is taken from Umang_Saija_QA_Resume.pdf.
 * Rule: if it is not in the resume, it does not go in this file.
 */

export const profile = {
  name: 'Umangkumar Saija',
  short: 'Umang Saija',
  role: 'QA Analyst',
  company: 'Anatta Design',
  location: 'Ahmedabad, India',
  timeZone: 'Asia/Kolkata',
  email: 'saijaumang@gmail.com',
  phone: '+91 72020 11650',
  phoneHref: '+917202011650',
  linkedin: 'https://www.linkedin.com/in/umang-saija-141358245',
  site: 'https://umangsaija.in',
  calendly: 'https://calendly.com/saijaumang/30min',
  resume: '/resume.pdf',
  // Sep 2022 — joined Astound Digital as QA Engineer (resume).
  careerStart: '2022-09-01T09:00:00+05:30',
};

/** Hero line. `hl` phrases are set in sun yellow. */
export const lede = [
  'I test the systems that ',
  { hl: 'take people’s money' },
  ', ',
  { hl: 'remember their names' },
  ', and ',
  { hl: 'answer their questions' },
  '.',
];

export const marquee = [
  'Salesforce Commerce Cloud',
  'B2B Commerce',
  'Data Cloud',
  'Agentforce',
  'Shopify',
  'Robot Framework',
  'Copado Robotic Testing',
  'Postman',
  'Snowflake',
  'SQL',
];

/** The three kinds of system, in the hero line's own order. Every claim comes from the résumé. */
export const tests = [
  {
    id: 'money',
    word: 'Money',
    area: 'Commerce',
    colour: 'sun',
    body:
      'Storefronts where a wrong price or a lost order is the whole story: contract and tier pricing, bulk reorder, multi-site, multi-locale storefronts, and the hand-off from storefront to ERP.',
    stack: ['Salesforce Commerce Cloud', 'B2B Commerce', 'Shopify', 'Priohub integration'],
  },
  {
    id: 'names',
    word: 'Names',
    area: 'Data',
    colour: 'tangerine',
    body:
      'Customer data that has to be right before anyone is marketed to: Snowflake federation, multi-source data model objects, Calculated Insights, RFM and propensity scoring, and Marketing Cloud activation.',
    stack: ['Data Cloud', 'Snowflake (BYOL)', 'SQL / MySQL', 'Marketing Cloud'],
  },
  {
    id: 'questions',
    word: 'Questions',
    area: 'Agents',
    colour: 'cobalt',
    body:
      'Agentforce implementations and the data behind them, tested as a system rather than a demo. Agentforce Specialist certified; Salesforce Agentblazer Legend in 2025 and 2026.',
    stack: ['Agentforce', 'Data Cloud', 'AI tooling', 'API contracts (Postman)'],
  },
];

/** The proof sentence. `n` is counted up once when it scrolls into view. */
export const proof = [
  'Across ',
  { n: 6, suffix: '+', label: 'enterprise engagements' },
  ', ',
  { word: 'Zero', label: 'P1 escapes' },
  '. Backed by ',
  { n: 11, suffix: '', label: 'certifications' },
  ' and ',
  { n: 2, suffix: '×', label: 'Agentblazer Legend' },
  '.',
];

/** Sectors named in the résumé summary. */
export const industries = ['E-commerce', 'Consumer goods', 'Hospitality', 'B2B distribution'];

export const experience = [
  // Anatta Design: scope and first-project details given by Umang directly (Oct 2026), not yet in the résumé. No results or figures beyond what he stated (100+ stores).
  {
    id: 'annata',
    title: 'QA Analyst',
    company: 'Anatta Design',
    from: 'Aug 2026',
    to: 'Present',
    // Eight launch checks, shown as a strip of ticks on the ticket.
    gate: ['Price', 'Cart', 'Checkout', 'Apps', 'APIs', 'Store finder', 'AI', 'Speed', 'SEO', 'A11y', 'Devices'],
    points: [
      'Test the invisible layer. On my first project I run heavy API testing: checking every response is correct, measuring how long it takes, and recommending improvements wherever a call is too slow, so data arrives right and fast.',
      'Validate the store finder for a retailer with 100+ stores: a shopper enters a ZIP code and must get their current store, both on the product page and in the store-selector modal.',
      'Shopper’s-eye testing. Before writing a single test case, walk each Shopify store the way a first-time buyer would, from first scroll to order confirmation, and log every moment of doubt, not just every defect.',
      'Break the AI on purpose. Probe Anatta Design’s in-house AI initiatives with vague, tricky and out-of-scope questions, to catch answers that drift, contradict the store’s own data or refuse badly, so we find the weakness before a customer does.',
      'Own quality across themes, templates and sections, cart and checkout (discounts, shipping, taxes, payments), and the third-party apps each store depends on.',
      'Launch gate. Nothing ships until speed, SEO and accessibility pass alongside the features, on every browser and device that matters: Chrome, Safari, Firefox and Edge, on desktop, tablet and mobile.',
      'Turn requirements and designs into test plans and cases, track defects in JIRA, and take clients through UAT to sign-off.',
    ],
  },

  {
    id: 'consultant',
    title: 'Consultant QA Engineer',
    company: 'Astound Digital',
    place: 'Ahmedabad, India',
    from: 'Jul 2025',
    to: 'Jul 2026',
    badge: 'Promoted',
    points: [
      'Promoted from QA Engineer in recognition of consistent delivery, measurable client impact, and leadership across the QA team.',
      'Mentored junior QA engineers and conducted technical hiring interviews to grow and strengthen the QA practice.',
      'Partnered with project managers and tech leads to evolve QA processes and embed a quality-first culture across delivery teams.',
      'Delivered end-to-end QA for a live Salesforce B2B Commerce rollout for a Wine and Spirits client, covering account hierarchies, contract and tier pricing, bulk reorder flows, and storefront-to-ERP integration validation.',
      'Drove QA strategy for Salesforce Data Cloud and Agentforce implementations: BYOL Snowflake federation, Calculated Insights, RFM and propensity scoring, and Marketing Cloud activation.',
    ],
  },
  {
    id: 'engineer',
    title: 'QA Engineer',
    company: 'Astound Digital',
    place: 'Ahmedabad, India',
    from: 'Sep 2022',
    to: 'Jun 2025',
    points: [
      'Onboarded into Astound Digital’s global QA practice and achieved zero P1 escapes across all enterprise release cycles.',
      'Led full-spectrum QA for a Shopify platform overhaul: smoke, regression, integration, component, and mobile testing with continuous client communication and sprint-aligned reporting.',
      'Delivered comprehensive QA across multiple international SFCC sites for a personal-care brand, adapting test strategies to locale-specific requirements and cross-browser/device coverage.',
      'Validated SFCC redesign and Priohub third-party integration for an enterprise hospitality platform, contributing to measurable improvements in customer engagement and site traffic post-launch.',
      'Built and maintained Robot Framework and Copado Robotic Testing automation suites, significantly reducing manual regression cycles.',
      'Performed Postman API contract testing and SQL/MySQL backend validation to ensure data integrity across complex multi-system integrations.',
      'Managed test artefacts, defect logs, and sprint reporting in JIRA, Zephyr, and Confluence across all project assignments.',
    ],
  },
];

export const skillGroups = [
  { name: 'E-Commerce', items: ['Shopify', 'Shopify Themes and Apps', 'Store Migrations', 'Salesforce Commerce Cloud (SFCC)', 'Salesforce B2B Commerce', 'Multi-site / Multi-locale'] },
  { name: 'Salesforce', items: ['Data Cloud', 'Service Cloud', 'Marketing Cloud', 'Agentforce', 'Salesforce Platform'] },
  { name: 'Automation', items: ['Robot Framework', 'Copado Robotic Testing', 'Postman API Testing', 'ChatGPT and AI Tooling'] },
  { name: 'Test Management', items: ['JIRA', 'Zephyr Scale', 'Confluence', 'Bitbucket'] },
  { name: 'Database', items: ['SQL', 'MySQL', 'Snowflake (BYOL)', 'Data Cloud DMOs', 'RFM and Propensity Validation'] },
  { name: 'QA Techniques', items: ['Risk-Based Testing', 'Equivalence Partitioning', 'BVA', 'Black / Gray Box', 'Integration', 'UAT', 'Regression', 'Exploratory', 'Cross-Browser / Device', 'Accessibility', 'Performance and SEO', 'API Response-Time Testing', 'Store Finder (ZIP) Testing', 'AI Feature Testing'] },
  { name: 'Methodologies', items: ['Agile', 'Scrum', 'Kanban', 'Iterative and Lean SDLC'] },
  { name: 'Leadership', items: ['QA Team Leadership', 'Mentoring', 'Hiring', 'Sprint Integration', 'Stakeholder Communication'] },
];

/**
 * Case studies. Client names are withheld by design and the resume gives no
 * numbers, so none appear here. Diagram nodes illustrate the *scope* of each
 * engagement (taken from the resume text); they are not client data.
 */
export const cases = [
  {
    id: 'b2b',
    tone: 'dark',
    bg: '#6e1230',
    fg: '#fff3ea',
    accent: '#ffd84a',
    layout: 'right',
    title: 'B2B Commerce',
    sub: 'Wine and Spirits',
    big: 'B2B',
    role: 'QA Engineer',
    status: 'Live',
    platform: 'Salesforce B2B Commerce',
    summary:
      'QA for a Salesforce B2B Commerce rollout covering account hierarchies, entitlements, contract pricing, bulk reorder, and storefront-to-ERP integration across distributor portals.',
    diagram: {
      kind: 'pipeline',
      title: 'What a distributor order touches',
      nodes: [
        { label: 'Account hierarchy', sub: 'Parent and child buyer accounts', check: 'assert child inherits parent entitlements' },
        { label: 'Entitlements', sub: 'What each buyer is allowed to see', check: 'assert catalogue visibility per buyer group' },
        { label: 'Contract & tier pricing', sub: 'Negotiated price, not list price', check: 'assert contract price applies at the right tier' },
        { label: 'Bulk reorder', sub: 'Large repeat orders in one go', check: 'assert bulk lines survive cart recalculation' },
        { label: 'Storefront → ERP', sub: 'The order leaves the portal', check: 'assert order payload matches at the ERP edge' },
      ],
    },
  },
  {
    id: 'datacloud',
    tone: 'dark',
    bg: '#2a3bff',
    fg: '#ffffff',
    accent: '#ffd84a',
    layout: 'bottom',
    title: 'Data Cloud & AI Prediction Engine',
    sub: 'Customer data platform',
    big: 'DATA',
    role: 'QA Lead',
    platform: 'Salesforce Data Cloud',
    summary:
      'Designed test strategies for Salesforce Data Cloud with BYOL Snowflake federation. Validated RFM analysis, propensity scoring, and Marketing Cloud activation across multi-source DMOs.',
    diagram: {
      kind: 'pipeline',
      title: 'From warehouse to activation',
      nodes: [
        { label: 'Snowflake (BYOL)', sub: 'Bring Your Own Lake federation', check: 'assert federated rows reconcile with source' },
        { label: 'Multi-source DMOs', sub: 'Data model objects across sources', check: 'assert mappings hold across every source' },
        { label: 'Calculated Insights', sub: 'Derived metrics', check: 'assert insight = independent SQL recompute' },
        { label: 'RFM & propensity', sub: 'Scores per customer', check: 'assert segment boundaries behave at the edges' },
        { label: 'Marketing Cloud activation', sub: 'The audience goes live', check: 'assert activated audience equals the segment' },
      ],
    },
  },
  {
    id: 'shopify',
    tone: 'dark',
    bg: '#0f6b47',
    fg: '#eafff4',
    accent: '#ffd84a',
    layout: 'deck',
    title: 'Shopify Platform Overhaul',
    sub: 'Global storefront',
    big: 'SHOP',
    role: 'QA Lead',
    platform: 'Shopify',
    summary:
      'Led requirement analysis, task estimation, and full-spectrum QA including smoke, regression, integration, component, and mobile testing on a global Shopify storefront.',
    diagram: {
      kind: 'layers',
      title: 'Five layers of confidence',
      nodes: [
        { label: 'Smoke', sub: 'Is the build even alive?', check: 'gate: stop early, fail fast' },
        { label: 'Component', sub: 'Each block on its own', check: 'isolate: one block, many states' },
        { label: 'Integration', sub: 'Blocks working together', check: 'verify: contracts between parts' },
        { label: 'Regression', sub: 'Nothing old broke', check: 'protect: what worked yesterday' },
        { label: 'Mobile', sub: 'Where most customers are', check: 'confirm: small screens, real touch' },
      ],
    },
  },
  {
    id: 'sfcc-pc',
    tone: 'light',
    bg: '#ffb7cb',
    fg: '#0b0c12',
    accent: '#2a3bff',
    layout: 'matrix',
    title: 'SFCC Multi-Site',
    sub: 'Personal care brand',
    big: 'SFCC',
    role: 'QA Engineer',
    platform: 'Salesforce Commerce Cloud',
    summary:
      'Comprehensive QA across multiple international SFCC sites; locale-aware test strategy, cross-browser and device validation, and UAT defect governance.',
    diagram: {
      kind: 'matrix',
      title: 'Every site, every browser, every device',
      rows: ['Chrome', 'Safari', 'Firefox', 'Edge'],
      cols: ['Desktop', 'Tablet', 'Mobile'],
      check: 'cross-browser × device',
    },
  },
  {
    id: 'travel',
    tone: 'dark',
    bg: '#0a8396',
    fg: '#eafcff',
    accent: '#ffd84a',
    layout: 'left',
    title: 'Travel Platform Redesign',
    sub: 'Enterprise hospitality',
    big: 'TRIP',
    role: 'QA Engineer',
    platform: 'Salesforce Commerce Cloud',
    summary:
      'Validated Priohub integration and the enterprise hospitality platform redesign, resulting in measurable lifts in customer engagement and site traffic.',
    diagram: {
      kind: 'pipeline',
      title: 'A booking, end to end',
      nodes: [
        { label: 'Redesigned storefront', sub: 'The SFCC front end', check: 'assert journeys hold on the new design' },
        { label: 'Availability', sub: 'What can be booked', check: 'assert availability matches the supplier side' },
        { label: 'Priohub integration', sub: 'Third-party ticketing API', check: 'assert request and response contracts' },
        { label: 'Booking & confirmation', sub: 'The customer is told', check: 'assert the confirmation reflects the booking' },
      ],
    },
  },
];

export const certifications = [
  { id: 'istqb', name: 'ISTQB CTFL', full: 'ISTQB CTFL – Foundation Level', issuer: 'ISTQB', date: 'Jun 2023', year: 2023, img: 'istqb-ctfl', pad: true },
  { id: 'assoc', name: 'Salesforce Associate', full: 'Salesforce Associate', issuer: 'Salesforce', date: 'Oct 2023', year: 2023, img: 'salesforce-associate' },
  { id: 'admin', name: 'Salesforce Administrator', full: 'Salesforce Administrator', issuer: 'Salesforce', date: 'Nov 2023', year: 2023, img: 'salesforce-administrator' },
  { id: 'ba', name: 'Business Analyst', full: 'Salesforce Business Analyst', issuer: 'Salesforce', date: 'Mar 2024', year: 2024, img: 'salesforce-business-analyst' },
  { id: 'copado', name: 'Copado Robotic Testing', full: 'Copado Robotic Testing', issuer: 'Copado', date: 'Mar 2024', year: 2024, img: 'copado-robotic-testing' },
  { id: 'ai', name: 'AI Associate', full: 'Salesforce AI Associate', issuer: 'Salesforce', date: 'Jun 2024', year: 2024, img: 'salesforce-ai-associate' },
  { id: 'dc', name: 'Data Cloud Consultant', full: 'Salesforce Data Cloud Consultant', issuer: 'Salesforce', date: 'Nov 2024', year: 2024, img: 'data-cloud-consultant' },
  { id: 'shopify', name: 'Shopify Solution Planning', full: 'Shopify Solution Planning', issuer: 'Shopify Partner Academy', date: 'Mar 2025', year: 2025, img: 'shopify-solution-planning' },
  { id: 'agentforce', name: 'Agentforce Specialist', full: 'Salesforce Agentforce Specialist', issuer: 'Salesforce', date: '2025', year: 2025, img: 'agentforce-specialist' },
  { id: 'b2b', name: 'B2B Commerce Admin', full: 'Salesforce B2B Commerce Admin', issuer: 'Salesforce', date: 'Mar 2026', year: 2026, img: 'b2b-commerce-admin' },
  { id: 'claude', name: 'Claude Certified Architect', full: 'Claude Certified Architect, Foundations', issuer: 'Anthropic', date: 'Jun 2026', year: 2026, img: 'claude-architect' },
];

export const legend = {
  title: 'Salesforce Agentblazer Legend',
  years: '2025 and 2026',
  body:
    'Recognised by Salesforce two consecutive years for advanced mastery of Agentforce, AI, and Data Cloud-driven agentic experiences. First-year Legend status earned in 2025 for deep technical fluency across the Salesforce AI ecosystem.',
};

export const education = {
  degree: 'Bachelor of Technology – Computer Engineering',
  school: 'Marwadi University, Rajkot, India',
  years: '2018 – 2022',
  focus: 'Software engineering, computer science, database systems, testing methodologies, and SDLC.',
};

/**
 * Carried over from the previous site (LinkedIn recommendations).
 * NOT in the resume, so they are flagged for the owner to confirm as verbatim.
 */
export const voices = [
  {
    name: 'Nitin Solanki',
    role: 'Chief Transformation Officer, Enterprise Digital & AI Transformation',
    relation: 'Managed Umang directly · July 2026',
    initials: 'NS',
    featured: true,
    marks: ['one of the most reliable QA engineers on the project', 'a sharp eye for edge cases'],
    quote:
      'I had the pleasure of working with Umang on a large, complex B2B Commerce implementation, and he consistently stood out as one of the most reliable QA engineers on the project. Beyond his day-to-day QA responsibilities, testing across a high volume of user stories and workflows, Umang regularly stepped up to lead the team whenever other members were unavailable, ensuring delivery stayed on track without disruption to the client.\n\nWhat impressed me most was how naturally he balanced hands-on QA execution with informal leadership. He has a sharp eye for edge cases, a strong grasp of the platform’s complexity, and the communication skills to keep both the team and client stakeholders aligned even under pressure. Any team would be lucky to have him, whether as a QA specialist or someone ready to take on more ownership.',
  },
  {
    name: 'Sara Góez',
    role: 'Project Manager, Astound Digital',
    relation: 'Managed Umang directly',
    photo: '/assets/testimonials/sara-goez.jpg',
    linkedin: 'https://www.linkedin.com/in/sara-goez',
    marks: ['outstanding contributions to our team and projects', 'his reliability in delivering tasks on time has been crucial to the project’s success'],
    quote:
      'I highly recommend Umang for his outstanding contributions to our team and projects. His timely communication keeps everyone aligned, and his active participation in meetings fosters productive discussions. He consistently demonstrates a strong willingness to learn, document and share valuable insights that benefit the entire team. Most importantly, his reliability in delivering tasks on time has been crucial to the project’s success.',
  },
  {
    name: 'Aaron Maass, MBA, MPH',
    role: 'SF Data Cloud Certified Lead, Astound Digital',
    relation: 'Colleague and technical lead',
    photo: '/assets/testimonials/aaron-maass.png',
    linkedin: 'https://www.linkedin.com/in/aaronmaass',
    marks: ['He served as the QA lead and was great at what he did', 'he caught issues with data outputs that others might have missed and flagged them quickly'],
    quote:
      'I had the pleasure of working with Umang on the first phase of a Data Cloud project for one of our largest clients. He served as the QA lead and was great at what he did. Seriously, he’s outstanding. He’s detail-oriented, insightful, and has an advanced understanding of the platform: he caught issues with data outputs that others might have missed and flagged them quickly… it kept us all on track.',
  },
];

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'bench', label: 'Bug hunt', tag: 'Play' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'credentials', label: 'Credentials' },
  // A page, not a section: the menu links to it instead of scrolling.
  { id: 'blog', label: 'Field notes', tag: 'New', href: '/blog/' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Case files. `resume` lines are verbatim from the résumé. `risks` and `plan` are how a tester reasons about
 * that kind of system (method, not claims about the client). No figures: the résumé gives none.
 */
export const files = {
  b2b: {
    facts: [['Role', 'QA Engineer'], ['Platform', 'Salesforce B2B Commerce'], ['Sector', 'Wine and Spirits distribution'], ['Status', 'Live rollout']],
    risks: ['A buyer is shown list price instead of their contract price', 'A child account loses what its parent is entitled to see', 'A bulk reorder drops lines when the cart recalculates', 'The order reaches the ERP with a different payload than the portal showed'],
    plan: ['Map the account hierarchy and entitlement rules before touching the UI', 'Partition buyers and tiers, then hit the price boundaries of each tier', 'Replay large reorders through cart recalculation', 'Compare the order at the ERP edge with what the buyer confirmed'],
    resume: 'Delivered end-to-end QA for a live Salesforce B2B Commerce rollout for a Wine and Spirits client, covering account hierarchies, contract and tier pricing, bulk reorder flows, and storefront-to-ERP integration validation.',
    toolbox: ['Salesforce B2B Commerce', 'Postman API Testing', 'SQL', 'Equivalence Partitioning', 'BVA', 'Integration', 'UAT', 'Zephyr Scale'],
  },
  datacloud: {
    facts: [['Role', 'QA Lead'], ['Platform', 'Salesforce Data Cloud'], ['Sector', 'Customer data platform'], ['Source', 'Snowflake via BYOL federation']],
    risks: ['Federated rows drift from the warehouse they came from', 'A mapping holds for one source and breaks for another', 'A Calculated Insight disagrees with an independent recompute', 'An activated audience is not the segment that was approved'],
    plan: ['Reconcile federated data against the source with SQL', 'Check DMO mappings source by source', 'Recompute insights independently and compare', 'Probe RFM and propensity segment edges, then verify the activated audience'],
    resume: 'Driving QA strategy for Salesforce Data Cloud and Agentforce implementations: BYOL Snowflake federation, Calculated Insights, RFM and propensity scoring, and Marketing Cloud activation.',
    toolbox: ['Data Cloud', 'Snowflake (BYOL)', 'Data Cloud DMOs', 'SQL', 'RFM and Propensity Validation', 'Marketing Cloud', 'Black / Gray Box', 'Risk-Based Testing'],
  },
  shopify: {
    facts: [['Role', 'QA Lead'], ['Platform', 'Shopify'], ['Scope', 'Global storefront overhaul'], ['Cadence', 'Sprint-aligned reporting']],
    risks: ['A broken build wastes a whole test cycle', 'A block works alone and fails beside another', 'Something that worked last sprint quietly regresses', 'The mobile experience, where most customers are, is tested last'],
    plan: ['Gate every build with a smoke pass and fail fast', 'Test components in isolation across their states', 'Verify the contracts between blocks', 'Run regression, then confirm on small screens with real touch'],
    resume: 'Led full-spectrum QA for a Shopify platform overhaul: smoke, regression, integration, component, and mobile testing with continuous client communication and sprint-aligned reporting.',
    toolbox: ['Shopify', 'Regression', 'Cross-Browser / Device', 'Robot Framework', 'JIRA', 'Confluence', 'Agile', 'Stakeholder Communication'],
  },
  'sfcc-pc': {
    facts: [['Role', 'QA Engineer'], ['Platform', 'Salesforce Commerce Cloud'], ['Brand', 'Personal care'], ['Reach', 'Multiple international sites']],
    risks: ['A locale-specific rule only breaks on one site', 'A layout that is fine in Chrome fails in Safari', 'A tablet breakpoint nobody opened', 'Defects found in UAT lack ownership and age'],
    plan: ['List the locale rules each site adds to the base', 'Build the browser by device grid and tick it site by site', 'Triage UAT defects with owners and severity', 'Automate the repeatable regression, keep exploratory for the new'],
    resume: 'Delivered comprehensive QA across multiple international SFCC sites for a personal-care brand, adapting test strategies to locale-specific requirements and cross-browser/device coverage.',
    toolbox: ['Salesforce Commerce Cloud (SFCC)', 'Multi-site / Multi-locale', 'Cross-Browser / Device', 'Exploratory', 'UAT', 'Robot Framework', 'JIRA', 'Zephyr Scale'],
  },
  travel: {
    facts: [['Role', 'QA Engineer'], ['Platform', 'Salesforce Commerce Cloud'], ['Sector', 'Enterprise hospitality'], ['Integration', 'Priohub (third party)']],
    risks: ['The redesign breaks a journey the old design supported', 'Availability shown differs from the supplier side', 'A request or response contract changes quietly', 'A confirmation says something the booking does not'],
    plan: ['Walk the key journeys on the new design against the old', 'Compare availability with the supplier’s answer', 'Test the Priohub request and response contracts', 'Check the confirmation against the booking record'],
    resume: 'Validated SFCC redesign and Priohub third-party integration for an enterprise hospitality platform, contributing to measurable improvements in customer engagement and site traffic post-launch.',
    toolbox: ['Salesforce Commerce Cloud (SFCC)', 'Postman API Testing', 'SQL / MySQL', 'Integration', 'Regression', 'Cross-Browser / Device', 'JIRA', 'Confluence'],
  },
};

/** Toolkit missions: which skills a given kind of job pulls in, and the order I would work. */
export const missions = [
  {
    id: 'money', label: 'Protect the money', area: 'Commerce',
    skills: ['Salesforce Commerce Cloud (SFCC)', 'Salesforce B2B Commerce', 'Shopify', 'Shopify Themes and Apps', 'Store Migrations', 'Multi-site / Multi-locale', 'Accessibility', 'Performance and SEO', 'API Response-Time Testing', 'Store Finder (ZIP) Testing', 'Postman API Testing', 'SQL', 'MySQL', 'Risk-Based Testing', 'Equivalence Partitioning', 'BVA', 'Integration', 'UAT', 'Regression', 'Cross-Browser / Device', 'Robot Framework', 'Copado Robotic Testing', 'JIRA', 'Zephyr Scale'],
    plan: ['Rank the flows that touch money by risk', 'Partition the inputs, hit every boundary', 'Prove the order survives the trip to the ERP', 'Automate the regression pack, hand UAT a clean build'],
  },
  {
    id: 'names', label: 'Trust the data', area: 'Data',
    skills: ['Data Cloud', 'Marketing Cloud', 'Snowflake (BYOL)', 'Data Cloud DMOs', 'RFM and Propensity Validation', 'SQL', 'MySQL', 'Postman API Testing', 'Black / Gray Box', 'Integration', 'Risk-Based Testing', 'Equivalence Partitioning', 'BVA', 'Confluence'],
    plan: ['Reconcile source against federated data with SQL', 'Check every mapping, source by source', 'Recompute insights independently', 'Verify the audience that goes live is the one approved'],
  },
  {
    id: 'questions', label: 'Test the agent', area: 'Agents',
    skills: ['Agentforce', 'Data Cloud', 'Service Cloud', 'Salesforce Platform', 'ChatGPT and AI Tooling', 'AI Feature Testing', 'Exploratory', 'Risk-Based Testing', 'Black / Gray Box', 'UAT', 'Stakeholder Communication'],
    plan: ['Test the data the agent stands on first', 'Explore how it answers, and where it should refuse', 'Judge answers against the business rule, not the demo', 'Agree acceptance with the people who own the outcome'],
  },
  {
    id: 'lead', label: 'Lead the team', area: 'Leadership',
    skills: ['QA Team Leadership', 'Mentoring', 'Hiring', 'Sprint Integration', 'Stakeholder Communication', 'Agile', 'Scrum', 'Kanban', 'Iterative and Lean SDLC', 'JIRA', 'Zephyr Scale', 'Confluence', 'Bitbucket'],
    plan: ['Fit QA into the sprint, not after it', 'Mentor juniors on the real backlog', 'Interview for curiosity and judgment', 'Report in the language of the project manager'],
  },
];
