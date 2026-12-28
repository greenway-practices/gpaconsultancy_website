import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { submitGPAForm } from '../utils/formSubmit';

export const openAssessment = () => {
  window.dispatchEvent(new CustomEvent('gpa:open-assessment'));
};

export default function AssessmentModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const handleOpen = () => {
      setSubmitted(false);
      setError('');
      setOpen(true);
      document.body.classList.add('assessment-modal-open');
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('gpa:open-assessment', handleOpen);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('gpa:open-assessment', handleOpen);
      window.removeEventListener('keydown', handleKey);
      document.body.classList.remove('assessment-modal-open');
    };
  }, []);

  useEffect(() => {
    if (!open) document.body.classList.remove('assessment-modal-open');
    else document.body.classList.add('assessment-modal-open');
    return () => document.body.classList.remove('assessment-modal-open');
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setSending(true);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await submitGPAForm('Free Revenue Cycle Assessment', data);
      form.reset();
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="assessment-modal" role="dialog" aria-modal="true" aria-labelledby="assessment-modal-title">
      <button className="assessment-modal-backdrop" type="button" onClick={close} aria-label="Close assessment form" />
      <div className="assessment-modal-card">
        <div className="assessment-modal-scroll">
        <button className="assessment-modal-close" type="button" onClick={close} aria-label="Close"><X size={20} /></button>
        {!submitted ? (
          <>
            <div className="assessment-modal-header">
              <span className="eyebrow">Free Revenue Cycle Assessment</span>
              <h2 id="assessment-modal-title">Let’s Find The Gaps In Your Revenue Cycle.</h2>
              <p>Share a few practice details and the GPA team can review where billing, A/R, claims or front-end workflows may need attention.</p>
            </div>
            <form className="assessment-modal-form" onSubmit={submit}>
              <label>Full Name<input required name="name" placeholder="Your full name" /></label>
              <label>Practice Name<input required name="practice" placeholder="Practice name" /></label>
              <label>Email Address<input required type="email" name="email" placeholder="you@practice.com" /></label>
              <label>Phone Number<input required name="phone" placeholder="(000) 000-0000" /></label>
              <label>Specialty<select required name="specialty" defaultValue=""><option value="" disabled>Select specialty</option><option>Primary Care</option><option>Cardiology</option><option>Behavioral Health & Psychiatry</option><option>Pulmonologist</option><option>Gastroenterologist</option><option>Interventional Radiologist</option><option>Dental</option><option>Other</option></select></label>
              <label>Monthly Collections<select name="monthlyCollections" defaultValue=""><option value="">Select range</option><option>Under $50K</option><option>$50K–$100K</option><option>$100K–$250K</option><option>$250K+</option></select></label>
              <label className="full-field">How Can We Help?<textarea name="message" rows="4" placeholder="Tell us what you would like us to review..." /></label>
              <button className="btn btn-primary assessment-modal-submit" type="submit" disabled={sending}>{sending ? 'Sending…' : <>Request Free Assessment <ArrowUpRight size={18} /></>}</button>{error && <div className="form-error" role="alert">{error}</div>}
            </form>
          </>
        ) : (
          <div className="assessment-success">
            <span className="assessment-success-icon"><CheckCircle2 size={34} /></span>
            <span className="eyebrow">Request Received</span>
            <h2>Thanks — We’ll Be In Touch.</h2>
            <p>Your assessment request has been captured. A GPA Consultancy team member can follow up with the next steps.</p>
            <button className="btn btn-primary" type="button" onClick={close}>Close</button>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
