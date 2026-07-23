import SEO from '../components/common/SEO'
import GuardMark from '../components/common/GuardMark'
import Icon from '../components/common/Icon'
import Breadcrumb from '../components/common/Breadcrumb'
import ContactForm from '../components/forms/ContactForm'
import { business } from '../data/business'
import useReveal from '../hooks/useReveal'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact' },
]

export default function Contact() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      <SEO
        title="Contact Us"
        description={`Get in touch with ${business.name} in ${business.address.city}, TX. Call ${business.phone} or send us a message.`}
        path="/contact"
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
              <h1>Contact {business.shortName}</h1>
              <p className="lead">Standing by for your family — reach out any time.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap contact-grid">
          <div className="reveal">
            <div className="info-row">
              <span className="ic">
                <Icon path="M4 5c0 9 6 15 15 15l2-3-4-2-2 2c-3-1-6-4-7-7l2-2-2-4z" />
              </span>
              <div>
                <div className="lbl">Call Us</div>
                <a href={business.phoneHref} className="val2">
                  {business.phone}
                </a>
              </div>
            </div>
            <div className="info-row">
              <span className="ic">
                <Icon path="M3 6h18v12H3z M3 7l9 6 9-6" />
              </span>
              <div>
                <div className="lbl">Email</div>
                <a href={`mailto:${business.email}`} className="val2">
                  {business.email}
                </a>
              </div>
            </div>
            <div className="info-row">
              <span className="ic">
                <Icon path="M12 21s-7-5-7-11a7 7 0 0 1 14 0c0 6-7 11-7 11z" />
              </span>
              <div>
                <div className="lbl">Office</div>
                <div className="val2">{business.address.full}</div>
              </div>
            </div>
            <div className="info-row">
              <span className="ic">
                <Icon path="M12 12 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M12 7v5l3 2" />
              </span>
              <div>
                <div className="lbl">Hours</div>
                <div className="val2">{business.hours}</div>
              </div>
            </div>

            <div className="map-placeholder" role="img" aria-label={`Map showing ${business.address.full}`}>
              Map of {business.address.full}
              <br />
              [Embed a Google Map for this address before launch]
            </div>
          </div>

          <div className="card" style={{ padding: 34 }}>
            <h3>Send us a message</h3>
            <p className="s" style={{ color: 'var(--muted)', marginBottom: 22 }}>
              We typically respond within one business day.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
