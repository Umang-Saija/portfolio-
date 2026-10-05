/**
 * Single source of truth for every fact on the site.
 * Everything here is taken from Umang_Saija_QA_Resume.pdf.
 * Rule: if it is not in the resume, it does not go in this file.
 */

export const profile = {
  name: 'Umangkumar Saija',
  short: 'Umang Saija',
  role: 'Consultant QA Engineer',
  company: 'Astound Digital',
  location: 'Ahmedabad, India',
  timeZone: 'Asia/Kolkata',
  email: 'saijaumang@gmail.com',
  phone: '+91 72020 11650',
  phoneHref: '+917202011650',
  linkedin: 'https://www.linkedin.com/in/umang-saija',
  site: 'https://umangsaija.in',
  calendly: 'https://calendly.com/saijaumang/30min',
  resume: '/resume.pdf',
  // Sep 2022 — joined Astound Digital as QA Engineer (resume).
  careerStart: '2022-09-01T09:00:00+05:30',
};

export const lede = [
  'I test the systems that ',
  { pen: 'take people’s money' },
  ', ',
  { pen: 'remember their names' },
  ', and ',
  { pen: 'answer their questions' },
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

/** Summary, re-voiced from the resume. Keys are highlighted with red-pen marks. */
export const manifesto = [
  'ISTQB-certified. Since 2022, inside ',
  { pen: 'enterprise delivery', shape: 'underline' },
  ' at Astound Digital. I specialise in ',
  { pen: 'Salesforce Commerce Cloud', shape: 'underline' },
  ', B2B Commerce, Data Cloud, Agentforce and Shopify quality, across e-commerce, consumer goods, hospitality and B2B distribution. ',
  'Across six-plus enterprise engagements, ',
  { pen: 'zero P1 escapes', shape: 'circle' },
  '.',
];

export const stats = [
  { value: 6, suffix: '+', label: 'Enterprise client engagements', note: 'E-commerce, consumer goods, hospitality, B2B distribution' },
  { value: 0, suffix: '', label: 'P1 escapes', note: 'Across all of them', hero: true },
  { value: 11, suffix: '', label: 'Certifications', note: 'Salesforce, Shopify, Copado, ISTQB, Anthropic' },
  { value: 2, suffix: '×', label: 'Agentblazer Legend', note: '2025 and 2026' },
];

export const experience = [
  {
    id: 'consultant',
    title: 'Consultant QA Engineer',
    company: 'Astound Digital',
    place: 'Ahmedabad, India',
    from: 'Jul 2025',
    to: 'Present',
    badge: 'Promoted',
    points: [
      'Promoted from QA Engineer in recognition of consistent delivery, measurable client impact, and leadership across the QA team.',
      'Mentor junior QA engineers and conduct technical hiring interviews to grow and strengthen the QA practice.',
      'Partner with project managers and tech leads to evolve QA processes and embed a quality-first culture across delivery teams.',
      'Leading end-to-end QA for a live Salesforce B2B Commerce rollout for a Wine and Spirits client, covering account hierarchies, contract and tier pricing, bulk reorder flows, and storefront-to-ERP integration validation.',
      'Driving QA strategy for Salesforce Data Cloud and Agentforce implementations: BYOL Snowflake federation, Calculated Insights, RFM and propensity scoring, and Marketing Cloud activation.',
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
  { name: 'E-Commerce', items: ['Salesforce Commerce Cloud (SFCC)', 'Salesforce B2B Commerce', 'Shopify', 'Multi-site / Multi-locale'] },
  { name: 'Salesforce', items: ['Data Cloud', 'Service Cloud', 'Marketing Cloud', 'Agentforce', 'Salesforce Platform'] },
  { name: 'Automation', items: ['Robot Framework', 'Copado Robotic Testing', 'Postman API Testing', 'ChatGPT and AI Tooling'] },
  { name: 'Test Management', items: ['JIRA', 'Zephyr Scale', 'Confluence', 'Bitbucket'] },
  { name: 'Database', items: ['SQL', 'MySQL', 'Snowflake (BYOL)', 'Data Cloud DMOs', 'RFM and Propensity Validation'] },
  { name: 'QA Techniques', items: ['Risk-Based Testing', 'Equivalence Partitioning', 'BVA', 'Black / Gray Box', 'Integration', 'UAT', 'Regression', 'Exploratory', 'Cross-Browser / Device'] },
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
    accent: '#ffb347',
    mood: 'b2b',
    n: '01',
    title: 'B2B Commerce',
    sub: 'Wine and Spirits',
    role: 'QA Lead',
    status: 'Live',
    platform: 'Salesforce B2B Commerce',
    summary:
      'Leading QA for a Salesforce B2B Commerce rollout covering account hierarchies, entitlements, contract pricing, bulk reorder, and storefront-to-ERP integration across distributor portals.',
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
    accent: '#4cc9ff',
    mood: 'datacloud',
    n: '02',
    title: 'Data Cloud & AI Prediction Engine',
    sub: 'Customer data platform',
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
    accent: '#3be88f',
    mood: 'shopify',
    n: '03',
    title: 'Shopify Platform Overhaul',
    sub: 'Global storefront',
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
    accent: '#ff8fb0',
    mood: 'sfcc',
    n: '04',
    title: 'SFCC Multi-Site',
    sub: 'Personal care brand',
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
    accent: '#35e0cc',
    mood: 'travel',
    n: '05',
    title: 'Travel Platform Redesign',
    sub: 'Enterprise hospitality',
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
    name: 'Sara Góez',
    role: 'Project Manager, Astound Digital',
    relation: 'Managed Umang directly',
    photo: '/assets/testimonials/sara-goez.jpg',
    linkedin: 'https://www.linkedin.com/in/sara-goez',
    quote:
      'I highly recommend Umang for his outstanding contributions to our team and projects. His timely communication keeps everyone aligned, and his active participation in meetings fosters productive discussions. He consistently demonstrates a strong willingness to learn, document and share valuable insights that benefit the entire team. Most importantly, his reliability in delivering tasks on time has been crucial to the project’s success.',
  },
  {
    name: 'Aaron Maass, MBA, MPH',
    role: 'SF Data Cloud Certified Lead, Astound Digital',
    relation: 'Colleague and technical lead',
    photo: '/assets/testimonials/aaron-maass.png',
    linkedin: 'https://www.linkedin.com/in/aaronmaass',
    quote:
      'I had the pleasure of working with Umang on the first phase of a Data Cloud project for one of our largest clients. He served as the QA lead and was great at what he did. Seriously, he’s outstanding. He’s detail-oriented, insightful, and has an advanced understanding of the platform: he caught issues with data outputs that others might have missed and flagged them quickly… it kept us all on track.',
  },
];

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];
