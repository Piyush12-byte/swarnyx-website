/**
 * IMAGES — one place to manage every photograph on the site.
 *
 * Every slot currently uses a Swarnyx illustration from
 * /public/images/illustrations (same style as the company video).
 * To use real photographs of your teams instead, drop files in /public/images
 * and change the src here, e.g. hero: { src: '/images/hero.jpg', alt: '...' }.
 *
 * If any image fails to load, the site shows a designed navy panel with a
 * caption instead of a broken-image icon.
 */
const ill = (name) => `${import.meta.env.BASE_URL}images/illustrations/${name}.svg`

export const images = {
  hero: { src: ill('hero'), alt: 'Warehouse team moving stock between pallet racks at night shift' },
  about: { src: ill('about'), alt: 'Supervisor and associate reviewing the shift roster in a site office' },
  aboutTeam: { src: ill('aboutTeam'), alt: 'Supervisor briefing a shift team beside warehouse racks' },
  careers: { src: ill('careers'), alt: 'Associates working on a packing line' },
  contact: { src: ill('outsourcing'), alt: 'Operations desk with workforce dashboards' },
  whyUs: { src: ill('whyUs'), alt: 'Team loading a delivery truck at the dock' },

  // Services
  manpower: { src: ill('manpower'), alt: 'Associates picking, moving and carrying stock in a warehouse' },
  outsourcing: { src: ill('outsourcing'), alt: 'Managed operations desk with roster and performance dashboards' },
  recruitment: { src: ill('recruitment'), alt: 'Candidate file, verified documents and ID card' },
  skilled: { src: ill('skilled'), alt: 'Technician operating an industrial machine' },
  logistics: { src: ill('logistics'), alt: 'Associates loading cartons into a truck at the loading dock' },
  payroll: { src: ill('payroll'), alt: 'Payslip, PF, ESIC and payroll folders with a calculator' },
  facility: { src: ill('facility'), alt: 'Support staff in a clean commercial facility' },

  // Industries
  indLogistics: { src: ill('indLogistics'), alt: 'Delivery truck on the highway beside a container yard' },
  indWarehousing: { src: ill('indWarehousing'), alt: 'Forklift and supervisor between warehouse racks' },
  indManufacturing: { src: ill('indManufacturing'), alt: 'Production line with a robotic arm and operators' },
  indCorporate: { src: ill('indCorporate'), alt: 'Corporate office building' },
  indConstruction: { src: ill('indConstruction'), alt: 'Construction site with a tower crane and workers' },
  indRetail: { src: ill('indRetail'), alt: 'Store associate restocking retail shelves' },
}
