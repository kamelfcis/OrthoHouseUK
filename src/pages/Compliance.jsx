import SEO from '../components/SEO/SEO'
import { compliancePage } from '../content/compliance'
import { pageSeo } from '../content/seo'
import './Compliance.css'

const FALLBACK_TITLE = 'Compliance and Corporate Governance'
const FALLBACK_INTRO = 'Click on buttons below to view.'

const renderParagraphWithContact = (text, contactEmail, contactEmailHref) => {
  if (!contactEmail || !text.includes(contactEmail)) {
    return text
  }

  const [before, after] = text.split(contactEmail)
  return (
    <>
      {before}
      <a href={contactEmailHref || `mailto:${contactEmail}`}>{contactEmail}</a>
      {after}
    </>
  )
}

const ComplianceStatement = ({
  heading,
  paragraphs,
  contactEmail,
  contactEmailHref,
  headingId
}) => (
  <article className="compliance-statement" aria-labelledby={headingId}>
    <h2 id={headingId}>{heading}</h2>
    {paragraphs.map((paragraph) => (
      <p key={paragraph}>
        {renderParagraphWithContact(paragraph, contactEmail, contactEmailHref)}
      </p>
    ))}
  </article>
)

const Compliance = () => {
  const pageTitle = compliancePage.pageTitle || FALLBACK_TITLE
  const introText = compliancePage.introText || FALLBACK_INTRO
  const documents = (compliancePage.documents || []).filter(
    (document) => typeof document.pdfPath === 'string' && document.pdfPath.trim() !== ''
  )

  const buildStatement = (section) => {
    if (!section?.heading) {
      return null
    }

    const paragraphs = (section.paragraphs || []).filter(
      (paragraph) => typeof paragraph === 'string' && paragraph.trim() !== ''
    )

    if (paragraphs.length === 0) {
      return null
    }

    return {
      heading: section.heading,
      paragraphs,
      contactEmail: section.contactEmail,
      contactEmailHref: section.contactEmailHref
    }
  }

  const statementSections = [
    buildStatement(compliancePage.accessibility),
    buildStatement(compliancePage.diversityEquality)
  ].filter(Boolean)

  return (
    <div className="compliance-page">
      <SEO
        title={pageSeo.compliance.title}
        description={pageSeo.compliance.description}
        keywords={pageSeo.compliance.keywords}
      />

      <header className="compliance-hero" aria-labelledby="compliance-hero-heading">
        <div className="compliance-hero__overlay" aria-hidden="true" />
        <div className="compliance-hero__grain" aria-hidden="true" />
        <div className="compliance-hero__bleed" aria-hidden="true" />
        <div className="container compliance-hero__content">
          <div className="compliance-hero__copy">
            <p className="compliance-hero__eyebrow">Corporate governance</p>
            <h1 id="compliance-hero-heading">{pageTitle}</h1>
          </div>
        </div>
      </header>

      <section className="compliance-body" aria-label="Compliance documents and statements">
        <div className="compliance-body__grid">
          <div className="compliance-body__documents">
            <div className="compliance-body__documents-inner">
              <p className="compliance-body__label">Documents</p>
              <p className="compliance-body__intro">{introText}</p>

              {documents.length === 0 ? (
                <p className="compliance-body__message">
                  Compliance documents will appear here once they are added.
                </p>
              ) : (
                <div className="compliance-body__list">
                  {documents.map((document) => (
                    <a
                      className="compliance-body__link"
                      key={document.id}
                      href={document.pdfPath.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${document.label} (opens PDF in a new tab)`}
                    >
                      {document.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {statementSections.length > 0 ? (
            <div className="compliance-body__statements">
              <div className="compliance-body__statements-panel">
                {statementSections.map((section, index) => (
                  <ComplianceStatement
                    key={section.heading}
                    heading={section.heading}
                    paragraphs={section.paragraphs}
                    contactEmail={section.contactEmail}
                    contactEmailHref={section.contactEmailHref}
                    headingId={`compliance-statement-heading-${index}`}
                  />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}

export default Compliance