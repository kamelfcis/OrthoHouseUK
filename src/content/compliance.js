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
  introText: 'Click on buttons below to view.',
  documents: [
    {
      id: 'carbon-reduction-plan',
      label: 'Carbon Reduction Plan',
      pdfPath: '/compliance/carbon-reduction-plan-guidance.pdf'
    },
    {
      id: 'modern-slavery',
      label: 'Modern Slavery Statement',
      pdfPath: '/compliance/modern-slavery-statement.pdf'
    }
  ],
  
}
