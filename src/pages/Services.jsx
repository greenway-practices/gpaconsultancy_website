import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import InnerSEO from '../components/InnerSEO';
import SectionHeading from '../components/SectionHeading';
import { services } from '../data/siteData';
import { openAssessment } from '../components/AssessmentModal';

export default function Services() {
  return (
    <>
      <InnerSEO
        title="Healthcare Revenue Cycle Solutions & Services | GPA Consultancy"
        description="Explore GPA Consultancy services across medical billing, revenue cycle management, credentialing, eligibility, claims, prior authorization, A/R, denials and reporting."
        pathname="/services"
        pageName="GPA Solutions & Services"
      />
      <section className="services-index-hero">
        <div className="container services-index-hero-grid">
          <div>
            <span className="eyebrow">GPA SOLUTIONS</span>
            <h1>One connected revenue cycle. The support your practice needs.</h1>
            <p>Explore coordinated healthcare operations and revenue-cycle support, from front-end accuracy through billing, payer follow-up and reporting.</p>
            <div className="services-index-actions">
              <button className="btn btn-primary" type="button" onClick={openAssessment}>Request a Free Assessment <ArrowUpRight size={18}/></button>
              <a className="text-link" href="#gpa-services">Explore Services <ArrowUpRight size={16}/></a>
            </div>
          </div>
          <aside className="services-index-panel">
            <span className="eyebrow">CONNECTED OPERATING MODEL</span>
            <h2>From the first patient detail to the final payer follow-up.</h2>
            <ol>
              <li><b>01</b><span>Front-end accuracy</span></li>
              <li><b>02</b><span>Billing and claims</span></li>
              <li><b>03</b><span>A/R and denials</span></li>
              <li><b>04</b><span>Reporting and improvement</span></li>
            </ol>
          </aside>
        </div>
      </section>
      <section className="section" id="gpa-services">
        <div className="container">
          <SectionHeading eyebrow="EXPLORE GPA SERVICES" title="A broader view of the work behind your revenue cycle." text="Choose the area where your practice needs support. Each service is designed to fit into a connected operating workflow." />
          <div className="services-index-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.slug} delay={index * 25}>
                  <Link className="services-index-card" to={`/services/${service.slug}`}>
                    <span className="services-index-icon"><Icon size={22}/></span>
                    <span className="services-index-copy"><small>GPA SOLUTION · {String(index + 1).padStart(2, '0')}</small><b>{service.title}</b><span>{service.desc}</span></span>
                    <ArrowUpRight className="services-index-arrow" size={19}/>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
