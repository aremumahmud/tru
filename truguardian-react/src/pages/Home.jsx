import { Link } from 'react-router-dom'
import SEO from '../components/common/SEO'
import GuardMark from '../components/common/GuardMark'
import Icon from '../components/common/Icon'
import ServiceCard from '../components/common/ServiceCard'
import BlogCard from '../components/common/BlogCard'
import ConsultationForm from '../components/forms/ConsultationForm'
import { business } from '../data/business'
import { services } from '../data/services'
import { blogPosts } from '../data/blog'
import { values } from '../data/values'
import { testimonials } from '../data/testimonials'
import { images } from '../data/images'
import useReveal from '../hooks/useReveal'
import { organizationSchema, websiteSchema } from '../utils/schema'

export default function Home() {
  const revealRef = useReveal()
  const latestPosts = blogPosts.slice(0, 3)

  return (
    <div ref={revealRef}>
      <SEO
        title="Non-Medical Home Care in Pearland, TX"
        description={business.description}
        path="/"
        jsonLd={[organizationSchema(), websiteSchema()]}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="reveal">
            <span className="eyebrow">
              <GuardMark /> Non-Medical Home Care · Pearland, TX
            </span>
            <h1>
              A watchful, caring guardian for your family in <span className="mar">Pearland</span>.
            </h1>
            <p className="lead">
              {business.shortName} Home Care Services brings dependable, non-medical support into your loved
              one's home — so they stay safe, comfortable, and well cared for in the place they know best.
            </p>
            <div className="hero-actions">
              <Link to="/request-consultation" className="btn btn-mar">
                Request a Free Consultation
              </Link>
              <Link to="/services" className="btn btn-out">
                Explore Our Care
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <GuardMark color="var(--maroon)" /> Screened, trusted caregivers
              </span>
              <span>
                <GuardMark color="var(--maroon)" /> Care watched over closely
              </span>
              <span>
                <GuardMark color="var(--maroon)" /> Serving the Greater Houston area
              </span>
            </div>
          </div>
          <div className="hero-art reveal">
            <div className="hero-pic crest">
              <img
                src={images.hero}
                alt="A TruGuardian caregiver visiting with a senior client at home"
                loading="eager"
                width="560"
                height="700"
              />
            </div>
            <div className="hero-badge">
              <GuardMark color="var(--maroon)" />
              <span>
                <b>Care you can trust</b>
                <span>Watchful &amp; dependable</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          <span>
            <GuardMark color="var(--silver-l)" /> Care shaped around each person
          </span>
          <span>
            <GuardMark color="var(--silver-l)" /> Dependable, vetted caregivers
          </span>
          <span>
            <GuardMark color="var(--silver-l)" /> A protective, watchful presence
          </span>
        </div>
      </div>

      <section id="services">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> How We Help
            </span>
            <h2>Care that stands guard over home</h2>
            <div className="divide">
              <GuardMark color="var(--maroon)" />
            </div>
            <p>
              Non-medical support tailored to your loved one — from a few watchful hours a week to
              around-the-clock care.
            </p>
          </div>
          <div className="svc-grid">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about-grid">
          <div className="about-art reveal">
            <div className="about-pic crest">
              <img src={images.about} alt="A caregiver spending time with her client" loading="lazy" />
            </div>
          </div>
          <div className="about-text reveal">
            <span className="eyebrow">
              <GuardMark /> Why TruGuardian
            </span>
            <h2>A guardian for those you love</h2>
            <p>
              Our name is our promise. A guardian watches over, protects, and stands by the people in their
              care — and that's exactly the role we take on for families across {business.serviceArea}.
            </p>
            <p>
              It begins with caregivers chosen for their integrity and their dependability, and a plan built
              entirely around your loved one's needs, safety, and daily comfort.
            </p>
            <ul className="about-list">
              <li>
                <GuardMark color="var(--maroon)" /> A plan built around each person's needs
              </li>
              <li>
                <GuardMark color="var(--maroon)" /> Caregivers chosen for integrity and dependability
              </li>
              <li>
                <GuardMark color="var(--maroon)" /> Flexible scheduling that suits your family
              </li>
              <li>
                <GuardMark color="var(--maroon)" /> Honest, watchful communication throughout
              </li>
            </ul>
            <Link to="/about" className="btn btn-mar">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> What We Stand For
            </span>
            <h2>The values behind our care</h2>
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

      <section id="gallery">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> Moments of Care
            </span>
            <h2>Comfort and connection at home</h2>
          </div>
          <div className="gal-grid">
            <div className="gal reveal">
              <img src={images.gallery1} alt="Caregiver and client sharing a warm moment" loading="lazy" />
            </div>
            <div className="gal reveal">
              <img src={images.gallery2} alt="Companion care visit at home" loading="lazy" />
            </div>
            <div className="gal reveal">
              <img src={images.gallery3} alt="Caregiver assisting a client outdoors" loading="lazy" />
            </div>
            <div className="gal reveal">
              <img src={images.gallery4} alt="Caregiver providing attentive in-home care" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="quotes">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> Kind Words
            </span>
            <h2>What families tell us</h2>
            <p>Sample reviews shown for layout — replace with real, permissioned client testimonials.</p>
          </div>
          <div className="q-carousel">
            <div className="q-track">
              {testimonials.map((t, i) => (
                <div className="q" key={`${t.who}-${i}`}>
                  <div className="stars">★★★★★</div>
                  <span className="tag">Sample</span>
                  <p>"{t.quote}"</p>
                  <div className="who">— {t.who}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap reveal">
          <h2>Let TruGuardian watch over your loved one</h2>
          <p>Contact us for a free, relaxed conversation. We'll hear what your family needs and help you find care that fits.</p>
          <div className="cta-actions">
            <Link to="/request-consultation" className="btn btn-out-w">
              Start a Free Consultation
            </Link>
            <Link to="/blog" className="btn btn-out-w">
              Read Our Blog
            </Link>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap contact-grid">
          <div className="reveal">
            <span className="eyebrow">
              <GuardMark /> Get in Touch
            </span>
            <h2 style={{ fontSize: 'clamp(34px,3.9vw,48px)', margin: '14px 0 16px' }}>
              Standing by for your family
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: '16.5px', marginBottom: '24px' }}>
              Let us know your loved one's needs and we'll reach out to talk it through — at your pace, with
              no pressure at all.
            </p>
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
          </div>
          <div className="ccard reveal">
            <h3>Request a Free Consultation</h3>
            <p className="s">Send us a few details and our team will be in touch soon.</p>
            <ConsultationForm compact />
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">
              <GuardMark /> From the Blog
            </span>
            <h2>Guidance for families at home</h2>
          </div>
          <div className="blog-grid">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/blog" className="btn btn-out">
              View All Articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
