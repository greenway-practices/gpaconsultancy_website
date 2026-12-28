import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, BarChart3, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Eye, HeartHandshake, LineChart, ShieldCheck, Sparkles, Target, Users, Workflow, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import InnerSEO from '../components/InnerSEO';
import { openAssessment } from '../components/AssessmentModal';

const values = [
  { icon: ShieldCheck, title: 'Accuracy First', text: 'We build revenue-cycle work around clean information, careful documentation and disciplined execution.' },
  { icon: Eye, title: 'Radical Visibility', text: 'Practice leaders should be able to understand what is moving, what is delayed and what needs attention.' },
  { icon: HeartHandshake, title: 'Respect for People', text: 'Better operations should support providers, staff and patients rather than add unnecessary friction.' },
  { icon: LineChart, title: 'Continuous Improvement', text: 'We look for patterns, root causes and practical process changes instead of repeatedly firefighting symptoms.' },
  { icon: Sparkles, title: 'Specialty Awareness', text: 'Workflows should reflect specialty needs, payer realities, systems and the way each practice actually operates.' },
  { icon: Users, title: 'Accountability', text: 'Clear ownership, communication and follow-through keep important revenue-cycle work from disappearing into a queue.' },
];

const pillars = [
  ['01', 'Understand', 'We map the current workflow, payer mix, systems and operational pressure points before recommending change.'],
  ['02', 'Stabilize', 'We focus on accuracy, claim flow, follow-up and visibility so the core revenue process has a reliable operating rhythm.'],
  ['03', 'Improve', 'We use reporting and root-cause analysis to identify recurring issues and turn them into measurable improvement opportunities.'],
  ['04', 'Scale', 'We help practices build repeatable processes that can support growth without creating unnecessary administrative complexity.'],
];

const reasons = [
  { icon: Target, title: 'Built around your practice', text: 'Specialty, payer mix, systems and workflow realities shape the operating model instead of a generic checklist.' },
  { icon: Workflow, title: 'Connected across the cycle', text: 'Registration, billing, credentialing, A/R, denials and reporting are considered as connected operational functions.' },
  { icon: BarChart3, title: 'Reporting that leads to action', text: 'The goal is not another spreadsheet. It is clearer information that helps teams prioritize the next operational decision.' },
  { icon: CheckCircle2, title: 'Designed for consistency', text: 'Documented processes and accountable follow-through help reduce avoidable variation and repeated rework.' },
];

const perspectives = [
  { icon: Eye, label: 'Visibility', title: 'A clearer view of the revenue cycle', text: 'Practice leaders need to see what is billed, what is pending, what is aging and where the workflow is losing momentum.' },
  { icon: ShieldCheck, label: 'Accountability', title: 'Clear ownership across the work', text: 'When responsibilities and next actions are visible, teams can spend less time chasing updates and more time resolving issues.' },
  { icon: LineChart, label: 'Improvement', title: 'From recurring issues to better processes', text: 'Trend reporting and root-cause thinking create a path from individual billing problems to repeatable operational improvements.' },
];

const faqs = [
  ['What does GPA Consultancy do?', 'GPA Consultancy supports healthcare practices with medical billing, revenue cycle management, provider credentialing, claims and A/R follow-up, reporting and related operational workflows.'],
  ['Who does GPA Consultancy work with?', 'We support healthcare practices and organizations that need more visibility, consistency and operational support across revenue-cycle and administrative workflows.'],
  ['Does GPA Consultancy work with different specialties?', 'Yes. Our operating model is designed to adapt to specialty-specific workflows, payer requirements, systems and practice needs rather than forcing one universal process.'],
  ['Can GPA help if a practice already has an internal billing team?', 'Yes. A practice can use GPA for selected revenue-cycle functions, additional capacity, process support, reporting or a broader coordinated operating model depending on its needs.'],
  ['How does the engagement usually begin?', 'The process starts with a conversation about the practice, specialty, current workflow and areas of concern. A revenue-cycle assessment can then help identify priorities and practical next steps.'],
  ['How does GPA approach data and compliance?', 'Healthcare operations require careful handling of sensitive information. GPA emphasizes controlled workflows, appropriate access, documentation and HIPAA-aware operational practices.'],
];

export default function About() {
  const [openFaq, setOpenFaq] = useState(0);
  const [perspectiveIndex, setPerspectiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPerspectiveIndex((current) => (current + 1) % perspectives.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <InnerSEO
        title="About GPA Consultancy | Medical Billing & Healthcare RCM Partner"
        description="Learn about GPA Consultancy, a healthcare revenue cycle and medical billing partner supporting practices with billing, credentialing, A/R, reporting and operational improvement."
        pathname="/about-gpa"
        pageName="About GPA Consultancy"
        faqItems={faqs}
      />

      <main className="about-page">
        <section className="about-hero">
          <div className="about-hero-grid-lines" aria-hidden="true" />
          <div className="about-hero-orb about-hero-orb-a" aria-hidden="true" />
          <div className="about-hero-orb about-hero-orb-b" aria-hidden="true" />
          <div className="container about-hero-inner">
            <Reveal className="about-hero-copy">
              <span className="eyebrow eyebrow-teal">ABOUT GPA CONSULTANCY</span>
              <h1>A smarter operating partner for healthcare practices.</h1>
              <p>GPA Consultancy helps practices strengthen medical billing, revenue cycle management, credentialing and administrative operations through coordinated, transparent support.</p>
              <div className="about-hero-actions">
                <button className="btn btn-primary" type="button" onClick={openAssessment}>Request a Free Assessment <ArrowUpRight size={18} /></button>
                <a className="about-text-link" href="#who-we-are">Explore Who We Are <ArrowRight size={17} /></a>
              </div>
            </Reveal>
            <Reveal className="about-hero-panel" delay={120}>
              <div className="about-hero-panel-top"><span>THE GPA MODEL</span><span className="about-live-dot"><i /> Connected operations</span></div>
              <div className="about-hero-flow">
                {['Practice', 'Revenue Cycle', 'Visibility', 'Improvement'].map((item, index) => (
                  <div className="about-flow-step" key={item}><b>{String(index + 1).padStart(2, '0')}</b><span>{item}</span>{index < 3 && <ArrowRight size={16} />}</div>
                ))}
              </div>
              <p>One coordinated view across the work that keeps a practice financially and operationally moving.</p>
            </Reveal>
          </div>
        </section>

        <section className="about-intro section" id="who-we-are" aria-labelledby="who-we-are-title">
          <div className="container about-who-grid">
            <Reveal className="about-who-lead">
              <div className="about-who-kicker"><span className="eyebrow">WHO WE ARE</span></div>
              <h2 id="who-we-are-title">Healthcare operations should feel connected, not fragmented.</h2>
              <p className="about-who-lead-note">A better revenue cycle starts with a better view of how the work connects.</p>
            </Reveal>
            <Reveal className="about-who-content" delay={100}>
              <div className="about-who-copy">
                <p className="about-who-intro">GPA Consultancy is a healthcare operations and revenue-cycle partner helping practices build clearer, more dependable workflows across billing, credentialing, claims, A/R and reporting.</p>
                <p>We connect the operational pieces so the teams doing the work can see the bigger picture while practice leaders get a clearer understanding of what is moving, what needs attention and where improvement can have the greatest impact.</p>
              </div>
              <div className="about-stat-row" aria-label="GPA operating principles">
                <article><div><strong>Connected</strong><span>One operating view across the revenue cycle.</span></div></article>
                <article><div><strong>Specialty-aware</strong><span>Workflows shaped around practice realities.</span></div></article>
                <article><div><strong>Actionable</strong><span>Reporting designed to support the next decision.</span></div></article>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="about-mission section">
          <div className="container about-purpose-grid">
            <Reveal className="about-purpose-card about-purpose-mission">
              <div className="about-purpose-icon"><Target size={25} /></div>
              <span className="eyebrow">OUR MISSION</span>
              <h2>Make healthcare operations easier to understand, manage and improve.</h2>
              <p>We bring billing, credentialing, payer follow-up and reporting into a coordinated operating model so practice leaders can spend less time navigating operational noise and more time improving the practice.</p>
            </Reveal>
            <Reveal className="about-purpose-card about-purpose-vision" delay={100}>
              <div className="about-purpose-icon"><Zap size={25} /></div>
              <span className="eyebrow">OUR VISION</span>
              <h2>A healthcare revenue cycle that is visible, disciplined and built for sustainable growth.</h2>
              <p>Our vision is to help practices move from reactive revenue-cycle management toward repeatable systems, useful reporting and operational confidence.</p>
            </Reveal>
          </div>
        </section>

        <section className="about-values section">
          <div className="container">
            <SectionHeading eyebrow="OUR VALUES" title="The principles behind how GPA works." text="Our values are practical operating standards — they shape how we communicate, document, prioritize and improve the work." />
            <div className="about-values-grid">
              {values.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 50}>
                  <article className="about-value-card">
                    <div className="about-value-top"><span className="about-value-icon"><Icon size={19} /></span><span>0{index + 1}</span></div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-model section">
          <div className="container">
            <div className="about-model-heading">
              <Reveal><span className="eyebrow eyebrow-light">THE GPA OPERATING MODEL</span><h2>Four steps from operational noise to clearer control.</h2></Reveal>
              <Reveal delay={100}><p>Our approach is designed to create a practical sequence: understand the current state, stabilize the core workflow, improve what the data reveals and build repeatable processes for growth.</p></Reveal>
            </div>
            <div className="about-model-grid">
              {pillars.map(([number, title, text], index) => (
                <Reveal key={number} delay={index * 70}>
                  <article className="about-model-card"><span>{number}</span><h3>{title}</h3><p>{text}</p><div className="about-model-line" /></article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-reasons section">
          <div className="container">
            <SectionHeading eyebrow="WHY PRACTICES PARTNER WITH GPA" title="Built around the realities of healthcare operations." text="A strong revenue-cycle partner should make the work clearer, more accountable and easier to improve — not create another layer of complexity." />
            <div className="about-reasons-grid">
              {reasons.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 70}>
                  <article className="about-reason-card"><span className="about-reason-icon"><Icon size={21} /></span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="about-reason-arrow" size={18} /></article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-perspectives section" aria-labelledby="about-testimonials-title">
          <div className="container">
            <div className="about-perspectives-heading">
              <Reveal><span className="eyebrow">CLIENT PERSPECTIVES</span><h2 id="about-testimonials-title">What a connected revenue-cycle partnership should make possible.</h2></Reveal>
              <Reveal delay={100}><p>These perspective cards describe the outcomes and operating expectations GPA is built around. They are presented as operating perspectives rather than attributed customer quotes.</p></Reveal>
            </div>
            <div className="about-perspective-carousel" role="region" aria-roledescription="carousel" aria-label="GPA client perspective carousel">
              <button className="about-perspective-nav about-perspective-nav-left" type="button" onClick={() => setPerspectiveIndex((perspectiveIndex - 1 + perspectives.length) % perspectives.length)} aria-label="Previous client perspective"><ChevronLeft size={21} /></button>
              <div className="about-perspective-track" aria-live="polite">
                {perspectives.map((item, index) => {
                  const Icon = item.icon;
                  const offset = (index - perspectiveIndex + perspectives.length) % perspectives.length;
                  const position = offset === 0 ? 'center' : offset === 1 ? 'right' : 'left';
                  return (
                    <button key={item.label} type="button" className={`about-perspective-slide about-perspective-slide-${position}`} onClick={() => setPerspectiveIndex(index)} aria-label={`${position === 'center' ? 'Current' : 'Show'} ${item.label} perspective`} aria-current={position === 'center' ? 'true' : undefined}>
                      <span className="about-perspective-kicker">GPA PERSPECTIVE</span>
                      <span className="about-perspective-label">{item.label}</span>
                      <span className="about-perspective-icon"><Icon size={21} strokeWidth={2.2} /></span>
                      <span className="about-perspective-title">{item.title}</span>
                      <span className="about-perspective-text">{item.text}</span>
                      <span className="about-perspective-footer"><span>GPA operating perspective</span><ShieldCheck size={16} /></span>
                    </button>
                  );
                })}
              </div>
              <button className="about-perspective-nav about-perspective-nav-right" type="button" onClick={() => setPerspectiveIndex((perspectiveIndex + 1) % perspectives.length)} aria-label="Next client perspective"><ChevronRight size={21} /></button>
            </div>
            <div className="about-perspective-dots" role="tablist" aria-label="Client perspectives">
              {perspectives.map((item, index) => <button key={item.label} type="button" role="tab" aria-selected={index === perspectiveIndex} className={index === perspectiveIndex ? 'active' : ''} onClick={() => setPerspectiveIndex(index)} aria-label={`Show ${item.label} perspective`} />)}
            </div>
          </div>
        </section>

        <section className="about-faq section" id="about-faq" aria-labelledby="about-faq-title">
          <div className="container about-faq-grid">
            <Reveal className="about-faq-intro">
              <span className="eyebrow">FAQ • ABOUT GPA</span>
              <h2 id="about-faq-title">Questions practices often ask before they start.</h2>
              <p>Clear answers about our services, specialties, operating model and how an engagement can begin.</p>
              <Link className="btn btn-primary" to="/contact">Talk to a GPA Specialist <ArrowUpRight size={17} /></Link>
            </Reveal>
            <Reveal delay={120}>
              <div className="about-faq-list">
                {faqs.map(([question, answer], index) => (
                  <article className={`about-faq-item ${openFaq === index ? 'open' : ''}`} key={question}>
                    <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index} aria-controls={`about-faq-answer-${index}`}>
                      <span className="about-faq-number">{String(index + 1).padStart(2, '0')}</span><span className="about-faq-question">{question}</span><ChevronDown size={19} className="about-faq-chevron" />
                    </button>
                    {openFaq === index && <div className="about-faq-answer" id={`about-faq-answer-${index}`}><p>{answer}</p></div>}
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

      </main>
    </>
  );
}
