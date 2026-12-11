import { publicEmail } from './site'

export const defaultSeo = {
  siteName: 'OrthoHouse UK — Orthopaedic Medical Devices',
  title: 'OrthoHouse UK — Orthopaedic Implants & Trauma Systems for Surgeons & Hospitals',
  description:
    'OrthoHouse UK distributes premium orthopaedic implants, trauma systems, foot & ankle, arthroplasty, and bone graft solutions to surgeons, hospitals, and NHS trusts. MHRA registered with NHS Scotland framework approval.',
  keywords:
    'orthohouse uk, orthopaedic implants, trauma systems, arthroplasty, foot and ankle, bone graft, NHS Scotland framework, MHRA registered, medical device distributor, UK orthopaedic',
  locale: 'en_GB'
}

export const pageSeo = {
  home: {
    title: 'Home',
    description: defaultSeo.description,
    keywords: defaultSeo.keywords
  },
  about: {
    title: 'About Us',
    description:
      'Learn how OrthoHouse UK connects world-class orthopaedic manufacturers with surgeons and hospitals across the United Kingdom. MHRA registered distributor with dedicated clinical support.',
    keywords:
      'about OrthoHouse UK, orthopaedic distributor, medical device supplier, NHS framework, UK orthopaedic company'
  },
  products: {
    title: 'Products — Orthopaedic Portfolio',
    description:
      'Browse OrthoHouse UK\'s portfolio of trauma fixation, arthroplasty, foot & ankle, and bone graft solutions from trusted global partners.',
    keywords:
      'orthopaedic products UK, trauma implants, joint replacement, foot ankle systems, bone graft, surgical implants catalogue'
  },
  partners: {
    title: 'Partners — Global Manufacturers',
    description:
      'Discover OrthoHouse UK\'s network of world-leading orthopaedic manufacturers. Strategic partnerships delivering innovation and clinical excellence to UK hospitals.',
    keywords:
      'orthopaedic partners UK, medical device manufacturers, trauma implant suppliers, arthroplasty partners'
  },
  contact: {
    title: 'Contact Us',
    description:
      `Contact OrthoHouse UK for product enquiries, clinical consultations, and partnership discussions. London: 2 Kingdom Street, W2 6BD. Email ${publicEmail} or call +44 20 3368 3036.`,
    keywords:
      'contact OrthoHouse UK, orthopaedic product enquiry, hospital supplier contact, London medical device distributor'
  },
  blog: {
    title: 'Blog — Clinical Insights',
    description:
      'Clinical insights, product updates, and orthopaedic industry news from the OrthoHouse UK team.',
    keywords:
      'orthopaedic blog UK, clinical insights, trauma surgery updates, arthroplasty news'
  },
  gallery: {
    title: 'Gallery',
    description:
      'Explore OrthoHouse UK events, product showcases, and conference highlights from the British orthopaedic community.',
    keywords:
      'orthopaedic events UK, BOA congress, BOFAS, medical device showcase'
  },
  testimonials: {
    title: 'Testimonials',
    description:
      'Hear from surgeons and hospital leaders who partner with OrthoHouse UK for orthopaedic implants and clinical support.',
    keywords:
      'OrthoHouse UK testimonials, surgeon feedback, hospital supplier reviews'
  },
  faqs: {
    title: 'FAQs',
    description:
      'Frequently asked questions about OrthoHouse UK products, NHS supply, MHRA compliance, and clinical support.',
    keywords:
      'OrthoHouse UK FAQ, orthopaedic supplier questions, NHS framework, MHRA medical devices'
  },
  compliance: {
    title: 'Compliance and Corporate Governance',
    description:
      'View OrthoHouse UK compliance and corporate governance documents, plus our accessibility statement.',
    keywords:
      'OrthoHouse UK compliance, corporate governance, company policies, accessibility statement, medical device compliance'
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found on OrthoHouse UK.',
    keywords: defaultSeo.keywords
  }
}
