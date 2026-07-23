import SEO from '../components/common/SEO'
import GuardMark from '../components/common/GuardMark'
import Icon from '../components/common/Icon'
import Breadcrumb from '../components/common/Breadcrumb'
import ConsultationForm from '../components/forms/ConsultationForm'
import { business } from '../data/business'
import useReveal from '../hooks/useReveal'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Request a Consultation' },
]

export default function RequestConsultation() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      <SEO
        title="Request a Free Consultation"
        description={`Request a free, no-obligation consultation with ${business.name}. Tell us about your loved one's needs and we'll reach out to talk it through.`}
        path="/request-consultation"
        jsonLd={breadcrumbSchema(crumbs)}
      />

      <section className="svc-hero">
        <div className="wrap">
          <Breadcrumb items={crumbs} className="crumb" />
          <div className="svc-hero-inner">
            <div className="svc-hero-ico">
              <GuardMark style={{ color: '#fff' }} />
            </div>
            <div>
              <h1>Request a Free Consultation</h1>
              <p className="lead">Tell us about your loved one and we'll reach out — at your pace, with no pressure.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="svc-content">
        <div className="wrap svc-content-grid">
          <div className="svc-main card" style={{ padding: 34 }}>
            <ConsultationForm />
          </div>
          <aside className="svc-aside">
            <div className="aside-card">
              <h3>What happens next</h3>
              <ul className="incl">
                <li>
                  <GuardMark color="var(--maroon)" /> We'll call or email within one business day
                </li>
                <li>
                  <GuardMark color="var(--maroon)" /> A relaxed conversation about your needs
                </li>
                <li>
                  <GuardMark color="var(--maroon)" /> A care plan built around your family
                </li>
              </ul>
            </div>
            <div className="aside-cta">
              <h3>Prefer to talk now?</h3>
              <p>Call us directly and we'll help right away.</p>
              <a href={business.phoneHref} className="btn">
                <Icon path="M4 5c0 9 6 15 15 15l2-3-4-2-2 2c-3-1-6-4-7-7l2-2-2-4z" /> {business.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
