/**
 * Static Compliance and Corporate Governance page content.
 * No Supabase — edit this file and place PDFs under public/compliance/.
 *
 * To add a document button:
 * 1. Put the PDF in public/compliance/ (e.g. public/compliance/modern-slavery-statement.pdf)
 * 2. Add an entry below, for example:
 *    {
 *      id: 'modern-slavery',
 *      label: 'Modern Slavery Statement',
 *      pdfPath: '/compliance/modern-slavery-statement.pdf'
 *    }
 * Only entries with a non-empty pdfPath are shown on the page.
 */

export const compliancePage = {
  pageTitle: 'Compliance and Corporate Governance',
  introText: 'Select a document below to open the PDF in a new tab.',
  documents: [
    {
      id: 'carbon-reduction-plan',
      label: 'Carbon Reduction Plan Guidance',
      pdfPath: '/compliance/carbon-reduction-plan-guidance.pdf'
    }
  ],
  accessibility: {
    heading: 'Accessibility statement',
    paragraphs: [
      'At OrthoHouse UK, we are dedicated to ensuring that our websites, mobile applications, and other digital content are accessible to all of our customers, including those with disabilities.',
      'If you have any feedback or suggestions on how we can improve the accessibility of our websites, please contact us at info@ortho-house.com. We value your input and are committed to making continuous improvements to our websites to ensure they are accessible to everyone.'
    ],
    contactEmail: 'info@ortho-house.com',
    contactEmailHref: 'mailto:info@ortho-house.com'
  },
  diversityEquality: {
    heading: 'Diversity, Equality and Inclusion Statement',
    paragraphs: [
      'OrthoHouse UK is committed to creating an inclusive culture in which every colleague, partner, and customer is treated with fairness, dignity, and respect.',
      'We aim to remove barriers to opportunity across recruitment, development, and procurement, and we do not tolerate discrimination or harassment in any form. If you would like to discuss our approach to diversity, equality and inclusion, please contact us at info@ortho-house.com.'
    ],
    contactEmail: 'info@ortho-house.com',
    contactEmailHref: 'mailto:info@ortho-house.com'
  }
}
