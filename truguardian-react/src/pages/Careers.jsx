import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import GuardMark from '../components/common/GuardMark'
import Breadcrumb from '../components/common/Breadcrumb'
import { business } from '../data/business'
import { openPositions, benefits } from '../data/careers'
import useReveal from '../hooks/useReveal'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Careers' },
]

export default function Careers() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      <SEO
        title="Careers — Join Our Caregiving Team"
        description={`Build a career with heart at ${business.name}. We're hiring warm, dependable caregivers across ${business.serviceArea}.`}
        path="/careers"
        jsonLd={breadcrumbSchema(crumbs)}
      />

      <section className="blog-hero">
        <div className="wrap">
          <Breadcrumb items={crumbs} className="crumb-line" />
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            <GuardMark /> Careers
          </span>
          <h1>Build a career with heart</h1>
          <p>We're seeking warm, dependable people who find real meaning in watching over and helping others at home.</p>
        </div>
      </section>

      <section className="svc-content roles-section">
        <div className="wrap svc-content-grid">
          <div className="svc-main">
            <p>
              Our caregivers are the heart of {business.shortName}. If you bring kindness, integrity, and a
              true dedication to caring for others, we'd love to hear from you — and we'll support your
              growth every step of the way.
            </p>
            <h2>Why work with us</h2>
            <ul className="incl">
              {benefits.map((b) => (
                <li key={b}>
                  <GuardMark color="var(--maroon)" /> {b}
                </li>
              ))}
            </ul>
            <h2>Open positions</h2>
            <div className="note-box">
              <strong>Sample roles shown.</strong> Update with current openings, pay, and requirements as
              positions become available.
            </div>
            <div className="roles">
              {openPositions.map((role) => (
                <div className="role" key={role.id}>
                  <div className="rtag">{role.tag}</div>
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                  <Link to="/request-consultation" className="btn btn-mar">
                    Apply Now
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <aside className="svc-aside">
            <div className="aside-cta">
              <h3>Ready to apply?</h3>
              <p>Reach out and we'll be in touch soon.</p>
              <Link to="/request-consultation" className="btn">
                Apply / Contact Us
              </Link>
              <a href={business.phoneHref} className="phone-cta">
                {business.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}
