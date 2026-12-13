import { site } from './site'

/**
 * Page titles and meta descriptions, one entry per page.
 * Used in the browser (useSeo) and baked into each page's own HTML file at build time.
 */
export const seo = {
  home: {
    path: '/',
    description:
      'Swarnyx Technologies delivers dependable manpower supply, workforce outsourcing, payroll and logistics workforce support, helping businesses build efficient teams and maintain seamless operations.',
  },
  about: {
    path: '/about',
    title: 'About Us',
    description: 'Learn who Swarnyx Technologies is: a workforce solutions company providing manpower supply, outsourcing, payroll and compliance support to businesses across sectors.',
  },
  services: {
    path: '/services',
    title: 'Our Services',
    description: 'Manpower supply and staffing, workforce outsourcing, recruitment support, skilled and unskilled manpower, logistics workforce support, and payroll and statutory compliance.',
  },
  industries: {
    path: '/industries',
    title: 'Industries We Serve',
    description: 'Workforce solutions for logistics and transportation, warehousing and distribution, manufacturing, corporate facilities, infrastructure and construction, and retail supply chains.',
  },
  whyChooseUs: {
    path: '/why-choose-us',
    title: 'Why Choose Us',
    description: 'Why businesses choose Swarnyx Technologies: reliable manpower, flexible staffing, professional coordination, quality-focused operations and long-term partnerships.',
  },
  careers: {
    path: '/careers',
    title: 'Careers',
    description: `Join ${site.brand}. Apply for warehouse, logistics, operator, technician, delivery, supervisory and office support roles with timely salary and statutory benefits.`,
  },
  contact: {
    path: '/contact',
    title: 'Contact Us',
    description: `Contact ${site.brand} to discuss manpower supply, workforce outsourcing, payroll or logistics workforce requirements. Request a quotation or speak to our team.`,
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions',
    description: 'Answers to common questions about manpower supply, recruitment, workforce outsourcing, payroll and compliance, logistics support and business enquiries with Swarnyx Technologies.',
  },
  notFound: { title: 'Page not found', description: 'The page you are looking for could not be found.' },
}

export const pageTitle = (entry) => (entry.title ? `${entry.title} | ${site.name}` : `${site.name} | ${site.tagline}`)
