import { useState } from 'react';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Send, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { contact, services, socials, specialties } from '../data/siteData';
import { openAssessment } from './AssessmentModal';
import { submitGPAForm } from '../utils/formSubmit';

const mapUS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.us)}`;
const mapPK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.pk)}`;
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`;

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSending(true); setError('');
    try {
      await submitGPAForm('Footer — Stay Connected', { Email: email });
      setSubmitted(true); setEmail('');
      window.setTimeout(() => setSubmitted(false), 5000);
    } catch (submitError) { setError(submitError.message); }
    finally { setSending(false); }
  };

  return (
    <footer className="vip-footer">
      <section className="footer-cta vip-footer-cta">
        <div className="footer-wave footer-wave-one" aria-hidden="true" />
        <div className="footer-wave footer-wave-two" aria-hidden="true" />
        <div className="container vip-footer-cta-inner">
          <div className="vip-footer-cta-copy">
            <span className="eyebrow footer-eyebrow">READY TO MOVE FORWARD?</span>
            <h2>Make your revenue cycle <em>clearer, cleaner and more accountable.</em></h2>
            <p>Tell us where the gaps are. We’ll help you map the next step.</p>
          </div>
          <button className="btn btn-light vip-footer-cta-btn" type="button" onClick={openAssessment}>
            Request My Free Assessment <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      <div className="footer-main vip-footer-main">
        <div className="container vip-footer-grid">
          <div className="footer-brand vip-footer-brand">
            <Logo />
            <p>Healthcare operations and revenue-cycle support built around visibility, accountability and sustainable practice growth.</p>
            <div className="footer-contact-links">
              <a href={gmail} target="_blank" rel="noreferrer"><Mail size={16} />{contact.email}</a>
              <a href={`tel:${contact.tel}`}><Phone size={16} />{contact.phone}</a>
            </div>
            <div className="footer-socials" aria-label="GPA Consultancy social media">
              {socials.map(([name, url]) => {
                const Icon = name === 'Facebook' ? Facebook : name === 'Instagram' ? Instagram : name === 'LinkedIn' ? Linkedin : Twitter;
                return <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={`GPA Consultancy ${name}`} title={name}><Icon size={17} strokeWidth={2}/></a>;
              })}
            </div>
          </div>

          <div className="vip-footer-column">
            <h4>Solutions</h4>
            {services.slice(0, 8).map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>
            ))}
          </div>

          <div className="vip-footer-column">
            <h4>Explore</h4>
            <Link to="/about-gpa">About GPA</Link>
            <Link to="/specialties">Specialties</Link>
            <Link to="/why-gpa">Why GPA</Link>
            <Link to="/blog">Blog & Insights</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms / SMS Terms</Link>
          </div>

          <div className="vip-footer-column vip-footer-offices">
            <h4>Our Offices</h4>
            <a className="address-link" href={mapUS} target="_blank" rel="noreferrer">
              <MapPin size={16} />
              <span><strong>USA Office</strong>{contact.us}</span>
            </a>
            <a className="address-link" href={mapPK} target="_blank" rel="noreferrer">
              <MapPin size={16} />
              <span><strong>Pakistan Office</strong>{contact.pk}</span>
            </a>
          </div>

          <div className="vip-footer-column vip-footer-connect">
            <h4>Stay Connected</h4>
            <p>Get practical healthcare revenue-cycle insights and GPA updates.</p>
            <form onSubmit={submit} className="footer-subscribe">
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input id="footer-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" />
              <button type="submit" aria-label="Subscribe" disabled={sending}>{sending ? <span>…</span> : <Send size={16} />}</button>
            </form>
            <span className={`footer-subscribe-status${submitted ? ' is-visible' : ''}`} aria-live="polite">{submitted ? 'Thank you — your request has been sent to GPA Consultancy.' : 'No spam. Just useful updates.'}</span>{error && <span className="form-error footer-form-error" role="alert">{error}</span>}
            <div className="footer-specialty-pills">
              {specialties.slice(0, 4).map(([name]) => <span key={name}>{name}</span>)}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom vip-footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} GPA Consultancy. All rights reserved.</span>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <button type="button" className="footer-assessment-link" onClick={openAssessment}>Free Assessment</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
