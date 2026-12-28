import { useEffect, useState } from 'react';
import christmasLeftArtwork from '../assets/branding/gpa-christmas-left-exact.webp';
import { openAssessment } from './AssessmentModal';

function GiftIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18v11H3zM2 6h20v4H2zM12 6v15M12 6H7.8C4 6 5 1.8 8 2.2 10.2 2.5 12 6 12 6Zm0 0h4.2c3.8 0 2.8-4.2-.2-3.8C13.8 2.5 12 6 12 6Z"/></svg>;
}
function CheckIcon({ type = 'check' }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{type === 'chart' ? <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></> : <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m8.5 12 2.3 2.3 4.8-5"/></>}</svg>;
}

export default function PromotionPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const forcePreview = new URLSearchParams(window.location.search).get('showChristmasPopup') === '1';
    const timer = window.setTimeout(() => setOpen(true), forcePreview ? 250 : 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) return null;
  const close = () => setOpen(false);
  const startAssessment = () => { close(); window.setTimeout(openAssessment, 180); };

  return (
    <div className="gpa-promo-overlay gpa-christmas-overlay gpa-reference-image-overlay gpa-crisp-christmas-overlay" role="dialog" aria-modal="true" aria-label="GPA Consultancy Christmas promotion">
      <button className="gpa-promo-backdrop" type="button" onClick={close} aria-label="Close promotion" />
      <section className="gpa-crisp-christmas-card">
        <button className="gpa-crisp-close" type="button" onClick={close} aria-label="Close popup">×</button>
        <div className="gpa-crisp-left gpa-crisp-left-exact">
          <img
            className="gpa-crisp-left-artwork"
            src={christmasLeftArtwork}
            alt="Merry Christmas from GPA Consultancy — Pay Less For Medical Billing at 2.39%, limited-time Christmas offer."
          />
        </div>
        <div className="gpa-crisp-right">
          <div className="gpa-crisp-eyebrow"><i/>A CHRISTMAS GIFT FOR YOUR PRACTICE<i/></div>
          <h2>More Value For Your Practice.<br/><strong>More Time For Your Patients.</strong></h2>
          <p className="gpa-crisp-intro">Partner with GPA Consultancy for expert medical billing and revenue-cycle support.</p>
          <div className="gpa-crisp-benefit-card">
            <GiftIcon/>
            <div><b>Complimentary Practice Benefits</b><span>Get a chance to avail up to 5 free payer credentialing services.</span></div>
          </div>
          <ul className="gpa-crisp-list">
            <li><CheckIcon/><b>Free Billing Audit</b></li>
            <li><CheckIcon/><b>Free Practice Audit</b></li>
            <li><CheckIcon type="chart"/><b>Claims, posting &amp; follow-up support</b></li>
          </ul>
          <button className="gpa-crisp-cta" type="button" onClick={startAssessment}>Partner With GPA Consultancy <span>↗</span></button>
          <button className="gpa-crisp-later" type="button" onClick={close}>Maybe later</button>
          <small className="gpa-crisp-terms">*Offer details and eligibility are subject to confirmation by GPA Consultancy.</small>
        </div>
      </section>
    </div>
  );
}
