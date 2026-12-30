import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import GuardMark from '../components/common/GuardMark'
import Icon from '../components/common/Icon'
import Breadcrumb from '../components/common/Breadcrumb'
import { business } from '../data/business'
import { values } from '../data/values'
import { images } from '../data/images'
import useReveal from '../hooks/useReveal'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About' },
]

export default function About() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      <SEO
        title="About Us"
        description={`Learn about ${business.name} — our story, mission, and the caregivers who watch over families across ${business.serviceArea}.`}
        path="/about"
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
              <h1>About {business.shortName}</h1>
              <p className="lead">A guardian for those you love, right here in {business.address.city}.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="wrap about-grid">
          <div className="about-art reveal">
            <div className="about-pic crest">
              <img src={images.about} alt="A caregiver spending time with her client at home" loading="lazy" />
            </div>
          </div>
          <div className="about-text reveal">
            <span className="eyebrow">
              <GuardMark /> Our Story
            </span>
            <h2>Care built on trust, close to home</h2>
            <p>
              {business.name} was founded on a simple idea: families deserve a guardian they can trust with
              the people they love most. We started right here in Pearland, Texas, and built our approach
              around what families actually need — skilled Home Health from licensed nurses and therapists, and
              dependable Personal Assistance Services, all delivered with genuine warmth.
            </p>
            <p>
              Today we serve families across {business.serviceArea}, matching caregivers thoughtfully with
              each client and building care plans around real routines, real preferences, and real people.
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--mist)' }}>
        <div className="wrap about-grid">
          <div className="about-text reveal">
            <span className="eyebrow">
              <GuardMark /> Our Mission
            </span>
            <h2>Watching over what matters most</h2>
            <p>
              Our mission is to give families genuine peace of mind by providing safe, compassionate
              skilled and non-skilled care that lets loved ones stay in the place they know best — their own home.
            </p>
          </div>
          <div className="about-text reveal">
            <span className="eyebrow">
              <GuardMark /> Our Vision
            </span>
            <h2>A trusted guardian in every home we serve</h2>
            <p>
              We envision a Greater Houston area where every family facing the challenges of aging or
              recovery has a dependable, caring partner standing beside them — proactive, honest, and always
              watchful.
            </p>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> Why Choose Us
            </span>
            <h2>What sets our care apart</h2>
            <div className="divide">
              <GuardMark color="var(--maroon)" />
            </div>
          </div>
          <div className="val-grid">
            {values.map((v) => (
              <div className="val reveal" key={v.title}>
                <div className="vico">
                  <Icon path={v.icon} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> Our Team
            </span>
            <h2>Caregivers chosen with care</h2>
            <p>
              Every TruGuardian caregiver is screened for integrity and dependability, and thoughtfully
              matched to each family's needs, personality, and routine. Ongoing training and close
              coordination with our care team keep every visit consistent and dependable.
            </p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap reveal">
          <h2>Let's talk about your loved one's care</h2>
          <p>We'll listen to what your family needs and help you find the right kind of support.</p>
          <div className="cta-actions">
            <Link to="/request-consultation" className="btn btn-out-w">
              Request a Free Consultation
            </Link>
            <Link to="/services" className="btn btn-out-w">
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
