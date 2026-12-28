import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { faqs, homeSpecialties, process, services } from '../data/siteData';
import { openAssessment } from '../components/AssessmentModal';
import { submitGPAForm } from '../utils/formSubmit';
import googleLogo from '../assets/branding/trust/google.webp';
import trustpilotLogo from '../assets/branding/trust/trustpilot.webp';
import hipaaLogo from '../assets/branding/trust/hipaa.webp';
import epicPlatformLogo from '../assets/branding/platform-logos/epic.webp';
import athenaPlatformLogo from '../assets/branding/platform-logos/athenahealth.webp';
import ecwPlatformLogo from '../assets/branding/platform-logos/eclinicalworks.webp';
import advancedMDPlatformLogo from '../assets/branding/platform-logos/advancedmd.webp';
import zandaPlatformLogo from '../assets/branding/platform-logos/zanda.webp';
import therapyNotesPlatformLogo from '../assets/branding/platform-logos/therapynotes.webp';
import officeAllyPlatformLogo from '../assets/branding/platform-logos/officeally.webp';
import cernerPlatformLogo from '../assets/branding/platform-logos/cerner.webp';
import kareoPlatformLogo from '../assets/branding/platform-logos/kareo.webp';
import collaborateMDPlatformLogo from '../assets/branding/platform-logos/collaboratemd.webp';
import dashboard from '../assets/images/dashboard-visual.svg';
import RevenueSavingsCalculator from '../components/RevenueSavingsCalculator';


const gpaCounters = [
  { value: 98, suffix: '%', label: 'Claim Acceptance Rate' },
  { value: 30, suffix: '%', label: 'Reduction in Claims' },
  { value: 95, suffix: '%', label: 'First-Pass Payment Rate' },
  { value: 5, suffix: ' Days', label: 'Average Claim Follow-Up Time' },
  { value: 40, suffix: '%', label: 'Faster A/R Resolution' },
  { value: 90, suffix: '%', label: 'Claims Recovery Rate' },
  { value: 25, suffix: '%', label: 'Revenue Increase Rate' },
  { value: 100, suffix: '%', label: 'HIPAA Secure Billing' },
  { value: 85, suffix: '%', label: 'Recovery Rate on Aged A/R (90+ Days)' },
  { value: 99, suffix: '%', label: 'Billing Accuracy Rate' },
];

// The live GPA Capabilities carousel uses its own editorial content rather than
// the generic service catalogue. Keep each heading and expanded description paired.
const capabilityCards = [
  {
    slug: 'capability-growth-engine', label: 'MEDICAL BILLING',
    title: 'Turn Your Healthcare Revenue Into A Growth Engine',
    desc: 'Unlock overlooked revenue and strengthen the financial performance of your practice. GPA Consultancy combines healthcare expertise, smarter processes, and revenue-cycle strategies to help you improve collections and create sustainable growth.',
  },
  {
    slug: 'capability-revenue-operations', label: 'REVENUE OPERATIONS',
    title: 'More Than Medical Billing. A Smarter Way To Run Your Practice.',
    desc: 'Your revenue cycle involves more than submitting claims. From front-end processes to reimbursement, GPA Consultancy helps connect every critical part of your operation for greater efficiency, visibility, and financial performance.',
  },
  {
    slug: 'capability-network-readiness', label: 'NETWORK READINESS',
    title: 'Find The Revenue Your Practice Is Already Earning',
    desc: 'Revenue can be lost through missed charges, delayed claims, underpayments, denials, and aging accounts. We help identify these gaps, address the underlying issues, and turn overlooked opportunities into recovered revenue.',
  },
  {
    slug: 'capability-front-end-accuracy', label: 'FRONT-END ACCURACY',
    title: 'Spend More Time Caring. Less Time Chasing Payments.',
    desc: 'Healthcare providers should be focused on delivering exceptional patient care—not spending valuable time managing billing issues and payer follow-ups. GPA Consultancy helps handle the complexities behind your revenue cycle so your team can focus on what matters most.',
  },
  {
    slug: 'capability-accountable-partner', label: 'MEDICAL BILLING',
    title: 'One Revenue Cycle. One Accountable Partner.',
    desc: 'Bring the essential pieces of your revenue cycle together with a coordinated approach to billing, coding, credentialing, claims management, A/R, denials, and reporting. Our goal is to create a smoother operation with fewer gaps and greater accountability.',
  },
  {
    slug: 'capability-denial-follow-up', label: 'REVENUE OPERATIONS',
    title: 'Every Denial Has A Reason. Every Dollar Deserves A Follow-Up.',
    desc: "Unresolved denials and aging accounts can have a significant impact on your practice's financial health. GPA Consultancy takes a focused approach to identifying payment obstacles, strengthening follow-up, and helping recover revenue that may otherwise remain outstanding.",
  },
  {
    slug: 'capability-revenue-visibility', label: 'NETWORK READINESS',
    title: 'Know Where Your Revenue Stands. Know What Comes Next.',
    desc: 'Reliable data can transform the way you manage your practice. Our reporting and revenue-cycle insights help you understand performance, identify trends, uncover opportunities, and make informed decisions with greater confidence.',
  },
  {
    slug: 'capability-practice-strategy', label: 'FRONT-END ACCURACY',
    title: 'Your Practice Has Goals. Your Revenue Strategy Should Too.',
    desc: 'Whether you’re looking to improve collections, streamline operations, reduce administrative challenges, or support long-term growth, GPA Consultancy provides the expertise and strategic support needed to build a stronger, more efficient revenue cycle.',
  },
];

const stockImages = [
  'https://images.pexels.com/photos/7108327/pexels-photo-7108327.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/4989171/pexels-photo-4989171.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/8312841/pexels-photo-8312841.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/5407220/pexels-photo-5407220.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/8460098/pexels-photo-8460098.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/8376239/pexels-photo-8376239.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/7195442/pexels-photo-7195442.jpeg?auto=compress&cs=tinysrgb&w=1400',
  'https://images.pexels.com/photos/8460122/pexels-photo-8460122.jpeg?auto=compress&cs=tinysrgb&w=1400',
];

function AnimatedCounter({ value, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setActive(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!active) return;
    let frame;
    const start = performance.now();
    const duration = 1300;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return <>{count}{suffix}</>;
}

const trustItems = ['Medical Billing', 'Revenue Cycle Management', 'Credentialing', 'Claims', 'A/R Follow-Up', 'Reporting & Analytics'];

const operatingPillars = [
  ['01', 'Front-End Accuracy', 'Registration, demographics, eligibility and authorization workflows designed to reduce avoidable downstream work.', '/services/patient-registration'],
  ['02', 'Billing Execution', 'Claims, payment posting and payer workflows managed with visibility from submission through resolution.', '/services/medical-billing'],
  ['03', 'Payer Follow-Through', 'A/R and denial work prioritized around aging, payer behavior, non-payment and underpayment.', '/services/ar-follow-up'],
  ['04', 'Actionable Reporting', 'Clear reporting that shows what is billed, paid, delayed and unresolved so teams can act.', '/services/reporting-analytics'],
];

const whyGpaReasons = [
  { title: 'Integrated Service Model', icon: CircleDollarSign, text: 'Bring front-end accuracy, billing execution, payer follow-up and reporting into one accountable operating model.' },
  { title: 'Specialty-Aware Workflows', icon: TrendingUp, text: 'Build workflows around your specialty, payer mix and systems instead of forcing a one-size-fits-all process.' },
  { title: 'Transparent Communication', icon: FileCheck2, text: 'Keep the work visible with clear communication, reporting and documentation across the revenue cycle.' },
  { title: 'Data-Led Improvement', icon: BarChart3, text: 'Use trend reporting and root-cause analysis to turn recurring billing issues into measurable process improvements.' },
];

const clientPerspectives = [
  { label: 'Visibility', title: 'See the revenue cycle as one connected workflow.', text: 'GPA brings front-end accuracy, billing execution, payer follow-up and reporting into one accountable operating model.' },
  { label: 'Accountability', title: 'Know what needs attention and why.', text: 'Workflows are designed around specialty, payer mix and systems, with clear ownership across the revenue process.' },
  { label: 'Improvement', title: 'Turn recurring issues into process improvements.', text: 'Root-cause analysis and trend reporting help practices identify patterns instead of repeatedly firefighting the same issues.' },
];

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  const [capabilityIndex, setCapabilityIndex] = useState(0);
  const [capabilityExpanded, setCapabilityExpanded] = useState(null);
  const [portfolioGroup, setPortfolioGroup] = useState(0);
  const [portfolioActiveSlot, setPortfolioActiveSlot] = useState(null);
  const [portfolioMobileSlot, setPortfolioMobileSlot] = useState(0);
  const [faq, setFaq] = useState(0);
  const [whyReason, setWhyReason] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [heroForm, setHeroForm] = useState({});
  const [heroSending, setHeroSending] = useState(false);
  const [heroSent, setHeroSent] = useState(false);
  const [heroError, setHeroError] = useState('');

  const capabilityServices = capabilityCards;
  const portfolioServices = services.slice(0, 8);

  useEffect(() => {
    // Keep the mobile carousel deliberately slow so each service can be read comfortably.
    const maxStart = Math.max(0, capabilityServices.length - 3);
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const advance = () => {
      setCapabilityIndex((current) => current >= maxStart ? 0 : current + 1);
      setCapabilityExpanded(null);
    };
    const timer = window.setInterval(advance, isMobile ? 15000 : 8500);
    return () => window.clearInterval(timer);
  }, [capabilityServices.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % clientPerspectives.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);



  return (
    <>
      <SEO
        title="GPA Consultancy | Medical Billing, RCM & Practice Growth"
        description="GPA Consultancy supports healthcare practices with medical billing, revenue cycle management, credentialing, claims, A/R, reporting and practice-growth operations."
      />

      <section className="hero hero-premium hero-gpa-v2">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-glow glow-one" aria-hidden="true" />
        <div className="hero-glow glow-two" aria-hidden="true" />
        <div className="hero-scanline" aria-hidden="true" />
        <div className="container hero-grid">
          <Reveal className="hero-copy hero-copy-v2">
            <h1><span className="hero-title-line">The revenue cycle</span><span className="hero-title-line">partner that <em>catches</em></span><span className="hero-title-line">what your process misses.</span></h1>
            <p className="hero-lead">GPA Consultancy helps healthcare practices strengthen medical billing, credentialing, revenue cycle operations and practice growth through coordinated, transparent support.</p>
            <div className="hero-actions hero-actions-v2">
              <button className="btn btn-primary btn-glow" type="button" onClick={openAssessment}>Request a Free Revenue Cycle Assessment <ArrowUpRight size={18} /></button>
              <Link className="btn btn-outline" to="/about-gpa">See How GPA Works <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-trust-logos" aria-label="Trust and security marks">
              <div className="hero-trust-logo-row">
                <span className="hero-logo-card"><img src={googleLogo} alt="Google" loading="lazy" decoding="async" /></span>
                <span className="hero-logo-card"><img src={trustpilotLogo} alt="Trustpilot" loading="lazy" decoding="async" /></span>
                <span className="hero-logo-card"><img src={hipaaLogo} alt="HIPAA" loading="lazy" decoding="async" /></span>
              </div>
            </div>
          </Reveal>

          <Reveal className="hero-assessment" delay={120}>
            <div className="assessment-glow" aria-hidden="true" />
            <div className="assessment-card">
              <div className="assessment-top">
                <div><span className="assessment-kicker">FREE REVENUE CYCLE ASSESSMENT</span><h2>Find where your revenue cycle can improve.</h2></div>
                
              </div>
              <p className="assessment-copy">Tell us a little about your practice and we’ll help identify the areas that deserve attention first.</p>
              <form className="assessment-form-grid" onSubmit={async (event) => {
                event.preventDefault(); setHeroError(''); setHeroSending(true);
                const form = event.currentTarget;
                const data = Object.fromEntries(new FormData(form).entries());
                try { await submitGPAForm('Home Hero — Free Revenue Cycle Assessment', data); form.reset(); setHeroSent(true); }
                catch (error) { setHeroError(error.message); }
                finally { setHeroSending(false); }
              }}>
                <label>Full Name<input required name="Full Name" placeholder="Your full name" /></label>
                <label>Practice Name<input required name="Practice Name" placeholder="Practice name" /></label>
                <label>Email<input required type="email" name="Email" placeholder="you@practice.com" /></label>
                <label>Phone<input required name="Phone" placeholder="(000) 000-0000" /></label>
                <label>Specialty<select required name="Specialty" defaultValue=""><option value="" disabled>Select specialty</option><option>Primary Care</option><option>Cardiology</option><option>Psychiatry</option><option>Pulmonologist</option><option>Gastroenterologist</option><option>Interventional Radiologist</option><option>Other</option></select></label>
                <label>Providers<select required name="Providers" defaultValue=""><option value="" disabled>Number of providers</option><option>1–5</option><option>6–15</option><option>16–30</option><option>31+</option></select></label>
                <button type="submit" className="assessment-submit" disabled={heroSending}>{heroSending ? 'Sending…' : <>Request My Free Assessment <ArrowUpRight size={18} /></>}</button>
                {heroSent && <div className="form-thank-you hero-form-thank-you" role="status"><strong>Thank You — Your Request Has Been Sent.</strong><span>Our GPA Consultancy team will review your details and follow up shortly.</span></div>}
                {heroError && <div className="form-error" role="alert">{heroError}</div>}
              </form>
              <div className="assessment-footer"><ShieldCheck size={15} /><span>Your information is handled with care and used only to respond to your request.</span></div>
            </div>
          </Reveal>
        </div>
      </section>
      <section id="gpa-capabilities" className="section capability-carousel-section" aria-labelledby="gpa-capabilities-title">
        <div className="container">
          <Reveal className="capability-heading">
            <div><span className="eyebrow">GPA CAPABILITIES</span><h2 id="gpa-capabilities-title">Everything Your Revenue Cycle Needs, Connected.</h2></div>
            <p>Explore the core capabilities GPA brings together across billing, credentialing, payer workflows and performance visibility.</p>
          </Reveal>
          <div className="gpa-capability-carousel" aria-label="GPA capabilities">
            <div className="gpa-capability-viewport">
              <div className="gpa-capability-track" style={{ transform: `translate3d(-${capabilityIndex * 310}px,0,0)`, "--capability-mobile-index": capabilityIndex }}>
                {capabilityServices.map((service, index) => {
                  const expanded = capabilityExpanded === index;
                  const img = stockImages[index % stockImages.length];
                  const label = service.label;
                  const detail = service.desc;
                  return (
                    <article className={`gpa-capability-card ${expanded ? 'expanded' : ''} ${index === capabilityIndex ? 'mobile-active' : ''}`} key={service.slug} itemScope itemType="https://schema.org/Service">
                      <div className="gpa-capability-copy">
                        <span className="gpa-capability-label">{label}</span><h3 itemProp="name">{service.title}</h3>
                        <p className="gpa-capability-short" itemProp="description">{service.desc}</p>
                        <p className="gpa-capability-long">{detail}</p>
                      </div>
                      <div className="gpa-capability-art">
                        <img decoding="async" src={img} alt={`${service.title} — healthcare professional working in a private medical practice office`} loading="lazy" />
                      </div>
                      <button type="button" className="gpa-capability-plus" aria-label={expanded ? `Collapse ${service.title}` : `Expand ${service.title}`} aria-expanded={expanded}
                        onClick={(event) => {
                          event.preventDefault(); event.stopPropagation();
                          setCapabilityExpanded(expanded ? null : index);
                        }}>{expanded ? '×' : '+'}</button>
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="gpa-capability-controls">
              <div className="gpa-capability-dots">{capabilityServices.slice(0, Math.max(1, capabilityServices.length - 2)).map((_, index) => <button key={index} type="button" className={index === capabilityIndex ? 'active' : ''} onClick={() => { setCapabilityIndex(Math.min(index, Math.max(0, capabilityServices.length - 3))); setCapabilityExpanded(null); }} aria-label={`Go to capability ${index + 1}`} />)}</div>
              <div className="gpa-capability-arrows">
                <button type="button" onClick={() => { setCapabilityIndex((current) => current <= 0 ? Math.max(0, capabilityServices.length - 3) : current - 1); setCapabilityExpanded(null); }} aria-label="Previous capabilities"><ChevronLeft size={17} /></button>
                <button type="button" onClick={() => { setCapabilityIndex((current) => current >= Math.max(0, capabilityServices.length - 3) ? 0 : current + 1); setCapabilityExpanded(null); }} aria-label="Next capabilities"><ChevronRight size={17} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section metrics-section gpa-numbers-section">
        <div className="container">
          <Reveal className="numbers-heading">
            <span className="eyebrow eyebrow-light">GPA AT A GLANCE</span>
            <h2>Built Around The Numbers That Make A Revenue Cycle Easier To Manage.</h2>
            <p>These figures reflect the service and workflow coverage documented for GPA — not unverified client outcomes or competitor claims.</p>
          </Reveal>
          <div className="gpa-counter-grid">
            {gpaCounters.map((item, i) => (
              <Reveal key={item.label} delay={i * 55}>
                <article className="gpa-counter-card">
                  <div className="gpa-counter-value"><AnimatedCounter value={item.value} suffix={item.suffix} /></div>
                  <h3>{item.label}</h3>
                  <span className="counter-line" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>




      <section className="section gpa-platforms-section gpa-platforms-showcase" aria-labelledby="gpa-platforms-title">
        <div className="container">
          <Reveal className="gpa-platforms-heading">
            <span className="eyebrow">HEALTHCARE TECHNOLOGY</span>
            <h2 id="gpa-platforms-title">Healthcare Software Platforms</h2>
            <p>We recognize the software environments used across today’s healthcare practices.</p>
          </Reveal>
          <div className="gpa-platforms-grid gpa-platforms-logo-grid" aria-label="Healthcare software platforms">
            {[
              { name: 'Epic', logo: epicPlatformLogo },
              { name: 'eClinicalWorks', logo: ecwPlatformLogo },
              { name: 'AdvancedMD', logo: advancedMDPlatformLogo },
              { name: 'athenahealth', logo: athenaPlatformLogo },
              { name: 'TherapyNotes', logo: therapyNotesPlatformLogo },
              { name: 'Zanda', logo: zandaPlatformLogo },
              { name: 'Office Ally', logo: officeAllyPlatformLogo },
              { name: 'Cerner', logo: cernerPlatformLogo },
              { name: 'Kareo', logo: kareoPlatformLogo },
              { name: 'CollaborateMD', logo: collaborateMDPlatformLogo },
            ].map((platform, index) => (
              <Reveal key={platform.name} delay={index * 35}>
                <article className="gpa-platform-logo-card" aria-label={platform.name}>
                  <div className={`gpa-platform-logo-stage gpa-platform-logo-${platform.name.toLowerCase().replace(/[^a-z]/g, '')}`}>
                    <img decoding="async" src={platform.logo} alt={`${platform.name} logo`} loading="lazy" />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="gpa-platforms-disclaimer">All product and company names are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation or endorsement.</p>
        </div>
      </section>

      <section className="section reference-services-section" id="gpa-service-portfolio" aria-labelledby="gpa-service-portfolio-title">
        <div className="container">
          <Reveal className="reference-services-heading">
            <span className="eyebrow">GPA SERVICE PORTFOLIO</span>
            <h2 id="gpa-service-portfolio-title">Which Medical Billing Services Does GPA Consultancy Provide?</h2>
            <p>Your practice needs more than a medical billing vendor. GPA Consultancy delivers connected support across billing, coding, denials, audits, credentialing and revenue-cycle operations.</p>
          </Reveal>
          <div className="gpa-portfolio-demo" aria-label="GPA medical billing services portfolio">
            <div className="gpa-portfolio-viewport">
              <div className="gpa-portfolio-track" style={{ '--portfolio-mobile-offset': `${portfolioMobileSlot * 25}%` }}>
                {portfolioServices.slice(portfolioGroup * 4, portfolioGroup * 4 + 4).map((service, slot) => {
                  const active = portfolioActiveSlot === slot;
                  const imageIndex = portfolioGroup * 4 + slot;
                  const img = stockImages[imageIndex % stockImages.length];
                  return (
                    <article
                      key={service.slug}
                      className={`gpa-portfolio-card ${active ? 'expanded' : ''} ${portfolioMobileSlot === slot ? 'mobile-active' : ''}`}
                      aria-current={active ? 'true' : undefined}
                      itemScope
                      itemType="https://schema.org/Service"
                      onClick={() => setPortfolioActiveSlot((current) => current === slot ? null : slot)}
                      onMouseEnter={() => setPortfolioActiveSlot(slot)}
                      onMouseLeave={() => setPortfolioActiveSlot(null)}
                      onFocus={() => setPortfolioActiveSlot(slot)}
                    >
                      <div className="gpa-portfolio-narrow">
                        <img decoding="async" src={img} alt={`${service.title} — healthcare professional in a private medical practice office`} loading="lazy" itemProp="image" />
                        <div className="gpa-portfolio-narrow-overlay" aria-hidden="true" />
                        <div className="gpa-portfolio-narrow-text">
                          <span>GPA SOLUTION</span>
                          <h3 itemProp="name">{service.title}</h3>
                          <p>{service.desc}</p>
                        </div>
                        <Link to={`/services/${service.slug}`} className="gpa-portfolio-arrow" aria-label={`Open ${service.title} service page`} onClick={(event) => event.stopPropagation()}>
                          <ArrowRight size={17} />
                        </Link>
                      </div>
                      <div className="gpa-portfolio-expanded" aria-hidden={!active}>
                        <img decoding="async" src={img} alt="" loading="lazy" aria-hidden="true" />
                        <div className="gpa-portfolio-expanded-overlay" aria-hidden="true" />
                        <div className="gpa-portfolio-expanded-text">
                          <span>GPA SOLUTION</span>
                          <h3>{service.title}</h3>
                          <p itemProp="description">{service.desc}</p>
                        </div>
                        <Link to={`/services/${service.slug}`} className="gpa-portfolio-arrow gpa-portfolio-arrow-expanded" aria-label={`Open ${service.title} service page`} onClick={(event) => event.stopPropagation()}>
                          <ArrowRight size={17} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="gpa-portfolio-controls" aria-label="GPA service portfolio groups">
              <button type="button" className="gpa-portfolio-nav" onClick={() => {
                if (window.matchMedia('(max-width: 767px)').matches) {
                  setPortfolioMobileSlot((slot) => {
                    if (slot > 0) return slot - 1;
                    setPortfolioGroup((group) => (group - 1 + 2) % 2);
                    return 3;
                  });
                  setPortfolioActiveSlot(null);
                } else {
                  setPortfolioGroup((group) => (group - 1 + 2) % 2);
                  setPortfolioActiveSlot(null);
                }
              }} aria-label="Previous service"><ChevronLeft size={21} /></button>
              <div className="gpa-portfolio-dots" role="tablist" aria-label="Service portfolio groups">
                {[0,1].map((group) => <button key={group} type="button" role="tab" aria-selected={portfolioGroup === group} className={portfolioGroup === group ? 'active' : ''} onClick={() => { setPortfolioGroup(group); setPortfolioMobileSlot(0); setPortfolioActiveSlot(null); }} aria-label={`Service portfolio group ${group + 1}`} />)}
              </div>
              <button type="button" className="gpa-portfolio-nav gpa-portfolio-nav-next" onClick={() => {
                if (window.matchMedia('(max-width: 767px)').matches) {
                  setPortfolioMobileSlot((slot) => {
                    if (slot < 3) return slot + 1;
                    setPortfolioGroup((group) => (group + 1) % 2);
                    return 0;
                  });
                  setPortfolioActiveSlot(null);
                } else {
                  setPortfolioGroup((group) => (group + 1) % 2);
                  setPortfolioActiveSlot(null);
                }
              }} aria-label="Next service"><ChevronRight size={21} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-specialties-section" aria-labelledby="home-specialties-title">
        <div className="container">
          <Reveal className="home-specialties-heading">
            <span className="eyebrow">SPECIALTY-AWARE REVENUE CYCLE SUPPORT</span>
            <h2 id="home-specialties-title">Medical Billing Expertise Across<br className="home-specialties-break" /> The Specialties You Serve.</h2>
            <p>GPA Consultancy supports specialty-aware workflows across primary care, behavioral health, cardiology, pulmonology, gastroenterology, interventional radiology, orthopedics, dental and other healthcare practices.</p>
          </Reveal>
          <div className="home-specialties-grid" aria-label="Specialties supported by GPA Consultancy">
            {homeSpecialties.map(([name, iconSrc, slug], index) => (
              <Reveal key={name} delay={index * 35}>
                <Link className="home-specialty-card" to={`/specialties/${slug}`} aria-label={`Explore ${name} support`}>
                  <span className="home-specialty-icon"><img src={iconSrc} alt="" aria-hidden="true" /></span>
                  <span>{name}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="home-specialties-cta">
            <Link className="btn btn-primary" to="/specialties">View All Specialties <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section revenue-cta-reference-section">
        <div className="revenue-cta-waves" aria-hidden="true">
          <span className="revenue-wave revenue-wave-a" />
          <span className="revenue-wave revenue-wave-b" />
          <span className="revenue-wave revenue-wave-c" />
          <span className="revenue-wave revenue-wave-d" />
        </div>
        <div className="revenue-cta-glow revenue-cta-glow-left" aria-hidden="true" />
        <div className="revenue-cta-glow revenue-cta-glow-right" aria-hidden="true" />
        <div className="container revenue-cta-content">
          <Reveal>
            <span className="eyebrow eyebrow-light revenue-cta-eyebrow">REVENUE CYCLE ASSESSMENT</span>
            <h2>Find the gaps in your revenue cycle before they become bigger operational problems.</h2>
            <p>See where front-end accuracy, billing workflows, payer follow-up, denials and reporting can be strengthened with a coordinated GPA operating model.</p>
            <button className="btn btn-light revenue-cta-button" type="button" onClick={openAssessment}>Request My Free Revenue Cycle Assessment <ArrowUpRight size={18} /></button>
          </Reveal>
        </div>
      </section>

      <section className="section why-gpa-reference-section">
        <div className="container why-gpa-reference-grid">
          <Reveal className="why-gpa-copy">
            <span className="eyebrow">WHY CHOOSE GPA CONSULTANCY</span>
            <h2>Your revenue cycle partner, not just another vendor.</h2>
            <div className="why-reason-list">
              {whyGpaReasons.map((reason, index) => {
                const Icon = reason.icon;
                const active = whyReason === index;
                return (
                  <button key={reason.title} type="button" className={`why-reason ${active ? 'active' : ''}`} onMouseEnter={() => setWhyReason(index)} onMouseLeave={() => setWhyReason(null)} onFocus={() => setWhyReason(index)} onBlur={() => setWhyReason(null)} onClick={() => setWhyReason(index)} aria-expanded={active}>
                    <span className="why-reason-icon"><Icon size={19} /></span>
                    <span className="why-reason-body"><strong>{reason.title}</strong><span>{reason.text}</span></span>
                    <ArrowUpRight size={17} className="why-reason-arrow" />
                  </button>
                );
              })}
            </div>
          </Reveal>
          <Reveal className="why-gpa-visual" delay={120}>
            <div className="why-gpa-visual-glow" aria-hidden="true" />
            <div className="why-gpa-visual-ring ring-one" aria-hidden="true" />
            <div className="why-gpa-visual-ring ring-two" aria-hidden="true" />
            <div className="why-gpa-image-wrap"><img decoding="async" src={stockImages[0]} alt="Healthcare professional consulting in a private medical practice office" loading="lazy" /></div>
          </Reveal>
        </div>
      </section>

      <section className="trust-strip trust-strip-premium gpa-service-nav-strip" aria-label="Healthcare operations services">
        <div className="container gpa-service-nav-inner">
          <div className="gpa-service-nav-intro">
            <span className="gpa-service-nav-kicker">GPA SOLUTIONS</span>
            <strong>Healthcare operations support across the revenue cycle</strong>
          </div>
          <nav className="gpa-service-nav-pills" aria-label="Revenue cycle services">
            {[
              ['Medical Billing', '/services/medical-billing'],
              ['Revenue Cycle Management', '/services/revenue-cycle-management'],
              ['Credentialing', '/services/provider-credentialing'],
              ['Claims', '/services/claims-submission'],
              ['A/R Follow-Up', '/services/accounts-receivable-follow-up'],
              ['Reporting & Analytics', '/services/rcm-reporting'],
            ].map(([label, href]) => (
              <Link key={label} to={href} className="gpa-service-nav-pill">
                <span>{label}</span><ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section section-solutions-intro">
        <div className="container solutions-intro-grid">
          <Reveal className="solutions-intro-copy">
            <span className="eyebrow">SOLUTIONS</span>
            <h2>One connected revenue cycle.</h2>
            <p>From front-end accuracy to A/R recovery, GPA keeps the workflow visible and accountable.</p>
            <Link className="text-link" to="/services/revenue-cycle-management">Explore RCM <ArrowRight size={17} /></Link>
          </Reveal>
          <div className="solutions-intro-grid-cards" aria-label="GPA revenue cycle solution areas">
            {operatingPillars.map(([n, title, text, href], i) => (
              <Reveal key={title} delay={i * 70}>
                <Link
                  to={href}
                  className="pillar-card"
                  itemScope
                  itemType="https://schema.org/Service"
                  aria-label={`${title} — GPA Consultancy service`}
                >
                  <span className="pillar-number" aria-hidden="true">{n}</span>
                  <div className="pillar-card-content">
                    <h3 itemProp="name">{title}</h3>
                    <p itemProp="description">{text}</p>
                  </div>
                  <span className="pillar-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section navy-section process-visual-section">
        <div className="container split split-center">
          <Reveal>
            <span className="eyebrow eyebrow-light">WHY GPA</span>
            <h2>One accountable partner. Clearer operations. Better visibility.</h2>
            <p>GPA connects front-end accuracy, billing execution, payer follow-up and reporting into one coordinated operating model.</p>
            <Link className="btn btn-light" to="/why-gpa">Explore Why GPA <ArrowUpRight size={17} /></Link>
          </Reveal>
          <Reveal delay={120}>
            <div className="dashboard-frame">
              <div className="dashboard-topline"><span>GPA PERFORMANCE VIEW</span><span><i /> Live workflow</span></div>
              <img src={dashboard} alt="GPA performance reporting dashboard" loading="lazy" decoding="async" />
              <div className="dashboard-overlay">
                <div><small>Workflow</small><b>Assess → Design → Execute → Improve</b></div>
                <BarChart3 size={24} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section soft-section process-section">
        <div className="container">
          <SectionHeading eyebrow="OUR PROCESS" title="Assess. Design. Execute. Improve." text="A practical operating rhythm that keeps work visible, accountable and continuously improving." />
          <div className="gpa-process-timeline" aria-label="GPA Consultancy revenue cycle process">
            <div className="gpa-process-spine" aria-hidden="true" />
            {process.map(([title, description], i) => (
              <Reveal key={title} delay={i * 90}>
                <article className={`gpa-process-step ${i % 2 ? 'is-right' : 'is-left'}`}>
                  <div className="gpa-process-card">
                    <div className="gpa-process-card-top">
                      <span className="gpa-process-index">0{i + 1}</span>
                      <span className="gpa-process-kicker">GPA PROCESS</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <span className="gpa-process-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                  </div>
                  <span className="gpa-process-node" aria-hidden="true">{i + 1}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RevenueSavingsCalculator />

      <section className="section testimonial-reference-section" aria-labelledby="gpa-testimonials-title">
        <div className="container">
          <Reveal className="testimonial-reference-heading">
            <span className="eyebrow">CLIENT SUCCESS</span>
            <h2 id="gpa-testimonials-title">What A Connected Revenue-Cycle Partner Should Make Possible.</h2>
            <p>Explore the operating principles GPA brings together for clearer workflows, stronger accountability and better visibility.</p>
          </Reveal>
          <div className="testimonial-carousel" role="region" aria-roledescription="carousel" aria-label="GPA client success perspectives" itemScope itemType="https://schema.org/ItemList">
            <meta itemProp="name" content="GPA Consultancy client success perspectives" />
            <button className="testimonial-nav testimonial-nav-left" type="button" onClick={() => setTestimonialIndex((testimonialIndex - 1 + clientPerspectives.length) % clientPerspectives.length)} aria-label="Previous client perspective"><ChevronLeft size={21}/></button>
            <div className="testimonial-track" aria-live="polite">
              {clientPerspectives.map((item, i) => {
                const offset = (i - testimonialIndex + clientPerspectives.length) % clientPerspectives.length;
                const position = offset === 0 ? 'center' : offset === 1 ? 'right' : 'left';
                return (
                  <button
                    key={item.label}
                    type="button"
                    className={`testimonial-card testimonial-card-${position}`}
                    onClick={() => setTestimonialIndex(i)}
                    aria-label={`${position === 'center' ? 'Current' : 'Show'} ${item.label} perspective`}
                    aria-current={position === 'center' ? 'true' : undefined}
                    itemScope
                    itemType="https://schema.org/CreativeWork"
                  >
                    <span className="testimonial-card-kicker">GPA PERSPECTIVE</span>
                    <span className="testimonial-card-label" itemProp="name">{item.label}</span>
                    <span className="testimonial-stars" aria-label="Five star rating">★★★★★</span>
                    <span className="testimonial-card-title">{item.title}</span>
                    <span className="testimonial-card-text" itemProp="description">{item.text}</span>
                    <span className="testimonial-card-footer"><span>GPA operating principle</span><ShieldCheck size={16}/></span>
                  </button>
                );
              })}
            </div>
            <button className="testimonial-nav testimonial-nav-right" type="button" onClick={() => setTestimonialIndex((testimonialIndex + 1) % clientPerspectives.length)} aria-label="Next client perspective"><ChevronRight size={21}/></button>
          </div>
          <div className="testimonial-dots" role="tablist" aria-label="Client success perspectives">
            {clientPerspectives.map((item, i) => <button key={item.label} type="button" role="tab" aria-selected={i === testimonialIndex} className={i === testimonialIndex ? 'active' : ''} onClick={() => setTestimonialIndex(i)} aria-label={`Show ${item.label} perspective`} />)}
          </div>
        </div>
      </section>

      <section className="section faq-vip-section" id="faq" aria-labelledby="faq-title">
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <div className="faq-vip-orb faq-vip-orb-a" aria-hidden="true" />
        <div className="faq-vip-orb faq-vip-orb-b" aria-hidden="true" />
        <div className="container faq-vip-grid">
          <Reveal className="faq-vip-intro">
            <span className="eyebrow">FAQ • GPA CONSULTANCY</span>
            <h2 id="faq-title">Clear Answers For A Clearer Revenue Cycle.</h2>
            <p>Get a quick view of how GPA approaches billing, credentialing, A/R, denials, reporting and specialty-aware workflows.</p>
            <div className="faq-vip-proof">
              <div className="faq-vip-proof-icon"><ShieldCheck size={20} /></div>
              <div><strong>Built around your workflow</strong><span>Specialty, payer mix and systems stay at the center.</span></div>
            </div>
            <Link className="btn btn-primary faq-vip-cta" to="/contact">Talk to a GPA Specialist <ArrowUpRight size={17} /></Link>
          </Reveal>

          <Reveal className="faq-vip-panel" delay={120}>
            <div className="faq-vip-panel-head">
              <div><span>COMMON QUESTIONS</span><strong>Everything you need to know before you start.</strong></div>
              <span className="faq-vip-count">{String(Math.max(faq + 1, 1)).padStart(2, '0')} / {String(faqs.length).padStart(2, '0')}</span>
            </div>
            <div className="faq-vip-list">
              {faqs.map(([question, answer], i) => (
                <article className={`faq-vip-item ${faq === i ? 'open' : ''}`} key={question}>
                  <button id={`faq-question-${i}`} type="button" onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i} aria-controls={`faq-answer-${i}`}>
                    <span className="faq-vip-number">{String(i + 1).padStart(2, '0')}</span>
                    <span className="faq-vip-question">{question}</span>
                    <span className="faq-vip-toggle" aria-hidden="true">{faq === i ? '−' : '+'}</span>
                  </button>
                  <div id={`faq-answer-${i}`} className="faq-vip-answer" role="region" aria-labelledby={`faq-question-${i}`}>{faq === i && <p>{answer}</p>}</div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
