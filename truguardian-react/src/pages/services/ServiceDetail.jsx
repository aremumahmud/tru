import { useParams, Link, Navigate } from 'react-router-dom'
import SEO from '../../components/common/SEO'
import Icon from '../../components/common/Icon'
import GuardMark from '../../components/common/GuardMark'
import Breadcrumb from '../../components/common/Breadcrumb'
import { business } from '../../data/business'
import { services, getServiceBySlug } from '../../data/services'
import useReveal from '../../hooks/useReveal'
import { breadcrumbSchema, serviceSchema } from '../../utils/schema'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)
  const revealRef = useReveal([slug])

  if (!service) return <Navigate to="/services" replace />

  const otherServices = services.filter((s) => s.slug !== slug)
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title },
  ]

  return (
    <div ref={revealRef}>
      <SEO
        title={service.title}
        description={`${service.summary} Serving ${business.serviceArea}. ${service.category === 'home-health' ? 'Skilled Home Health' : 'Personal Assistance Services'} from ${business.shortName}.`}
        path={`/services/${service.slug}`}
        jsonLd={[breadcrumbSchema(crumbs), serviceSchema(service)]}
      />

      <section className="svc-hero">
        <div className="wrap">
          <Breadcrumb items={crumbs} className="crumb" />
          <div className="svc-hero-inner">
            <div className="svc-hero-ico">
              <Icon path={service.icon} />
            </div>
            <div>
              <h1>{service.title}</h1>
              <p className="lead">{service.lead}</p>
            </div>
          </div>
          <Link to="/request-consultation" className="btn btn-mar">
            Request a Consultation
          </Link>
        </div>
      </section>

      <section className="svc-content">
        <div className="wrap svc-content-grid">
          <div className="svc-main">
            <div className="photo">
              <img
                src={service.image}
                alt={`${service.title} provided by ${business.shortName} caregiver`}
                loading="lazy"
                width="900"
                height="540"
              />
            </div>
            <p>{service.intro}</p>
            <h2>What's included</h2>
            <ul className="incl">
              {service.includes.map((item) => (
                <li key={item}>
                  <GuardMark color="var(--maroon)" /> {item}
                </li>
              ))}
            </ul>
            <h2>Who it's for</h2>
            <p>{service.whoFor}</p>
          </div>
          <aside className="svc-aside">
            <div className="aside-card">
              <h3>Explore other services</h3>
              <ul className="other">
                {otherServices.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="aside-cta">
              <h3>Let's talk</h3>
              <p>We'll help you choose the right care for your loved one — free, and with no pressure.</p>
              <Link to="/request-consultation" className="btn">
                Request a Callback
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
