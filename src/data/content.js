/**
 * WEBSITE CONTENT — services, industries, FAQs and other structured copy.
 * To hide an offering you do not provide, set `enabled: false`.
 * Icons are names from lucide-react (https://lucide.dev/icons).
 */

export const services = [
  {
    id: 'manpower-supply',
    enabled: true,
    icon: 'Users',
    image: 'manpower',
    title: 'Manpower Supply & Staffing',
    short: 'Trained associates deployed to your site on temporary, contract or project terms.',
    description:
      'We source, screen and deploy associates matched to the role, shift pattern and site conditions you specify. Each deployment is supported by attendance tracking, on-ground supervision and a single point of contact, so headcount stays steady through peak periods, absences and seasonal demand.',
    benefits: [
      'Headcount scaled up or down as volumes change',
      'Associates briefed on site rules and safety norms before joining',
      'Replacement support for absenteeism and attrition',
      'One coordinator accountable for your deployment',
    ],
  },
  {
    id: 'workforce-outsourcing',
    enabled: true,
    icon: 'Building2',
    image: 'outsourcing',
    title: 'Workforce Outsourcing',
    short: 'End-to-end ownership of a function or team, from deployment to daily management.',
    description:
      'For clients who prefer to focus on their core operations, we take responsibility for a complete workforce function. We handle hiring, onboarding, rostering, supervision, payroll and statutory obligations under agreed service levels, and report to you on attendance, productivity and compliance at regular intervals.',
    benefits: [
      'Reduced administrative load on your HR and operations teams',
      'Defined service levels and structured reporting',
      'Employer-side compliance managed by our team',
      'Predictable, transparent cost structure',
    ],
  },
  {
    id: 'recruitment',
    enabled: true,
    icon: 'UserSearch',
    image: 'recruitment',
    title: 'Recruitment & Staffing Support',
    short: 'Sourcing and screening for permanent and contract positions across levels.',
    description:
      'From supervisors and team leaders to operators, drivers and support staff, we build candidate pipelines for the roles you need to fill. Candidates are screened for experience, documentation and role fit before they reach you, which shortens your hiring cycle and reduces early attrition.',
    benefits: [
      'Pre-screened shortlists aligned to your job description',
      'Document and background verification support',
      'Bulk hiring drives for new sites and expansions',
      'Coordination of interviews and joining formalities',
    ],
  },
  {
    id: 'skilled-unskilled',
    enabled: true,
    icon: 'HardHat',
    image: 'skilled',
    title: 'Skilled & Unskilled Manpower',
    short: 'Blue-collar and semi-skilled associates for operational, technical and general roles.',
    description:
      'We supply manpower across skill levels: loaders, pickers, packers, helpers and housekeeping staff, as well as machine operators, forklift operators, electricians and technicians. Skill requirements are verified at selection so that each associate can contribute from the first shift.',
    benefits: [
      'Workforce for both general and specialised roles',
      'Skill and experience checked during selection',
      'Mixed teams for sites with varied task profiles',
      'Supervisors deployed for larger teams',
    ],
  },
  {
    id: 'logistics-workforce',
    enabled: true,
    icon: 'Truck',
    image: 'logistics',
    title: 'Logistics Workforce Support',
    short: 'Dedicated manpower for warehouses, distribution centres and third-party logistics operations.',
    description:
      'Logistics operations depend on reliable people at every stage: inbound, putaway, picking, packing, dispatch and last-mile handover. We provide trained associates for each of these functions and plan shift coverage around your order cycles, so throughput holds during sales events, month-end peaks and new client onboarding.',
    benefits: [
      'Teams for inbound, picking, packing and dispatch',
      'Shift planning around order volumes and cut-off times',
      'Rapid deployment for peak seasons and new sites',
      'Experience with third-party logistics operating models',
    ],
  },
  {
    id: 'payroll-compliance',
    enabled: true,
    icon: 'FileCheck2',
    image: 'payroll',
    title: 'Payroll & Statutory Compliance',
    short: 'Accurate payroll processing with PF, ESIC and labour-law compliance managed end to end.',
    description:
      'We run payroll for deployed and payrolled associates, covering attendance-based wage computation, timely salary disbursement and statutory deductions. PF and ESIC registrations, monthly returns and employee records are maintained throughout the associate lifecycle, from onboarding to exit, so you remain audit-ready.',
    benefits: [
      'Attendance-linked, on-time salary processing',
      'PF and ESIC registration, contribution and filing',
      'Payslips and records maintained for every associate',
      'Compliance documentation available for audits',
    ],
  },
  {
    // Set to true only if Swarnyx offers facility / housekeeping services.
    id: 'facility-support',
    enabled: false,
    icon: 'Wrench',
    image: 'facility',
    title: 'Facility & Operational Support',
    short: 'Housekeeping, maintenance assistance and general support staff for commercial premises.',
    description:
      'We provide support personnel who keep commercial and industrial premises running smoothly, including housekeeping, pantry, maintenance assistance and front-office support, with supervision and replacement cover built in.',
    benefits: [
      'Housekeeping and pantry staff',
      'Maintenance and technical assistance',
      'Front-office and administrative support',
      'Supervision and replacement cover',
    ],
  },
]

export const industries = [
  {
    id: 'logistics',
    enabled: true,
    icon: 'Truck',
    image: 'indLogistics',
    title: 'Logistics & Transportation',
    text: 'Third-party logistics providers, courier networks and fleet operators rely on dependable ground teams. We provide loaders, sorters, dispatch staff and hub associates who keep shipments moving on schedule.',
    roles: ['Loaders & unloaders', 'Sorters', 'Dispatch associates', 'Hub supervisors'],
  },
  {
    id: 'warehousing',
    enabled: true,
    icon: 'Warehouse',
    image: 'indWarehousing',
    title: 'Warehousing & Distribution',
    text: 'Fulfilment centres and distribution hubs need consistent shift coverage to meet order cut-offs. Our associates support receiving, putaway, picking, packing and inventory counts.',
    roles: ['Pickers & packers', 'Inventory associates', 'Forklift operators', 'Shift leads'],
  },
  {
    id: 'manufacturing',
    enabled: true,
    icon: 'Factory',
    image: 'indManufacturing',
    title: 'Manufacturing & Industrial',
    text: 'Production lines cannot pause for staffing gaps. We supply operators, helpers and technicians who are screened for the skills and safety awareness that industrial environments demand.',
    roles: ['Machine operators', 'Production helpers', 'Quality checkers', 'Maintenance technicians'],
  },
  {
    id: 'corporate',
    enabled: true,
    icon: 'Building',
    image: 'indCorporate',
    title: 'Corporate & Commercial Facilities',
    text: 'Offices, business parks and commercial premises need reliable support teams. We deploy administrative and operational support staff with clear reporting and replacement cover.',
    roles: ['Office assistants', 'Front-office staff', 'Data entry operators', 'Support staff'],
  },
  {
    id: 'construction',
    enabled: true,
    icon: 'HardHat',
    image: 'indConstruction',
    title: 'Infrastructure & Construction',
    text: 'Project timelines depend on having the right crews on site at each phase. We supply skilled and general labour, mobilised against your project schedule and site requirements.',
    roles: ['Site helpers', 'Skilled tradespeople', 'Store keepers', 'Site supervisors'],
  },
  {
    id: 'retail',
    enabled: true,
    icon: 'ShoppingBag',
    image: 'indRetail',
    title: 'Retail & Supply Chain',
    text: 'From distributor warehouses to store back-ends, retail supply chains run on accurate, timely handling. We provide staff for stock movement, replenishment and order fulfilment.',
    roles: ['Stock associates', 'Replenishment staff', 'Delivery helpers', 'Billing assistants'],
  },
]

export const strengths = [
  { icon: 'ShieldCheck', title: 'Reliable Workforce Solutions', text: 'Associates are screened and briefed before deployment, and replacements are arranged promptly when needed.' },
  { icon: 'Gauge', title: 'Operational Excellence', text: 'Structured processes for attendance, supervision and reporting keep every deployment running to plan.' },
  { icon: 'BadgeCheck', title: 'Quality-Focused Approach', text: 'We match people to roles with care, because the right fit reduces attrition and protects productivity.' },
  { icon: 'SlidersHorizontal', title: 'Flexible Staffing Support', text: 'Headcount adjusts with your volumes, whether you need a few associates or a full shift team.' },
  { icon: 'Network', title: 'Professional Coordination', text: 'A dedicated coordinator manages your account, so you always know whom to call and what is happening.' },
  { icon: 'Handshake', title: 'Client-Centric Services', text: 'Our service is built around your operating model, site conditions and reporting needs, not a fixed template.' },
]

export const approach = [
  {
    title: 'Understand',
    subtitle: 'Requirement assessment',
    text: 'We begin by studying how your operation actually runs: the roles you need, volumes and peaks, shift patterns, site conditions and the compliance obligations that apply.',
    points: ['Role and skill mapping', 'Volume and shift-pattern review', 'Applicable wages and statutory norms'],
  },
  {
    title: 'Plan',
    subtitle: 'Workforce plan and proposal',
    text: 'We translate your requirement into a clear deployment plan with headcount, skill mix and timelines, supported by a transparent cost structure and agreed service levels.',
    points: ['Headcount and skill-mix plan', 'Deployment schedule', 'Cost breakdown and service levels'],
  },
  {
    title: 'Deploy',
    subtitle: 'Sourcing, onboarding and induction',
    text: 'Candidates are sourced, screened and documented before they reach your site. Each associate is onboarded on our payroll and briefed on your site rules and safety norms.',
    points: ['Screening and document verification', 'PF and ESIC enrolment', 'Site induction and safety briefing'],
  },
  {
    title: 'Manage',
    subtitle: 'Supervision, payroll and review',
    text: 'Once the team is in place, we manage attendance, replacements, payroll and statutory filings, and review performance with you at regular intervals to keep standards high.',
    points: ['Attendance and replacement support', 'Payroll and statutory filings', 'Periodic performance reviews'],
  },
]

export const engagementIncludes = ['A dedicated account coordinator', 'Clear escalation path', 'Regular performance reviews', 'Audit-ready compliance records']

export const values = [
  { title: 'Integrity', text: 'We are honest with clients and associates about what we can deliver, and we keep our commitments.' },
  { title: 'Accountability', text: 'Each deployment has a named owner who answers for its outcomes.' },
  { title: 'Respect for People', text: 'Associates are paid correctly and on time, with full statutory benefits, and treated with dignity on every site.' },
  { title: 'Compliance', text: 'Labour laws and statutory obligations are non-negotiable in every engagement.' },
  { title: 'Continuous Improvement', text: 'We review what works, learn from what does not and refine our processes accordingly.' },
  { title: 'Safety First', text: 'Every associate is briefed on site safety norms before deployment, and we work with you to keep every shift safe.' },
]

export const commitments = [
  'Transparent terms and costing, agreed before deployment begins',
  'Timely wage payments and statutory contributions for every associate',
  'Prompt response to replacement and escalation requests',
  'Regular review meetings and clear reporting',
  'Confidential handling of your business information',
]

export const careerRoles = [
  { icon: 'Package', title: 'Warehouse & Logistics', roles: 'Picker, packer, loader, sorter, inventory associate' },
  { icon: 'Forklift', title: 'Equipment Operation', roles: 'Forklift operator, reach-truck operator, machine operator' },
  { icon: 'Wrench', title: 'Skilled Trades', roles: 'Electrician, technician, maintenance assistant' },
  { icon: 'ClipboardList', title: 'Supervision', roles: 'Shift lead, team leader, site supervisor' },
  { icon: 'Monitor', title: 'Office & Support', roles: 'Data entry operator, office assistant, front office' },
  { icon: 'Truck', title: 'Delivery & Transport', roles: 'Delivery associate, driver, delivery helper' },
]

export const jobRoleOptions = [
  'Picker / Packer',
  'Loader / Unloader',
  'Warehouse Associate',
  'Forklift Operator',
  'Machine Operator',
  'Technician / Electrician',
  'Delivery Associate / Driver',
  'Supervisor / Team Leader',
  'Data Entry / Office Support',
  'Warehouse Manager',
  'Operations Manager',
  'Recruiter',
  'Human Resources (HR)',
  'Other',
]

export const experienceOptions = ['Fresher', 'Less than 1 year', '1–3 years', '3–5 years', 'More than 5 years']

export const faqs = [
  {
    category: 'Manpower Supply',
    items: [
      { q: 'What types of manpower do you provide?', a: 'We provide skilled, semi-skilled and unskilled manpower, including warehouse associates, loaders, pickers and packers, machine and forklift operators, technicians, supervisors, delivery staff and office support personnel.' },
      { q: 'How quickly can you deploy associates?', a: 'Timelines depend on the number of associates, the skills required and the location. Once requirements are confirmed, we share a deployment schedule. For urgent or peak-season requirements, please tell us early so we can prioritise sourcing.' },
      { q: 'What happens if an associate is absent or leaves?', a: 'Replacement support is part of our service. Your coordinator arranges a suitable replacement as quickly as possible to keep your headcount stable.' },
      { q: 'Is there a minimum headcount requirement?', a: 'No fixed minimum applies. We support both small teams and large shift-based deployments; terms are discussed according to your requirement.' },
    ],
  },
  {
    category: 'Recruitment',
    items: [
      { q: 'How are candidates screened?', a: 'Candidates are assessed for relevant experience and role fit, and their identity and supporting documents are verified. Additional checks can be agreed for specific roles.' },
      { q: 'Do you support permanent hiring as well?', a: 'Yes. In addition to contract staffing, we can source and shortlist candidates for positions you intend to hire directly onto your own payroll.' },
    ],
  },
  {
    category: 'Outsourcing & Payroll',
    items: [
      { q: 'Who is the employer of the deployed associates?', a: 'Under a staffing or outsourcing arrangement, associates are on our payroll. We are responsible for their wages, statutory contributions and employment records, while they work at your site under agreed terms.' },
      { q: 'Do you handle PF and ESIC compliance?', a: 'Yes. We manage PF and ESIC registration, monthly contributions and returns for associates on our payroll, and maintain the records required for audits.' },
      { q: 'Can you take over the payroll of our existing staff?', a: 'Yes. Payrolling arrangements can be set up for associates you have already identified, with payroll processing and statutory compliance handled by us.' },
    ],
  },
  {
    category: 'Logistics Support',
    items: [
      { q: 'Do you support third-party logistics (3PL) operations?', a: 'Yes. Logistics and warehousing operations are a core focus. We provide teams for inbound, putaway, picking, packing, dispatch and hub operations.' },
      { q: 'Can you manage seasonal or peak-period demand?', a: 'Yes. We plan additional headcount ahead of sale events, festive seasons and month-end peaks, and scale back once volumes normalise.' },
    ],
  },
  {
    category: 'Business Enquiries',
    items: [
      { q: 'Which locations do you serve?', a: 'Please share your site location when you contact us, and our team will confirm coverage and deployment timelines for that region.' },
      { q: 'How do I request a quotation?', a: 'Use the Get a Quote button or the contact form, and include the roles, number of associates, location and expected start date. Our team will respond with a proposal.' },
      { q: 'How is pricing determined?', a: 'Pricing depends on the roles, skill levels, headcount, shift patterns, location and applicable statutory wages. We share a transparent cost breakdown with every proposal.' },
    ],
  },
]

/**
 * BRANDS — logos in the scrolling strip on the homepage: organisations where
 * Swarnyx has deployed or supported manpower, directly or through partners.
 * Logo files live in /public/clients (transparent WebP/PNG). `w` and `h` are the
 * display size in pixels, balanced so every logo looks equally large.
 * Set enabled: false to hide one. Show only brands you have worked with.
 */
export const clients = [
  { name: 'Amazon', logo: 'amazon.webp', w: 72, h: 60, enabled: true },
  { name: 'Flipkart', logo: 'flipkart.webp', w: 62, h: 62, enabled: true },
  { name: 'ElasticRun', logo: 'elasticrun.webp', w: 141, h: 30, enabled: true },
  { name: 'Myntra', logo: 'myntra.webp', w: 60, h: 62, enabled: true },
  { name: 'Mahindra', logo: 'mahindra.webp', w: 93, h: 46, enabled: true },
  { name: 'Shree Vasu Logistics Limited', logo: 'shree-vasu-logistics.webp', w: 186, h: 24, enabled: true },
  { name: 'Meesho', logo: 'meesho.webp', w: 62, h: 62, enabled: true },
  { name: 'Adidas', logo: 'adidas.webp', w: 80, h: 54, enabled: true },
  { name: 'bigbasket', logo: 'bigbasket.webp', w: 48, h: 62, enabled: true },
  { name: 'Justdial', logo: 'justdial.webp', w: 132, h: 33, enabled: true },
  { name: 'Ninjacart', logo: 'ninjacart.webp', w: 80, h: 54, enabled: true },
  { name: 'DLF Mall of India', logo: 'dlf.webp', w: 77, h: 56, enabled: true },
  { name: 'Campus', logo: 'campus.webp', w: 159, h: 27, enabled: true },
  { name: 'PW (Physics Wallah)', logo: 'pw.webp', w: 62, h: 62, enabled: true },
]

/** Short trust points shown under the client logos on the homepage. */
export const trustPoints = ['PAN India workforce deployment', 'PF & ESIC compliant payroll', 'Dedicated account coordination']
