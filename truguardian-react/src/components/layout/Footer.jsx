import { Link } from 'react-router-dom'
import { business } from '../../data/business'
import { footerServiceLinks, footerCompanyLinks } from '../../data/nav'
import logo from '../../assets/logo.webp'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="brand">
              <span className="mark">
                <img src={logo} alt={`${business.name} logo`} width="42" height="42" />
              </span>
              <span className="bt">
                <span className="nm">
                  <b>Tru</b>Guardian
                </span>
                <span className="tg">Home Care Services</span>
              </span>
            </span>
            <p className="ft">
              Skilled Home Health and Personal Assistance Services across {business.serviceArea}.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {footerServiceLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {footerCompanyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
              <li>
                <a href={business.phoneHref}>{business.phone}</a>
              </li>
              <li>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>
            © {year} {business.name} All rights reserved.
          </span>
          <span className="disc">{business.disclaimer}</span>
        </div>
      </div>
    </footer>
  )
}
