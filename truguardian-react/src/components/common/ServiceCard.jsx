import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function ServiceCard({ service, className = 'svc reveal' }) {
  return (
    <Link className={className} to={`/services/${service.slug}`}>
      <div className="ico">
        <Icon path={service.icon} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="svc-more">Learn more →</span>
    </Link>
  )
}
