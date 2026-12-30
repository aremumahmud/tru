import ServiceCard from './ServiceCard'
import { serviceGroups, servicesInGroup } from '../../data/services'

export default function ServiceGroups() {
  return (
    <div className="svc-groups">
      {serviceGroups.map((g) => (
        <div key={g.id} className="svc-group" id={g.id}>
          <div className="svc-group-head reveal">
            <span className={`svc-group-tag svc-group-tag--${g.id}`}>{g.short}</span>
            <h3>{g.title}</h3>
            <p>{g.intro}</p>
          </div>
          <div className={`svc-grid svc-grid--${g.id}`}>
            {servicesInGroup(g.id).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
