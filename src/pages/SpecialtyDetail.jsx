import { ArrowUpRight, CheckCircle2, ClipboardCheck, ShieldCheck, TrendingUp } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import InnerSEO from '../components/InnerSEO';
import { openAssessment } from '../components/AssessmentModal';
import { homeSpecialties } from '../data/siteData';

const sharedSteps = [
  ['01', 'Review', 'Understand practice services, payer mix, current systems and the points where work slows down.'],
  ['02', 'Organize', 'Define workflow priorities, ownership, follow-up paths and reporting needs.'],
  ['03', 'Coordinate', 'Support agreed billing, payer and account work with documented next actions.'],
  ['04', 'Measure', 'Review recurring patterns, outstanding work and opportunities to improve consistency.'],
];

const sharedFaqs = (name) => [
  [`What Billing Support Is Available For ${name} Practices?`, `GPA can review eligibility, claim preparation, payer follow-up, denials, payment posting, A/R and reporting workflows based on your practice setup.`],
  ['Will The Workflow Fit Our Existing Practice Systems?', 'The engagement begins with a review of your current systems, payer mix, team handoffs and priorities. Recommendations are shaped around the operating environment rather than assuming a single software platform.'],
  ['Can GPA Help With Aging A/R And Denials?', 'Support may include aging segmentation, payer status research, denial categorization, corrected-claim or appeal coordination, escalation tracking and resolution reporting.'],
  ['How Do We Discuss Our Practice?', 'Request a free revenue-cycle assessment and share your specialty, current billing setup and the operational areas you want to review.'],
];

const pages = {
  'primary-care': {
    heading: 'Medical Billing Support For Primary Care Practices',
    description: 'Keep routine and preventive care revenue workflows organized with billing support shaped around high visit volume, payer variation and continuity of care.',
    pressure: ['Eligibility and benefit details changing between visits', 'Accurate documentation and charge capture across visit types', 'Claim rejections, denials and aging balances', 'Visibility across provider, location and payer performance'],
    coordinate: ['Patient registration and insurance validation', 'Eligibility and referral checks', 'Charge review and claim submission coordination', 'Payment posting, denial work queues and A/R follow-up', 'Practice-level reporting and recurring workflow review'],
  },
  'internal-medicine': {
    heading: 'Revenue Cycle Support For Internal Medicine Practices',
    description: 'Coordinate billing operations for adult medicine practices managing chronic conditions, complex visits and varied payer requirements.',
    pressure: ['Complex visit documentation and coding dependencies', 'Coverage and benefit verification across recurring care', 'Unresolved payer edits and claim status delays', 'A/R prioritization across service and payer categories'],
    coordinate: ['Eligibility and patient data checks', 'Charge and claim workflow review', 'Payer-specific rejection and denial follow-up', 'Payment and adjustment reconciliation', 'A/R aging and operational reporting'],
  },
  'family-medicine': {
    heading: 'Medical Billing Services For Family Medicine Practices',
    description: 'Support family medicine teams with repeatable front-end and back-end workflows for patients across age groups and a broad range of services.',
    pressure: ['High-throughput scheduling and registration activity', 'Different visit types and payer rules', 'Referral, eligibility and authorization dependencies', 'Follow-up consistency across a broad patient mix'],
    coordinate: ['Demographic and coverage validation', 'Visit and charge workflow coordination', 'Claim submission and rejection correction', 'Denial resolution and A/R follow-up', 'Clear reporting by payer and practice workflow'],
  },
  'behavioral-health-and-psychiatry': {
    heading: 'Behavioral Health And Psychiatry Billing Support',
    description: 'Build dependable revenue workflows around behavioral health services, payer-specific requirements, authorization tracking and documentation-sensitive claims.',
    pressure: ['Behavioral health benefit and network verification', 'Authorization limits, renewals and visit tracking', 'Documentation and claim detail requirements', 'Timely follow-up on denials and underpayments'],
    coordinate: ['Coverage and behavioral health benefit checks', 'Authorization status and expiration tracking', 'Claim preparation and submission coordination', 'Payer follow-up, denial routing and appeals support', 'Service-line reporting and workflow checkpoints'],
  },
  'mental-health-therapy': {
    heading: 'Billing Workflow Support For Mental Health Therapy',
    description: 'Help therapy practices manage recurring appointments, benefit checks, authorization dependencies and claim follow-up with consistent operational visibility.',
    pressure: ['Visit limits and authorization tracking', 'Eligibility changes across ongoing treatment', 'Claim edits and payer documentation requests', 'Recurring balances and delayed reimbursement'],
    coordinate: ['Benefit and patient responsibility checks', 'Authorization and visit-count tracking', 'Claim submission and rejection work queues', 'Denial follow-up and payment reconciliation', 'Recurring A/R and service reporting'],
  },
  'cardiology': {
    heading: 'Cardiology Medical Billing And Revenue Cycle Support',
    description: 'Coordinate cardiology billing workflows across evaluation, diagnostic and procedure-related services while keeping payer follow-up and reporting connected.',
    pressure: ['Service and procedure-specific claim requirements', 'Authorization and referral dependencies', 'Documentation and coding review coordination', 'Denials, underpayments and aging high-value claims'],
    coordinate: ['Eligibility and authorization checkpoints', 'Charge and claim review coordination', 'Payer edits and claim status monitoring', 'Denial and underpayment investigation', 'A/R prioritization and service-level reporting'],
  },
  'pediatrics': {
    heading: 'Pediatric Medical Billing And RCM Support',
    description: 'Support pediatric practices with clear eligibility, claim and follow-up workflows for preventive, acute and ongoing patient care.',
    pressure: ['Coverage and subscriber information accuracy', 'Preventive and problem-oriented visit distinctions', 'Referral and payer-specific requirements', 'Denial and family balance follow-through'],
    coordinate: ['Patient and subscriber validation', 'Eligibility and benefit review', 'Claim preparation and rejection resolution', 'Payer follow-up and denial work queues', 'A/R and operational reporting'],
  },
  'orthopedics': {
    heading: 'Orthopedic Medical Billing And Revenue Cycle Management',
    description: 'Connect orthopedic billing, payer follow-up and denial workflows across evaluation, procedure and ongoing care activity.',
    pressure: ['Procedure and service-specific claim requirements', 'Authorization and referral dependencies', 'Documentation and coding coordination', 'A/R and underpayment follow-up'],
    coordinate: ['Eligibility and authorization checks', 'Charge and claim workflow coordination', 'Rejection correction and status monitoring', 'Denial and underpayment investigation', 'A/R prioritization and reporting'],
  },
  'vascular-surgery': {
    heading: 'Vascular Surgery Billing And Revenue Cycle Support',
    description: 'Organize vascular surgery revenue workflows with attention to procedure-related claim details, payer requirements, authorization dependencies and follow-up.',
    pressure: ['Procedure-specific documentation and claim edits', 'Authorization and medical-necessity requirements', 'Payer status delays and denials', 'High-value A/R tracking and resolution ownership'],
    coordinate: ['Eligibility and authorization checkpoints', 'Charge and claim review coordination', 'Payer follow-up and correction routing', 'Denial and underpayment research', 'A/R aging and operational reporting'],
  },
  'cardiovascular': {
    heading: 'Cardiovascular Billing And Revenue Cycle Support',
    description: 'Coordinate cardiovascular service billing and payer workflows with clear ownership across claims, denials, A/R and reporting.',
    pressure: ['Service-specific claim requirements', 'Eligibility and authorization dependencies', 'Payer edits and documentation follow-up', 'Payment variance and aging account visibility'],
    coordinate: ['Coverage and benefit verification', 'Claim preparation and submission coordination', 'Rejection and denial follow-up', 'Payment reconciliation and A/R recovery', 'Performance reporting and process review'],
  },
  'chiropractic': {
    heading: 'Chiropractic Billing And Practice Revenue Cycle Support',
    description: 'Support chiropractic practices with organized eligibility, visit-limit, claim and payment workflows for ongoing patient services.',
    pressure: ['Plan-specific visit and benefit limitations', 'Coverage and patient responsibility accuracy', 'Recurring claim edits and denials', 'A/R follow-up and payment reconciliation'],
    coordinate: ['Eligibility and benefit checks', 'Visit and plan-limit tracking support', 'Claim submission and correction coordination', 'Denial and payer follow-up', 'A/R and practice reporting'],
  },
  'urgent-care': {
    heading: 'Urgent Care Medical Billing And Revenue Cycle Support',
    description: 'Keep urgent care billing moving with practical workflows for fast-paced registration, coverage checks, claims and payer follow-up.',
    pressure: ['High-volume patient intake and demographic accuracy', 'Coverage checks under time pressure', 'Claim edits across varied encounter types', 'Timely follow-up and revenue visibility'],
    coordinate: ['Registration and insurance validation', 'Eligibility and benefit review', 'Claim submission and rejection correction', 'Payer follow-up, denials and payment posting', 'Location and payer-level reporting'],
  },
  'pulmonologist': {
    heading: 'Pulmonology Medical Billing And Revenue Cycle Support',
    description: 'Support pulmonology practices with organized revenue-cycle workflows across respiratory evaluations, diagnostic testing, chronic disease management and procedure-related services.',
    pressure: ['Documentation and coding detail across respiratory services and testing', 'Authorization and medical-necessity requirements for diagnostic procedures', 'Payer edits and claim follow-up across recurring patient care', 'Underpayments, denials and aging balances requiring timely attention'],
    coordinate: ['Eligibility, referral and authorization checkpoints', 'Charge and claim workflow review for office and diagnostic services', 'Payer-specific rejection correction and claim-status monitoring', 'Denial, underpayment and A/R follow-up', 'Reporting across providers, service types and payer performance'],
  },
  'gastroenterologist': {
    heading: 'Gastroenterology Medical Billing And Revenue Cycle Support',
    description: 'Coordinate gastroenterology billing operations across office visits, diagnostic services and endoscopic procedures with attention to payer rules, authorization and claim detail.',
    pressure: ['Procedure documentation and coding dependencies', 'Prior authorization and medical-necessity requirements', 'Payer-specific edits involving procedures, modifiers and place of service', 'Denials, payment variances and high-value A/R follow-up'],
    coordinate: ['Eligibility, referral and authorization verification', 'Charge review and claim preparation coordination for office and procedure services', 'Claim edits, rejection correction and payer-status tracking', 'Denial research, appeal coordination and underpayment review', 'A/R aging and service-level revenue reporting'],
  },
  'interventional-radiologist': {
    heading: 'Interventional Radiology Billing And Revenue Cycle Support',
    description: 'Help interventional radiology practices organize complex procedure-related billing workflows, documentation dependencies, authorization checkpoints and payer follow-through.',
    pressure: ['Procedure-specific documentation and coding requirements', 'Medical-necessity review and prior authorization dependencies', 'Payer edits across procedure, imaging and place-of-service details', 'High-value claims, denials and payment variance follow-up'],
    coordinate: ['Eligibility and authorization checkpoints before scheduled procedures', 'Charge and claim review coordination for interventional services', 'Payer-specific edits, rejection correction and status monitoring', 'Denial and underpayment investigation with escalation tracking', 'A/R prioritization and reporting by procedure, payer and provider'],
  },
};

function SpecialtyIcon({ src }) {
  return <img src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />;
}

export default function SpecialtyDetail() {
  const { slug } = useParams();
  const specialty = homeSpecialties.find(([, , itemSlug]) => itemSlug === slug);
  const page = pages[slug];
  if (!specialty || !page) return <Navigate to="/specialties" replace />;

  const [name, iconSrc] = specialty;
  const title = `${name} Medical Billing & Revenue Cycle Support | GPA Consultancy`;
  const pageDescription = page.description;
  const faqs = sharedFaqs(name);

  return (
    <>
      <InnerSEO title={title} description={pageDescription} pathname={`/specialties/${slug}`} pageName={`${name} Medical Billing Support`} type="Service" serviceType={`${name} medical billing and revenue-cycle support`} faqItems={faqs} />
      <section className="specialty-live-hero">
        <div className="specialty-live-orbit" aria-hidden="true" />
        <div className="container specialty-live-hero-grid">
          <Reveal className="specialty-live-copy">
            <span className="eyebrow eyebrow-light">SPECIALTY BILLING &amp; REVENUE CYCLE SUPPORT</span>
            <h1>{page.heading}</h1>
            <p>{page.description}</p>
            <div className="specialty-live-actions">
              <button className="btn btn-primary" type="button" onClick={openAssessment}>Request a Free Assessment <ArrowUpRight size={17} /></button>
              <Link className="specialty-live-explore" to="/specialties">Explore all specialties <ArrowUpRight size={16} /></Link>
            </div>
            <div className="specialty-live-proof">
              <span><CheckCircle2 size={13} /> Specialty-aware workflows</span>
              <span><CheckCircle2 size={13} /> Clear follow-through</span>
              <span><CheckCircle2 size={13} /> Reporting visibility</span>
            </div>
          </Reveal>
          <Reveal className="specialty-live-panel" delay={100}>
            <div className="specialty-live-icon"><SpecialtyIcon src={iconSrc} /></div>
            <span className="specialty-live-brand">GPA CONSULTANCY</span>
            <h2>{name}</h2>
            <p>Connected billing operations, practical follow-up and clearer revenue-cycle visibility.</p>
            <div className="specialty-live-progress"><i /><i /><i /></div>
          </Reveal>
        </div>
      </section>

      <section className="specialty-live-considerations section">
        <div className="container">
          <Reveal className="specialty-live-heading">
            <span className="eyebrow">PRACTICE-SPECIFIC CONSIDERATIONS</span>
            <h2>Revenue-Cycle Workflows Shaped Around {name} Operations.</h2>
            <p>Every practice has its own service mix, payer requirements and team handoffs. GPA reviews those realities and helps organize work around defined processes and visible next actions.</p>
          </Reveal>
          <div className="specialty-live-consideration-grid">
            <Reveal className="specialty-live-list-card">
              <span className="specialty-live-small-icon"><ShieldCheck size={17} /></span>
              <h3>Common Workflow Pressure Points</h3>
              <ul>{page.pressure.map((item) => <li key={item}><CheckCircle2 size={13} />{item}</li>)}</ul>
            </Reveal>
            <Reveal className="specialty-live-list-card" delay={80}>
              <span className="specialty-live-small-icon"><ClipboardCheck size={17} /></span>
              <h3>Areas GPA Can Help Coordinate</h3>
              <ul>{page.coordinate.map((item) => <li key={item}><CheckCircle2 size={13} />{item}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="specialty-live-method section">
        <div className="container">
          <Reveal className="specialty-live-heading">
            <span className="eyebrow eyebrow-light">HOW WE WORK</span>
            <h2>A Clear Operating Approach,<br />From Review To Follow-Through.</h2>
            <p>Scope and responsibilities are confirmed with your team before workflows are put into motion.</p>
          </Reveal>
          <div className="specialty-live-steps">
            {sharedSteps.map(([number, heading, text]) => (
              <Reveal className="specialty-live-step" key={number}>
                <span>{number}</span><h3>{heading}</h3><p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="specialty-live-connected section">
        <div className="container specialty-live-connected-grid">
          <Reveal className="specialty-live-connected-copy">
            <span className="eyebrow">CONNECTED RCM SUPPORT</span>
            <h2>One Specialty-Aware Workflow Across The Revenue Cycle.</h2>
            <p>Depending on your scope, GPA can connect this specialty’s operating needs with patient registration, eligibility and benefits, claims submission, prior authorization, payment posting, denial management, A/R follow-up and reporting.</p>
            <div className="specialty-live-tags">
              <Link to="/services/medical-billing">Medical Billing <ArrowUpRight size={13} /></Link>
              <Link to="/services/revenue-cycle-management">Revenue Cycle Management <ArrowUpRight size={13} /></Link>
              <Link to="/services/denial-management">Denial Management <ArrowUpRight size={13} /></Link>
            </div>
          </Reveal>
          <Reveal className="specialty-live-discuss">
            <span className="specialty-live-small-icon"><TrendingUp size={17} /></span>
            <h3>Discuss Your {name} Workflow With GPA.</h3>
            <p>Share your current setup and the operational priorities you want to address.</p>
            <button className="btn btn-primary" type="button" onClick={openAssessment}>Request a Free Assessment <ArrowUpRight size={15} /></button>
          </Reveal>
        </div>
      </section>

      <section className="specialty-live-faq section">
        <div className="container">
          <Reveal className="specialty-live-heading">
            <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2>{name} Billing Questions</h2>
          </Reveal>
          <div className="specialty-live-faq-grid">
            {faqs.map(([question, answer]) => (
              <Reveal className="specialty-live-faq-card" key={question}>
                <h3>{question}</h3><p>{answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
