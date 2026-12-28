import { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { openAssessment } from '../components/AssessmentModal';
import { homeSpecialties, faqs } from '../data/siteData';
import InnerSEO from '../components/InnerSEO';

const operatingSteps = [
  ['01', 'Understand the specialty', 'We look at your services, payer mix, systems and workflow realities before recommending changes.'],
  ['02', 'Connect the workflow', 'Billing, eligibility, claims, follow-up, denials and reporting are treated as connected operational functions.'],
  ['03', 'Improve visibility', 'Clear reporting helps teams see what is moving, what is delayed and where attention is needed.'],
  ['04', 'Build consistency', 'Documented processes and accountable follow-through create a more repeatable revenue-cycle rhythm.'],
];

const specialtyFaqs = [
  ['What specialties does GPA Consultancy support?', 'GPA supports primary care, internal medicine, family medicine, behavioral health and psychiatry, mental health therapy, cardiology, pediatrics, orthopedics, vascular surgery, cardiovascular care, chiropractic, urgent care, pulmonology, gastroenterology and interventional radiology.'],
  ['Is the billing workflow customized by specialty?', 'Yes. GPA starts with the practice model, specialty, payer mix, systems and operational priorities rather than applying a single generic workflow to every practice.'],
  ['Can GPA support practices with multiple specialties?', 'Yes. A multi-specialty practice can use specialty-aware workflows while keeping reporting, accountability and revenue-cycle visibility connected at the practice level.'],
  ['What revenue-cycle areas can be reviewed?', 'A review can cover eligibility and benefits, claims, A/R, denials, payment posting, payer follow-up, credentialing, reporting and other front-end or back-end workflow areas.'],
  ['Can you work with our existing systems?', 'GPA can review the systems and processes already used by the practice and identify practical ways to improve coordination, visibility and follow-through.'],
  ['How do we get started?', 'Request a free revenue-cycle assessment and share your specialty, current setup and the areas where you want better visibility or support.'],
];

export default function Specialties() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <InnerSEO
        title="Medical Billing Specialties We Support | GPA Consultancy"
        description="Explore GPA Consultancy specialty-aware medical billing, revenue cycle management, credentialing, A/R, denials and reporting support for healthcare practices."
        pathname="/specialties"
        pageName="Medical Billing Specialties We Support"
        faqItems={specialtyFaqs}
      />

      <section className="specialties-page-hero">
        <div className="specialties-page-hero-glow" aria-hidden="true" />
        <div className="container specialties-page-hero-grid">
          <Reveal className="specialties-page-hero-copy">
            <span className="eyebrow eyebrow-teal">SPECIALTY-AWARE REVENUE CYCLE SUPPORT</span>
            <h1>Medical Billing Expertise Built Around The Specialty You Serve.</h1>
            <p>GPA Consultancy connects billing, credentialing, payer follow-up, A/R and reporting around the realities of your specialty and your practice.</p>
            <div className="specialties-page-actions">
              <button className="btn btn-primary" type="button" onClick={openAssessment}>Request a Free Assessment <ArrowUpRight size={18} /></button>
              <a className="specialties-text-link" href="#specialty-coverage">Explore Specialties <ArrowUpRight size={17} /></a>
            </div>
            <div className="specialties-proof-row">
              <span><Check size={16} /> Specialty-aware workflows</span>
              <span><Check size={16} /> Connected RCM support</span>
              <span><Check size={16} /> Clear reporting</span>
            </div>
          </Reveal>
          <Reveal className="specialties-hero-panel" delay={120}>
            <div className="specialties-hero-panel-top">
              <span>GPA OPERATING VIEW</span><ShieldCheck size={20} />
            </div>
            <div className="specialties-hero-panel-main">
              <strong>One revenue-cycle model.</strong>
              <strong>Adapted to your practice.</strong>
            </div>
            <div className="specialties-hero-panel-list">
              {['Specialty & payer mix', 'Claims & A/R workflow', 'Reporting & accountability'].map((item, index) => (
                <div key={item}><span>0{index + 1}</span><b>{item}</b><Check size={15} /></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="specialties-coverage section" id="specialty-coverage" aria-labelledby="specialty-coverage-title">
        <div className="container">
          <Reveal className="specialties-section-heading">
            <span className="eyebrow">SPECIALTY COVERAGE</span>
            <h2 id="specialty-coverage-title">Built Around Your Practice, Not A Generic Template.</h2>
            <p>Different specialties create different workflow realities. GPA keeps the operating model flexible while maintaining clear accountability across the revenue cycle.</p>
          </Reveal>
          <div className="specialties-premium-grid">
            {homeSpecialties.map(([name, iconSrc, slug], index) => (
              <Reveal key={name} delay={Math.min(index * 35, 280)}>
                <Link className="specialties-premium-card" to={`/specialties/${slug}`} aria-label={`Explore ${name} medical billing support`}>
                  <div className="specialties-card-icon"><img src={iconSrc} alt="" aria-hidden="true" loading="lazy" /></div>
                  <div className="specialties-card-body">
                    <h3>{name}</h3>
                  </div>
                  <ArrowUpRight className="specialties-card-arrow" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="specialties-adapt section" aria-labelledby="specialties-adapt-title">
        <div className="container specialties-adapt-grid">
          <Reveal className="specialties-adapt-copy">
            <span className="eyebrow eyebrow-light">HOW GPA ADAPTS</span>
            <h2 id="specialties-adapt-title">The Specialty Changes. The Operating Discipline Stays Connected.</h2>
            <p>Whether you manage primary care volume, specialty procedures, recurring therapy visits or behavioral health workflows, the goal is the same: make the revenue cycle easier to understand, manage and improve.</p>
            <button className="btn btn-primary" type="button" onClick={openAssessment}>Discuss Your Practice <ArrowUpRight size={18} /></button>
          </Reveal>
          <div className="specialties-adapt-points">
            {['Specialty-specific workflow design', 'Payer and authorization awareness', 'Clear ownership across follow-up', 'Reporting that supports decisions'].map((item, index) => (
              <Reveal className="specialties-adapt-point" key={item} delay={index * 70}>
                <span>0{index + 1}</span><div><b>{item}</b><p>{['Shape processes around the services and operational realities of your practice.', 'Keep payer requirements and recurring workflow dependencies visible.', 'Make next actions easier to see across billing, A/R and denials.', 'Turn operational activity into information practice leaders can use.'][index]}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="specialties-process section" aria-labelledby="specialties-process-title">
        <div className="container">
          <Reveal className="specialties-section-heading specialties-process-heading">
            <span className="eyebrow">THE GPA METHOD</span>
            <h2 id="specialties-process-title">A Practical Sequence From Workflow Noise To Clearer Control.</h2>
            <p>We start with the current state, connect the revenue-cycle functions and use reporting to identify practical opportunities for improvement.</p>
          </Reveal>
          <div className="specialties-process-grid">
            {operatingSteps.map(([number, title, text]) => (
              <Reveal className="specialties-process-card" key={number}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="specialties-faq section" id="specialties-faq" aria-labelledby="specialties-faq-title">
        <div className="container specialties-faq-grid">
          <Reveal className="specialties-faq-intro">
            <span className="eyebrow">FAQ • SPECIALTIES</span>
            <h2 id="specialties-faq-title">Questions Practices Ask Before Choosing A Specialty-Aware Partner.</h2>
            <p>Clear answers help practice leaders understand how GPA can fit into an existing billing and operational model.</p>
            <button className="btn btn-primary" type="button" onClick={openAssessment}>Ask About Your Practice <ArrowUpRight size={18} /></button>
          </Reveal>
          <div className="specialties-faq-list">
            {specialtyFaqs.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return (
                <Reveal key={question} delay={index * 45}>
                  <article className={`specialties-faq-item ${isOpen ? 'open' : ''}`}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen} aria-controls={`specialty-faq-answer-${index}`}>
                      <span className="specialties-faq-q">{question}</span><ChevronDown size={20} aria-hidden="true" />
                    </button>
                    {isOpen && <div className="specialties-faq-answer" id={`specialty-faq-answer-${index}`}><p>{answer}</p></div>}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}
