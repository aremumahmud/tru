import SEO from '../components/common/SEO'
import { business } from '../data/business'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Terms & Conditions' },
]

const EFFECTIVE_DATE = 'January 1, 2026'

export default function TermsAndConditions() {
  return (
    <div className="legal">
      <SEO
        title="Terms & Conditions"
        description={`Terms and Conditions for using the ${business.name} website and services.`}
        path="/terms-and-conditions"
        jsonLd={breadcrumbSchema(crumbs)}
      />

      <h1>Terms &amp; Conditions</h1>
      <p className="updated">Effective date: {EFFECTIVE_DATE}</p>

      <p>
        These Terms &amp; Conditions ("Terms") govern your use of the {business.name} website and your
        engagement with our non-medical home care services. By using our website or requesting our
        services, you agree to these Terms.
      </p>

      <h2>1. Nature of Our Services</h2>
      <p>
        {business.name} provides non-medical, in-home personal care and companionship services, including
        but not limited to personal care assistance, companion care, homemaking and meal preparation,
        respite care, transportation and errands, and dementia-related support. {business.disclaimer}
      </p>

      <h2>2. Use of Our Website</h2>
      <p>
        This website is provided for informational purposes to help you learn about our services and
        request a consultation. You agree to use the website only for lawful purposes and not to
        misrepresent your identity or submit false information through our forms.
      </p>

      <h2>3. Consultation Requests and Scheduling</h2>
      <p>
        Submitting a consultation request or contact form does not create a contractual obligation for
        services. Care arrangements, schedules, and pricing are confirmed directly with our team and
        documented in a separate service agreement prior to care beginning.
      </p>

      <h2>4. No Medical Advice</h2>
      <p>
        Nothing on this website or provided by our caregivers constitutes medical advice, diagnosis, or
        treatment. Always seek the advice of a physician or other qualified health provider with any
        questions regarding a medical condition.
      </p>

      <h2>5. Intellectual Property</h2>
      <p>
        All content on this website, including text, graphics, logos, and images, is the property of{' '}
        {business.name} or its licensors and is protected by applicable intellectual property laws. You may
        not reproduce or distribute this content without our prior written consent.
      </p>

      <h2>6. Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, {business.name} shall not be liable for any indirect,
        incidental, or consequential damages arising from your use of this website. Our liability in
        connection with any services provided is governed by the terms of the applicable service agreement.
      </p>

      <h2>7. Employment Inquiries</h2>
      <p>
        Career and employment information submitted through this website is used solely for recruitment
        purposes and does not guarantee an offer of employment.
      </p>

      <h2>8. Governing Law</h2>
      <p>
        These Terms are governed by the laws of the State of Texas, without regard to its conflict of law
        principles.
      </p>

      <h2>9. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of our website after changes are posted
        constitutes acceptance of the revised Terms.
      </p>

      <h2>10. Contact Us</h2>
      <p>Questions about these Terms can be directed to:</p>
      <ul>
        <li>{business.name}</li>
        <li>{business.address.full}</li>
        <li>
          Phone: <a href={business.phoneHref}>{business.phone}</a>
        </li>
        <li>
          Email: <a href={`mailto:${business.email}`}>{business.email}</a>
        </li>
      </ul>
    </div>
  )
}
