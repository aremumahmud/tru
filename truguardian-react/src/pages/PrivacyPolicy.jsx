import SEO from '../components/common/SEO'
import { business } from '../data/business'
import { breadcrumbSchema } from '../utils/schema'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Privacy Policy' },
]

const EFFECTIVE_DATE = 'January 1, 2026'

export default function PrivacyPolicy() {
  return (
    <div className="legal">
      <SEO
        title="Privacy Policy"
        description={`Privacy Policy for ${business.name}. Learn how we collect, use, and protect your personal information.`}
        path="/privacy-policy"
        jsonLd={breadcrumbSchema(crumbs)}
      />

      <h1>Privacy Policy</h1>
      <p className="updated">Effective date: {EFFECTIVE_DATE}</p>

      <p>
        {business.name} ("TruGuardian," "we," "us," or "our") respects your privacy and is committed to
        protecting the personal information you share with us. This Privacy Policy explains how we collect,
        use, disclose, and safeguard your information when you visit our website, contact us, or use our
        Home Health and Personal Assistance Services.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect the following categories of information:</p>
      <ul>
        <li>
          <strong>Contact information</strong> you provide, such as your name, phone number, email address,
          and mailing address.
        </li>
        <li>
          <strong>Care information</strong> shared when requesting a consultation, including the type of
          care needed, preferred dates and times, and any details you choose to share about a loved one.
        </li>
        <li>
          <strong>Employment information</strong> submitted through career inquiries or applications.
        </li>
        <li>
          <strong>Technical information</strong> such as browser type, device information, and pages
          visited, collected automatically through standard web analytics.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <ul>
        <li>To respond to consultation requests and inquiries.</li>
        <li>To schedule and coordinate Home Health and Personal Assistance Services.</li>
        <li>To communicate updates, appointment reminders, and service information.</li>
        <li>To evaluate employment applications.</li>
        <li>To improve our website and services.</li>
        <li>To comply with applicable legal and regulatory requirements.</li>
      </ul>

      <h2>3. How We Share Your Information</h2>
      <p>
        We do not sell your personal information. We may share information with caregivers directly
        involved in your care, service providers who support our operations (such as scheduling or
        communications tools), and when required by law, court order, or to protect the safety of a client
        or caregiver.
      </p>

      <h2>4. Data Security</h2>
      <p>
        We use reasonable administrative, technical, and physical safeguards to protect personal information
        against unauthorized access, disclosure, alteration, or destruction. No method of transmission or
        storage is completely secure, and we cannot guarantee absolute security.
      </p>

      <h2>5. Cookies and Website Analytics</h2>
      <p>
        Our website may use cookies and similar technologies to understand how visitors use our site and to
        improve the browsing experience. You can adjust your browser settings to refuse cookies, though some
        site features may not function properly as a result.
      </p>

      <h2>6. Your Choices</h2>
      <p>
        You may contact us at any time to ask what personal information we hold about you, to request
        corrections, or to request that we delete information that is no longer needed for the purposes
        described in this policy, subject to any legal or record-keeping obligations.
      </p>

      <h2>7. Children's Privacy</h2>
      <p>
        Our website and services are intended for adults seeking or coordinating home care. We do not
        knowingly collect personal information directly from children under 13.
      </p>

      <h2>8. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page with an
        updated effective date.
      </p>

      <h2>9. Contact Us</h2>
      <p>
        If you have questions about this Privacy Policy or how your information is handled, please contact
        us:
      </p>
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
