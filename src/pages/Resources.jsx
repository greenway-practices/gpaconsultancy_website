import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import InnerSEO from '../components/InnerSEO';

const topics = [
  ['How to identify revenue leakage', 'A practical framework for reviewing missed charges, unresolved claims, underpayments and aging A/R.'],
  ['Front-end issues that cause denials', 'Understand how registration, eligibility, authorization and demographic errors can affect downstream billing.'],
  ['Eligibility verification checklist', 'Key coverage and benefit details to verify before services are delivered or claims are submitted.'],
  ['How A/R aging affects cash flow', 'Use aging segments and priority work queues to focus follow-up where it can matter most.'],
  ['Credentialing vs. contracting', 'Understand the operational difference between enrollment, contracting and ongoing provider maintenance.'],
  ['Common claim rejection causes', 'Review common data and submission issues that can interrupt a claim before adjudication.'],
  ['How to read an RCM report', 'Know which billing and collections metrics can help practice leaders understand operational performance.'],
  ['When to outsource billing', 'Questions to consider when comparing internal capacity with external revenue-cycle support.'],
  ['Denial-prevention workflow', 'Connect denial trends to front-end and billing process changes instead of treating each denial in isolation.'],
  ['Questions to ask an RCM partner', 'A practical checklist for evaluating communication, reporting, workflow ownership and follow-through.'],
];

export default function Resources() {
  return (
    <>
      <InnerSEO
        title="Healthcare RCM Resources | GPA Consultancy"
        description="Practical healthcare RCM resources covering medical billing, eligibility, denials, A/R, credentialing, reporting and practice operations."
        pathname="/resources"
        pageName="Healthcare RCM Resources"
      />
      <section className="resources-hero">
        <div className="container resources-hero-grid">
          <div className="resources-hero-copy">
            <span className="eyebrow">GPA RESOURCE CENTER</span>
            <h1>Practical RCM insights for smarter practice decisions.</h1>
            <p>Clear, useful guidance across medical billing, eligibility, denials, A/R, credentialing, reporting and practice operations.</p>
            <div className="resources-hero-pills"><span>Revenue Cycle</span><span>Billing</span><span>Credentialing</span><span>Reporting</span></div>
          </div>
          <div className="resources-hero-panel">
            <span className="eyebrow">EXPLORE THE LIBRARY</span>
            <h2>Start with the question your practice is asking.</h2>
            <p>Use the topics below to frame better operational conversations and identify where deeper review may be useful.</p>
            <div className="resources-hero-list"><span>01</span><b>Revenue-cycle visibility</b><span>02</span><b>Denial & A/R focus</b><span>03</span><b>Practice operations</b></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="FROM THE GPA DESK"
            title="Topics built for practice owners and operational teams."
            text="Use these guides as a starting point for better questions, cleaner workflows and more useful revenue-cycle conversations."
          />
          <div className="resource-grid">
            {topics.map(([title, description], index) => (
              <Reveal key={title} delay={index * 40}>
                <article className="resource-card">
                  <span className="eyebrow">INSIGHT {String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link className="text-link" to="/contact">Discuss with GPA <ArrowUpRight size={16} /></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
