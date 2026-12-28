import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { contact, specialties } from '../data/siteData';
import { submitGPAForm } from '../utils/formSubmit';
import InnerSEO from '../components/InnerSEO';

const mapUS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.us)}`;
const mapPK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.pk)}`;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSending(true);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      await submitGPAForm('Contact — Free Revenue Cycle Assessment', data);
      form.reset();
      setSent(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <InnerSEO
        title="Contact GPA Consultancy | Free RCM Assessment"
        description="Contact GPA Consultancy about medical billing, revenue cycle management, credentialing and healthcare operations support."
        pathname="/contact"
        pageName="Contact GPA Consultancy"
        type="ContactPage"
      />
      <section className="contact-hero">
        <div className="container contact-hero-grid">
          <div className="contact-hero-copy">
            <span className="eyebrow">CONTACT GPA CONSULTANCY</span>
            <h1>Let’s find the gaps in your revenue cycle.</h1>
            <p>Tell us about your practice, specialty, billing setup and the areas where you want more visibility or support.</p>
            <div className="contact-hero-points"><span>✓ Specialty-aware support</span><span>✓ Clear operational follow-up</span><span>✓ Free revenue-cycle assessment</span></div>
          </div>
          <div className="contact-hero-card"><span className="eyebrow">START WITH CONTEXT</span><h2>Bring us the questions you want answered.</h2><p>We’ll use your practice details to understand the right operational starting point.</p><div><b>Billing</b><b>A/R</b><b>Credentialing</b><b>Reporting</b></div></div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="eyebrow">START THE CONVERSATION</span>
            <h2>Request your free revenue cycle assessment.</h2>
            <p>Share a few details and a GPA specialist can follow up with the right context.</p>
            <div className="contact-links">
              <a href={`tel:${contact.tel}`} aria-label={`Call GPA Consultancy at ${contact.phone}`}><Phone aria-hidden="true" /> <span>{contact.phone}</span></a>
              <a href={`mailto:${contact.email}`} aria-label={`Email GPA Consultancy at ${contact.email}`}><Mail aria-hidden="true" /> <span>{contact.email}</span></a>
              <a href={mapUS} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> <span>{contact.us}</span></a>
              <a href={mapPK} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> <span>{contact.pk}</span></a>
            </div>
          </div>

          <form className="lead-form" onSubmit={handleSubmit} aria-label="Free revenue cycle assessment form">
            <div className="form-grid">
              <Field label="Full Name" name="fullName" autoComplete="name" required />
              <Field label="Practice Name" name="practiceName" autoComplete="organization" required />
              <Field label="Email" name="email" type="email" autoComplete="email" required />
              <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
              <label htmlFor="specialty">Specialty<select id="specialty" name="specialty" defaultValue="" required><option value="" disabled>Select specialty</option>{specialties.map(([name]) => <option key={name}>{name}</option>)}</select></label>
              <label htmlFor="providerCount">Number of Providers<select id="providerCount" name="providerCount" defaultValue="" required><option value="" disabled>Select range</option><option>1–5</option><option>6–15</option><option>16–30</option><option>31+</option></select></label>
              <Field label="EHR / EMR" name="ehr" />
              <Field label="Services Needed" name="servicesNeeded" />
            </div>
            <label htmlFor="message">Message<textarea id="message" name="message" rows="6" placeholder="Tell us what you want to improve or understand." required /></label>
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? 'Sending…' : <>Request My Free Revenue Cycle Assessment <Send size={17} /></>}
            </button>
            {sent && <div className="form-thank-you" role="status"><strong>Thank You — Your Request Has Been Sent.</strong><span>Our GPA Consultancy team will review your information and follow up shortly.</span></div>}
            {error && <div className="form-error" role="alert">{error}</div>}
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = 'text', autoComplete, required = false }) {
  return (
    <label htmlFor={name}>
      {label}
      <input id={name} name={name} type={type} placeholder={label} autoComplete={autoComplete} required={required} />
    </label>
  );
}
