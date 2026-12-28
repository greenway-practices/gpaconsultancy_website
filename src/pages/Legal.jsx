import { Link } from 'react-router-dom';
import InnerSEO from '../components/InnerSEO';

const effectiveDate = 'September 30, 2026';
const company = 'GPA Consultancy';
const email = 'info@gpaconsultancy.com';
const phone = '(856) 617-1923';

const privacySections = [
  {
    id: 'scope',
    title: '1. Scope of This Policy',
    paragraphs: [
      `This Privacy Policy explains how ${company} (“GPA,” “we,” “us,” or “our”) handles information collected through www.gpaconsultancy.com and related website forms, communications, and inquiry workflows. It applies to visitors, prospective clients, and other individuals who interact with the website.`,
      'This website is a business and service-information website. It is not a patient portal and is not intended for submitting medical records, insurance cards, diagnoses, treatment information, or other protected health information (PHI) through general website forms.'
    ]
  },
  {
    id: 'collect',
    title: '2. Information We Collect',
    paragraphs: [
      'When you voluntarily submit a contact or revenue-cycle assessment form, we may receive the information you choose to provide, such as your name, practice name, email address, phone number, specialty, number of providers, EHR/EMR information, services requested, and the message or other business context you include.',
      'We may also receive basic technical information that your browser or hosting infrastructure makes available when you visit the website, such as IP address, browser type, device information, referring page, and approximate access time. We do not use the website to intentionally collect sensitive patient information through public forms.'
    ]
  },
  {
    id: 'use',
    title: '3. How We Use Information',
    paragraphs: [
      'We use submitted information to respond to inquiries, evaluate requests for a revenue-cycle assessment, communicate about requested services, understand a practice’s operational needs, provide requested information, and coordinate follow-up with the appropriate GPA team member.',
      'We may also use information to maintain website security, troubleshoot technical issues, improve the website and service experience, and comply with applicable legal, regulatory, contractual, or professional obligations.'
    ]
  },
  {
    id: 'email',
    title: '4. Website Forms and Email Delivery',
    paragraphs: [
      'Website forms are transmitted to GPA’s website application and used to generate an email notification to our designated business inbox. We use an email delivery provider to transmit those messages. Information submitted through a form may therefore be processed by GPA and by service providers that support website hosting or email delivery.',
      'Please do not submit patient records, Social Security numbers, insurance member IDs, payment-card information, passwords, or other highly sensitive information through a general website form. If you need to discuss PHI or another sensitive matter, contact GPA first so an appropriate secure communication method can be identified.'
    ]
  },
  {
    id: 'sharing',
    title: '5. Sharing and Service Providers',
    paragraphs: [
      'We may share information with vendors and service providers that help us operate the website, process form submissions, deliver email, maintain infrastructure, provide security, or support business operations. These providers are expected to process information only as needed to perform their services or as otherwise permitted by applicable law.',
      'We may also disclose information when reasonably necessary to comply with law, legal process, governmental requests, enforce our agreements, protect the rights or safety of GPA or others, investigate suspected misuse, or protect the security and integrity of our systems.'
    ]
  },
  {
    id: 'cookies',
    title: '6. Cookies and Similar Technologies',
    paragraphs: [
      'The website may use essential browser or application technologies needed to operate pages, forms, navigation, and security features. If GPA adds analytics, advertising pixels, or other non-essential tracking technologies, the applicable disclosures and choices will be updated before or when those technologies are deployed where required by law.',
      'Your browser may provide controls for blocking or deleting cookies. Blocking certain technologies may affect website functionality.'
    ]
  },
  {
    id: 'security',
    title: '7. Information Security',
    paragraphs: [
      'GPA uses reasonable administrative, technical, and organizational measures designed to protect information against unauthorized access, alteration, disclosure, or destruction. No website, email transmission, or internet-based system can be guaranteed to be completely secure.',
      'For security reasons, we do not publish detailed internal security controls that could make our systems easier to attack.'
    ]
  },
  {
    id: 'retention',
    title: '8. Retention',
    paragraphs: [
      'We retain information for as long as reasonably necessary for the purpose for which it was collected, to maintain business and communication records, resolve disputes, enforce agreements, satisfy legal or regulatory requirements, and protect our legitimate business interests. Retention periods can vary based on the type and sensitivity of information and the applicable obligation.'
    ]
  },
  {
    id: 'rights',
    title: '9. Privacy Choices and Requests',
    paragraphs: [
      `Depending on where you live and the laws that apply to you, you may have rights concerning your personal information, such as requesting access, correction, deletion, or information about processing. To submit a privacy request, email ${email}.`,
      'We may need to verify your identity before completing certain requests. Some information may be retained when permitted or required by law, for security, fraud prevention, legal compliance, or legitimate business recordkeeping.'
    ]
  },
  {
    id: 'children',
    title: '10. Children’s Privacy',
    paragraphs: [
      'The website is intended for healthcare businesses, professionals, and adult visitors. It is not directed to children, and GPA does not knowingly solicit personal information from children through the website.'
    ]
  },
  {
    id: 'thirdparty',
    title: '11. Third-Party Websites and Services',
    paragraphs: [
      'The website may contain links to third-party websites, maps, social platforms, or other services. Those third parties operate under their own privacy practices and terms. GPA is not responsible for the privacy or security practices of external websites that it does not control.'
    ]
  },
  {
    id: 'changes',
    title: '12. Changes to This Policy',
    paragraphs: [
      'We may update this Privacy Policy when our website, services, data practices, or legal obligations change. The updated version will be posted on this page with a revised effective date. Your continued use of the website after an update means you are viewing the then-current policy.'
    ]
  },
  {
    id: 'contact',
    title: '13. Contact GPA Consultancy',
    paragraphs: [
      `Privacy questions or requests can be sent to ${email} or by phone at ${phone}.`,
      'GPA Consultancy maintains business locations in Houston, Texas and Karachi, Pakistan. The applicable legal rights and obligations may depend on the person, service, location, and circumstances involved.'
    ]
  }
];

const termsSections = [
  {
    id: 'agreement',
    title: '1. Agreement to These Terms',
    paragraphs: [
      `These Terms & Conditions (“Terms”) govern your access to and use of the ${company} website, including its pages, forms, resources, and other publicly available website features. By accessing or using the website, you agree to these Terms. If you do not agree, please do not use the website.`,
      'These Terms govern website use and do not by themselves create a client engagement, professional-services agreement, business associate agreement, or other contractual relationship for services. Any client relationship is governed by the separate agreements applicable to that engagement.'
    ]
  },
  {
    id: 'website',
    title: '2. Website Information and Availability',
    paragraphs: [
      'GPA provides website content for general business and informational purposes. We aim to keep information useful and current, but we do not guarantee that every page, statement, resource, estimate, or description is complete, current, or error-free at all times.',
      'We may modify, suspend, replace, or discontinue portions of the website without notice. We are not responsible for interruptions caused by maintenance, hosting providers, network conditions, security incidents, or events outside our reasonable control.'
    ]
  },
  {
    id: 'services',
    title: '3. Services and Client Engagements',
    paragraphs: [
      'Descriptions of medical billing, revenue-cycle management, credentialing, reporting, administrative support, and other services on the website are general descriptions, not promises that a particular service, result, payer outcome, turnaround time, or financial improvement will occur.',
      'The scope, pricing, responsibilities, deliverables, security requirements, and other terms for a client engagement are established in the applicable written agreement between GPA and the client.'
    ]
  },
  {
    id: 'acceptable',
    title: '4. Acceptable Use',
    paragraphs: [
      'You may use the website only for lawful purposes and in a manner that does not interfere with the operation, security, availability, or integrity of the website or its users.',
      'You must not attempt to gain unauthorized access to systems, probe or circumvent security controls, introduce malicious code, scrape or harvest information in a manner that creates unreasonable load or violates applicable law, impersonate another person or organization, or use the website to submit unlawful or harmful material.'
    ]
  },
  {
    id: 'intellectual',
    title: '5. Intellectual Property',
    paragraphs: [
      'Unless otherwise indicated, the website design, branding, logos, text, graphics, original materials, and other content are owned by or licensed to GPA and are protected by applicable intellectual-property laws.',
      'You may view and use the website for legitimate personal or business evaluation purposes. You may not reproduce, distribute, modify, publicly display, create derivative works from, or commercially exploit GPA content without prior written permission, except where applicable law permits otherwise.'
    ]
  },
  {
    id: 'submissions',
    title: '6. Form Submissions and Communications',
    paragraphs: [
      'When you submit a website form, you represent that the information you provide is accurate to the best of your knowledge and that you have the right to provide it. You authorize GPA to use the submission to respond to your request and for the related business purposes described in our Privacy Policy.',
      'Do not use public website forms to send patient records, protected health information, passwords, payment-card data, or other information that should be transmitted through a secure, authorized channel.'
    ]
  },
  {
    id: 'thirdparty',
    title: '7. Third-Party Links and Services',
    paragraphs: [
      'The website may link to third-party services, including maps, social networks, email or other external resources. These links are provided for convenience and do not mean GPA endorses or controls the third party. Your use of an external service is subject to that provider’s own terms and policies.'
    ]
  },
  {
    id: 'disclaimers',
    title: '8. Disclaimers',
    paragraphs: [
      'To the maximum extent permitted by applicable law, the website and its content are provided on an “as available” and “as is” basis without warranties of any kind, whether express, implied, or statutory, except where a warranty cannot legally be excluded.',
      'Website content is not medical advice, legal advice, tax advice, or a guarantee of reimbursement, credentialing approval, claim payment, collection performance, or other specific outcome. Healthcare organizations should obtain advice from their own qualified legal, compliance, clinical, tax, or other professional advisors when appropriate.'
    ]
  },
  {
    id: 'liability',
    title: '9. Limitation of Liability',
    paragraphs: [
      'To the maximum extent permitted by applicable law, GPA and its owners, officers, employees, contractors, and service providers will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages arising from or related to your use of, or inability to use, the website.',
      'Nothing in these Terms excludes or limits liability that cannot lawfully be excluded or limited under applicable law. Any liability arising from a separate client services agreement is governed by that agreement to the extent it conflicts with these website Terms.'
    ]
  },
  {
    id: 'indemnity',
    title: '10. Indemnification',
    paragraphs: [
      'To the extent permitted by law, you agree to defend, indemnify, and hold harmless GPA and its personnel from claims, losses, liabilities, damages, and reasonable expenses arising from your unlawful use of the website, violation of these Terms, or infringement of another party’s rights through materials you submit or activities you conduct through the website.'
    ]
  },
  {
    id: 'law',
    title: '11. Governing Law and Venue',
    paragraphs: [
      'Unless a separate written agreement provides otherwise, these website Terms are governed by the laws applicable in the State of Texas, without regard to conflict-of-law principles, to the extent permitted by applicable law. Any mandatory consumer or privacy protections that apply to you in your jurisdiction are not waived by this provision.',
      'Disputes should first be raised with GPA so the parties have an opportunity to resolve them informally.'
    ]
  },
  {
    id: 'sms',
    title: '12. SMS / Text Messaging Terms',
    paragraphs: [
      'If GPA offers an SMS or text-messaging program, enrollment will be based on a separate, affirmative opt-in. Messages may include appointment or inquiry follow-up, service communications, or other categories disclosed at the point of enrollment.',
      'Message frequency may vary. Message and data rates may apply. You can generally opt out by replying STOP and request help by replying HELP, subject to the instructions presented when you enroll. Opting out of SMS does not prevent you from contacting GPA by phone or email. GPA does not sell SMS opt-in information to third parties for their own marketing purposes.',
      'If no SMS program is offered or you have not affirmatively opted in, you will not be enrolled in recurring marketing text messages merely by submitting a general website form.'
    ]
  },
  {
    id: 'changes',
    title: '13. Changes to These Terms',
    paragraphs: [
      'GPA may update these Terms from time to time. The updated version will be posted on this page with a revised effective date. Your continued use of the website after the updated Terms are posted constitutes acceptance of the revised Terms to the extent permitted by law.'
    ]
  },
  {
    id: 'contact',
    title: '14. Contact',
    paragraphs: [
      `Questions about these Terms may be sent to ${email} or ${phone}.`,
      'GPA Consultancy maintains business locations in Houston, Texas and Karachi, Pakistan.'
    ]
  }
];


export default function Legal({ terms = false }) {
  const sections = terms ? termsSections : privacySections;
  const title = terms ? 'Terms & Conditions' : 'Privacy Policy';
  const description = terms
    ? 'Read the GPA Consultancy website Terms & Conditions, acceptable-use rules, service disclaimers, SMS terms, and contact information.'
    : 'Read the GPA Consultancy Privacy Policy covering website inquiries, information collected, form submissions, service providers, security, retention, and privacy requests.';
  const path = terms ? '/terms' : '/privacy';

  return (
    <>
      <InnerSEO
        title={`${title} | GPA Consultancy`}
        description={description}
        pathname={path}
        pageName={title}
        type="WebPage"
      />

      <main className="legal-page">
        <section className="legal-hero">
          <div className="container legal-hero-inner">
            <div>
              <span className="eyebrow">GPA CONSULTANCY · LEGAL</span>
              <h1>{title}</h1>
              <p>{terms ? 'Clear terms for using the GPA Consultancy website, submitting inquiries, and understanding the limits of website information.' : 'A clear explanation of how GPA Consultancy handles information submitted through its website and business inquiry channels.'}</p>
              <div className="legal-meta"><span>Effective {effectiveDate}</span><span>Last updated {effectiveDate}</span></div>
            </div>
            <aside className="legal-hero-card" aria-label="Legal document summary">
              <span className="legal-card-kicker">{terms ? 'TERMS AT A GLANCE' : 'PRIVACY AT A GLANCE'}</span>
              <strong>{terms ? 'Use the website responsibly and review service-specific agreements separately.' : 'Use general website forms for business inquiries — not for patient or other highly sensitive information.'}</strong>
              <a href={`mailto:${email}`}>{email}</a>
            </aside>
          </div>
        </section>

        <section className="legal-body section">
          <div className="container legal-layout">
            <aside className="legal-nav" aria-label={`${title} sections`}>
              <div className="legal-nav-title">On this page</div>
              <div className="legal-nav-list">
                {sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title.replace(/^\d+\. /, '')}</a>)}
              </div>
            </aside>

            <article className="legal-document">
              <div className="legal-intro">
                <strong>Important:</strong> This page is written for the public GPA Consultancy website. It does not replace a negotiated client agreement, business associate agreement, security addendum, or jurisdiction-specific legal advice.
              </div>
              {sections.map((section) => (
                <section id={section.id} className="legal-section" key={section.id}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </section>
              ))}
              <div className="legal-contact-card">
                <span className="eyebrow">QUESTIONS?</span>
                <h2>{terms ? 'Need clarification about these Terms?' : 'Need to make a privacy request?'}</h2>
                <p>Contact GPA Consultancy directly and include enough context for the team to understand your request.</p>
                <div className="legal-actions">
                  <a className="btn btn-primary" href={`mailto:${email}`}>Email {email}</a>
                  <Link className="btn btn-outline" to="/contact">Contact GPA Consultancy</Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
