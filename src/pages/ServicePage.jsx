import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { process } from '../data/siteData';
import InnerSEO from '../components/InnerSEO';

export default function ServicePage({ service }) {
  const Icon = service.icon;
  const description = `${service.desc} Explore the workflows GPA Consultancy can support for your practice.`;
  const faqItems = [
    [`What does GPA support with ${service.title}?`, `${service.desc} GPA can support the operational workflows listed on this page and coordinate them around your practice, specialty and payer realities.`],
    [`Can ${service.title} be adapted to our current workflow?`, `Yes. GPA can map the current process, identify gaps and shape the workflow around the practice's existing systems, responsibilities and reporting needs.`],
    [`How does GPA measure progress for ${service.title}?`, `Progress is reviewed through workflow visibility, follow-through, exceptions, payer activity and operational reporting relevant to the service.`],
    [`How do we start with ${service.title}?`, `Request a free assessment and share your specialty, current setup and the areas where you want clearer visibility or support.`],
  ];

  return (
    <div className="service-page">
      <InnerSEO
        title={`${service.title} | Medical Billing & RCM | GPA Consultancy`}
        description={description}
        pathname={`/services/${service.slug}`}
        pageName={service.title}
        type="Service"
        serviceType={service.title}
        faqItems={faqItems}
      />

      <section className="service-page-hero">
        <div className="container service-page-hero-grid">
          <div className="service-page-hero-copy">
            <span className="eyebrow">GPA SOLUTION</span>
            <h1>{service.title}</h1>
            <p>{service.desc}</p>
            <div className="service-page-actions">
              <Link className="btn btn-primary" to="/contact">Request a Free Assessment <ArrowUpRight size={17} /></Link>
              <Link className="text-link" to="/services">Explore All Solutions <ArrowUpRight size={16} /></Link>
            </div>
            <div className="service-page-proof" aria-label="GPA service benefits">
              <span><Check size={15} /> Specialty-aware workflows</span>
              <span><Check size={15} /> Connected RCM support</span>
              <span><Check size={15} /> Clear reporting</span>
            </div>
          </div>

          <div className="service-page-hero-panel">
            <div className="service-page-panel-top">
              <span className="eyebrow">SERVICE FOCUS</span>
              <span className="service-page-icon"><Icon aria-hidden="true" /></span>
            </div>
            <h2>Built around visibility, accountability and follow-through.</h2>
            <div className="service-page-panel-list">
              {service.items.slice(0, 4).map((item, index) => (
                <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><b>{item}</b><Check size={16} aria-hidden="true" /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section service-page-capabilities">
        <div className="container">
          <div className="service-page-heading">
            <div>
              <span className="eyebrow">WHAT GPA SUPPORTS</span>
              <h2>A connected workflow for {service.title.toLowerCase()}.</h2>
            </div>
            <p>{description}</p>
          </div>
          <div className="service-page-capability-grid" aria-label={`${service.title} capabilities`}>
            {service.items.map((item, index) => (
              <Reveal key={item} delay={index * 18}>
                <article className="service-page-capability-card">
                  <span className="service-page-capability-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="service-page-capability-icon"><Check size={18} aria-hidden="true" /></span>
                  <h3>{item}</h3>
                  <p>Structured support with clear ownership and follow-through.</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section service-page-process">
        <div className="container">
          <div className="service-page-process-grid">
            <div className="service-page-process-copy">
              <span className="eyebrow">GPA PROCESS</span>
              <h2>Assess. Design. Execute. Improve.</h2>
              <p>Service delivery starts with understanding the current workflow, then building a practical operating model around the practice.</p>
            </div>
            <div className="service-page-process-list">
              {process.map(([name, text], index) => (
                <div key={name}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{name}</h3><p>{text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section service-page-faq">
        <div className="container service-page-faq-grid">
          <div className="service-page-faq-intro">
            <span className="eyebrow">COMMON QUESTIONS</span>
            <h2>Questions about {service.title.toLowerCase()}?</h2>
            <p>Clear answers about how GPA can fit this service into your broader revenue-cycle workflow.</p>
          </div>
          <div className="service-page-faq-list">
            {faqItems.map(([question, answer]) => (
              <details key={question} className="service-page-faq-item">
                <summary><span>{question}</span><span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
