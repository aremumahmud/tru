import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import GuardMark from '../components/common/GuardMark'
import Breadcrumb from '../components/common/Breadcrumb'
import ServiceGroups from '../components/common/ServiceGroups'
import { business } from '../data/business'
import useReveal from '../hooks/useReveal'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services' },
]

export default function Services() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      <SEO
        title="Home Care Services in Pearland & Greater Houston"
        description={`Explore ${business.shortName}'s Home Health and Personal Assistance Services — skilled nursing, wound care, medication management, therapy, personal care, companion care, respite, and dementia support across ${business.serviceArea}.`}
        path="/services"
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
              <h1>Our Services</h1>
              <p className="lead">Skilled Home Health and non-skilled Personal Assistance Services, shaped around your loved one's needs.</p>
            </div>
          </div>
          <Link to="/request-consultation" className="btn btn-mar">
            Request a Consultation
          </Link>
        </div>
      </section>

      <section>
        <div className="wrap">
          <ServiceGroups />
        </div>
      </section>

      <section className="cta">
        <div className="wrap reveal">
          <h2>Not sure which service fits?</h2>
          <p>Tell us about your loved one and we'll help you find the right kind of support — free, and with no pressure.</p>
          <div className="cta-actions">
            <Link to="/request-consultation" className="btn btn-out-w">
              Request a Free Consultation
            </Link>
            <a href={business.phoneHref} className="btn btn-out-w">
              Call {business.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
