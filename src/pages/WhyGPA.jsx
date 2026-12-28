import { ArrowUpRight, Check, Eye, Gauge, Layers3, MessageCircle, ShieldCheck, TrendingUp, Workflow, BarChart3 } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import InnerSEO from '../components/InnerSEO';
import { openAssessment } from '../components/AssessmentModal';

const reasons = [
  { icon: Workflow, title: 'Integrated service model', text: 'Connect front-end accuracy, billing execution, payer follow-up and reporting into one coordinated operating rhythm.' },
  { icon: Layers3, title: 'Specialty-aware workflows', text: 'Shape workflows around specialty, payer mix, practice realities and the systems already in place.' },
  { icon: Eye, title: 'Transparent visibility', text: 'Give practice leaders a clearer view of what is billed, paid, delayed, denied and still unresolved.' },
  { icon: BarChart3, title: 'Data-led improvement', text: 'Use reporting and root-cause thinking to identify recurring issues and focus the next improvement.' },
  { icon: ShieldCheck, title: 'Security-conscious operations', text: 'Use role-aware processes and careful information handling practices appropriate to healthcare operations.' },
  { icon: TrendingUp, title: 'Scalable support', text: 'Extend operational capacity as patient volume, service needs and administrative demands change.' },
];

const model = [
  ['01', 'Understand', 'Map the workflow, payer mix, systems and pressure points before recommending change.'],
  ['02', 'Stabilize', 'Strengthen accuracy, follow-up discipline and ownership so the core process becomes dependable.'],
  ['03', 'Improve', 'Use reporting and root-cause analysis to turn recurring issues into measurable opportunities.'],
  ['04', 'Scale', 'Build repeatable processes that can support growth without unnecessary administrative complexity.'],
];

const faqs = [
  ['What makes GPA different from a traditional billing company?', 'GPA approaches revenue-cycle support as an operating model rather than a billing-only function. The work connects billing, payer follow-up, credentialing, reporting and operational visibility around the way a practice actually works.'],
  ['Can GPA support different medical specialties?', 'Yes. GPA uses specialty-aware workflows so operational priorities, payer mix, claim patterns and practice realities can be considered rather than applying one generic process to every practice.'],
  ['How does GPA improve revenue-cycle visibility?', 'GPA focuses reporting on useful operational signals such as billing activity, A/R movement, denials, payer follow-up, unresolved work and recurring process issues so practice leaders can see what needs attention.'],
  ['Does GPA work with existing practice systems?', 'GPA can structure its workflows around the systems and processes already used by a practice. The goal is to create clearer accountability and connected operations without adding unnecessary complexity.'],
  ['Can the engagement scale as our practice grows?', 'Yes. The operating model is designed to extend support as volume, specialties, payer relationships and administrative requirements change.'],
  ['How do we start with GPA?', 'Start with a conversation about your specialty, current workflow, payer mix and the areas where visibility or operational performance needs improvement.'],
];

export default function WhyGPA() {
  return (
    <>
      <InnerSEO
        title="Why GPA Consultancy | Healthcare RCM & Practice Operations"
        description="Learn why healthcare practices choose GPA Consultancy for specialty-aware revenue-cycle support, connected workflows, transparent reporting and scalable operational improvement."
        pathname="/why-gpa"
        pageName="Why GPA Consultancy"
        faqItems={faqs}
      />

      <section className="why-page-hero">
        <div className="container why-page-hero-grid">
          <Reveal className="why-page-hero-copy">
            <span className="eyebrow">WHY GPA CONSULTANCY</span>
            <h1>One accountable partner for a clearer, more connected revenue cycle.</h1>
            <p>GPA brings billing, payer follow-up, credentialing, reporting and operational support into a model built around how your practice actually works.</p>
            <div className="why-page-hero-actions">
              <button className="btn btn-primary" type="button" onClick={openAssessment}>Request a Free Assessment <ArrowUpRight size={18} /></button>
              <a className="why-page-text-link" href="#difference">See Why GPA <ArrowUpRight size={17} /></a>
            </div>
            <div className="why-page-proof-row" aria-label="GPA operating principles">
              <span><Check size={15} /> Specialty-aware</span>
              <span><Check size={15} /> Connected workflows</span>
              <span><Check size={15} /> Actionable reporting</span>
            </div>
          </Reveal>

          <Reveal className="why-page-hero-panel" delay={120}>
            <div className="why-page-panel-top"><span>THE GPA DIFFERENCE</span><ShieldCheck size={20} /></div>
            <h2>Less operational noise. More useful control.</h2>
            <p>A connected model keeps the people, workflow and reporting moving toward the same operational outcome.</p>
            <div className="why-page-panel-list">
              <div><span>01</span><b>Connected ownership</b><Check size={17} /></div>
              <div><span>02</span><b>Specialty-aware execution</b><Check size={17} /></div>
              <div><span>03</span><b>Actionable visibility</b><Check size={17} /></div>
              <div><span>04</span><b>Repeatable improvement</b><Check size={17} /></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="why-page-section why-page-difference" id="difference">
        <div className="container">
          <SectionHeading
            eyebrow="THE DIFFERENCE"
            title="Designed around how practice operations actually move."
            text="A revenue-cycle partner should connect the work instead of creating another disconnected layer of updates, handoffs and follow-up."
          />
          <div className="why-page-reason-grid">
            {reasons.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 45}>
                <article className="why-page-reason-card">
                  <div className="why-page-icon"><Icon size={21} /></div>
                  <div>
                    <span className="why-page-card-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <ArrowUpRight className="why-page-card-arrow" size={18} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="why-page-section why-page-model">
        <div className="container">
          <div className="why-page-model-head">
            <SectionHeading
              eyebrow="THE GPA OPERATING MODEL"
              title="From operational noise to clearer control."
              text="The approach is deliberately practical: understand the current state, stabilize the core workflow, improve what the data reveals and build repeatable processes for growth."
            />
          </div>
          <div className="why-page-model-grid">
            {model.map(([number, title, text], index) => (
              <Reveal key={number} delay={index * 60}>
                <article className="why-page-model-card">
                  <span className="why-page-model-number">{number}</span>
                  <div className="why-page-model-line" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="why-page-section why-page-visibility">
        <div className="container why-page-visibility-grid">
          <Reveal className="why-page-visibility-copy">
            <span className="eyebrow">WHAT PRACTICE LEADERS NEED</span>
            <h2>Clearer answers to the questions that matter.</h2>
            <p>GPA is built to make operational information more useful — not simply more plentiful. The focus is on visibility that helps teams decide what needs attention next.</p>
            <div className="why-page-check-list">
              <span><Check size={16} /> What is billed and what remains unresolved?</span>
              <span><Check size={16} /> Where are payer or workflow delays recurring?</span>
              <span><Check size={16} /> Which issues need attention first?</span>
              <span><Check size={16} /> What process change can prevent repeat work?</span>
            </div>
          </Reveal>
          <Reveal className="why-page-visibility-card" delay={100}>
            <div className="why-page-visibility-icon"><Gauge size={24} /></div>
            <span className="eyebrow">OPERATIONAL VISIBILITY</span>
            <h3>Reporting should help the next decision.</h3>
            <p>Connected reporting turns billing activity, A/R movement, denials, follow-up and workflow signals into a clearer operating picture.</p>
            <div className="why-page-mini-metrics">
              <div><b>Billing</b><span>Connected</span></div>
              <div><b>Follow-up</b><span>Visible</span></div>
              <div><b>Reporting</b><span>Actionable</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="why-page-section why-page-faq">
        <div className="container why-page-faq-grid">
          <SectionHeading
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Questions practices ask before partnering."
            text="A few practical answers about GPA's operating approach, specialty-aware support and revenue-cycle visibility."
          />
          <div className="why-page-faq-list">
            {faqs.map(([question, answer], index) => (
              <details key={question} className="why-page-faq-item" open={index === 0}>
                <summary><span>{question}</span><span className="why-page-faq-plus">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
