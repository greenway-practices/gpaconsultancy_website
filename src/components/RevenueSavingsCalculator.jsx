import { useMemo, useState } from 'react';
import { ArrowUpRight, CircleDollarSign, TrendingDown, WalletCards } from 'lucide-react';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const toNumber = (value) => {
  const parsed = Number.parseFloat(String(value).replace(/,/g, ''));
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
};

export default function RevenueSavingsCalculator() {
  const [mode, setMode] = useState('percent');
  const [annualCollections, setAnnualCollections] = useState('');
  // Keep the underlying billing rate canonical as a percentage. The visible
  // input is derived from this value so repeated %/$ toggles never compound.
  const [billingPercent, setBillingPercent] = useState('');
  const [dollarBillingInput, setDollarBillingInput] = useState('');
  const [gpaFee, setGpaFee] = useState('2.99');
  const [extraOverhead, setExtraOverhead] = useState('');
  const [results, setResults] = useState(null);
  const [touched, setTouched] = useState(false);

  const collectionsNumber = toNumber(annualCollections);
  const visibleBillingValue = mode === 'percent'
    ? billingPercent
    : dollarBillingInput;

  const labels = mode === 'percent'
    ? { billing: 'Billing Cost (%)', gpa: 'GPA Consultancy RCM Fee (%)', overhead: 'Extra Overhead ($)' }
    : { billing: 'In-House Billing Cost ($)', gpa: 'GPA Consultancy RCM Fee (%)', overhead: 'Extra Overhead ($)' };

  const previewReady = useMemo(() => collectionsNumber > 0, [collectionsNumber]);

  const calculate = (event) => {
    event.preventDefault();
    setTouched(true);

    const collections = collectionsNumber;
    const billingPct = toNumber(billingPercent);
    const fee = toNumber(gpaFee);
    const overhead = toNumber(extraOverhead);

    const inHouse = collections * (billingPct / 100) + overhead;
    const gpa = collections * (fee / 100);
    setResults({ inHouse, gpa, savings: inHouse - gpa });
  };

  const handleCollectionsChange = (event) => {
    const value = event.target.value;
    setAnnualCollections(value);
    const collections = toNumber(value);
    const pct = toNumber(billingPercent);
    if (mode === 'dollar' && collections > 0 && billingPercent !== '') {
      setDollarBillingInput((collections * pct / 100).toFixed(2).replace(/\.00$/, ''));
    }
  };

  const handleBillingChange = (event) => {
    const value = event.target.value;
    if (mode === 'percent') {
      setBillingPercent(value);
    } else {
      setDollarBillingInput(value);
      const dollars = toNumber(value);
      const collections = collectionsNumber;
      if (collections > 0) {
        setBillingPercent(String(Number(((dollars / collections) * 100).toFixed(4))));
      }
    }
  };

  const switchMode = (nextMode) => {
    if (nextMode === mode) return;

    const collections = collectionsNumber;
    const pct = toNumber(billingPercent);

    if (nextMode === 'dollar') {
      const dollars = collections > 0 ? (collections * pct / 100) : 0;
      setDollarBillingInput(billingPercent === '' ? '' : dollars.toFixed(2).replace(/\.00$/, ''));
    } else {
      // billingPercent is already canonical; restore it exactly rather than
      // converting the already-converted dollar display again.
      setBillingPercent(billingPercent);
    }

    setMode(nextMode);

    if (results) {
      const fee = toNumber(gpaFee);
      const overhead = toNumber(extraOverhead);
      const inHouse = collections * (pct / 100) + overhead;
      const gpa = collections * (fee / 100);
      setResults({ inHouse, gpa, savings: inHouse - gpa });
    }
    setTouched(false);
  };

  const invalidCollections = touched && annualCollections !== '' && Number.parseFloat(String(annualCollections).replace(/,/g, '')) < 0;
  const invalidBilling = touched && visibleBillingValue !== '' && Number.parseFloat(String(visibleBillingValue).replace(/,/g, '')) < 0;
  const invalidGpa = touched && gpaFee !== '' && Number.parseFloat(String(gpaFee).replace(/,/g, '')) < 0;
  const invalidOverhead = touched && extraOverhead !== '' && Number.parseFloat(String(extraOverhead).replace(/,/g, '')) < 0;

  return (
    <section className="section revenue-savings-section" id="revenue-savings-calculator" aria-labelledby="revenue-savings-title" itemScope itemType="https://schema.org/WebApplication">
      <meta itemProp="applicationCategory" content="BusinessApplication" />
      <div className="container revenue-savings-grid">
        <div className="revenue-savings-copy">
          <span className="eyebrow">REVENUE SAVINGS CALCULATOR</span>
          <h2 id="revenue-savings-title" itemProp="name">Discover Your Revenue Savings Potential</h2>
          <p itemProp="description">See how your current billing costs compare with GPA Consultancy's revenue cycle management model and estimate your potential annual savings.</p>
          <ul className="revenue-savings-benefits" aria-label="Calculator benefits">
            <li><span><TrendingDown size={17} /></span><strong>Reduce Billing Costs</strong></li>
            <li><span><CircleDollarSign size={17} /></span><strong>Improve Revenue Efficiency</strong></li>
            <li><span><WalletCards size={17} /></span><strong>Predict Your Potential Savings</strong></li>
          </ul>
        </div>

        <form className="revenue-calculator-card" onSubmit={calculate} noValidate itemProp="featureList" aria-label="GPA Consultancy revenue savings calculator">
          <div className="revenue-calculator-head">
            <div>
              <span className="revenue-calculator-kicker">GPA CONSULTANCY</span>
              <h3>Revenue Savings Calculator</h3>
            </div>
            <div className="revenue-mode-toggle" role="group" aria-label="Calculator mode">
              <button type="button" className={mode === 'percent' ? 'active' : ''} aria-pressed={mode === 'percent'} onClick={() => switchMode('percent')}>Percent (%)</button>
              <button type="button" className={mode === 'dollar' ? 'active' : ''} aria-pressed={mode === 'dollar'} onClick={() => switchMode('dollar')}>Dollar ($)</button>
            </div>
          </div>

          <div className="revenue-calculator-fields">
            <label className={invalidCollections ? 'invalid' : ''}>
              <span>Annual Collections ($)</span>
              <input aria-label="Annual Collections" inputMode="decimal" type="number" min="0" step="0.01" value={annualCollections} onChange={(event) => setAnnualCollections(event.target.value)} placeholder="e.g. 500000" />
            </label>

            <div className="revenue-calculator-row">
              <label className={invalidBilling ? 'invalid' : ''}>
                <span>{labels.billing}</span>
                <input aria-label={labels.billing} inputMode="decimal" type="number" min="0" step="0.01" value={visibleBillingValue} onChange={handleBillingChange} placeholder={mode === 'percent' ? 'e.g. 7.00' : 'e.g. 6000'} />
              </label>
              <label className={invalidGpa ? 'invalid' : ''}>
                <span>{labels.gpa}</span>
                <input aria-label={labels.gpa} inputMode="decimal" type="number" min="0" step="0.01" value={gpaFee} onChange={(event) => setGpaFee(event.target.value)} placeholder="2.99" />
              </label>
            </div>

            <label className={invalidOverhead ? 'invalid' : ''}>
              <span>{labels.overhead}</span>
              <input aria-label="Extra Overhead" inputMode="decimal" type="number" min="0" step="0.01" value={extraOverhead} onChange={(event) => setExtraOverhead(event.target.value)} placeholder="e.g. 12000" />
            </label>
          </div>

          <button className="revenue-calculate-btn" type="submit">Calculate Your Savings <ArrowUpRight size={18} /></button>

          <div className={`revenue-results ${results ? 'is-visible' : ''}`} aria-live="polite">
            {results ? (
              <>
                <div className="revenue-result-row"><span>In-House Billing Cost</span><strong>{currency.format(results.inHouse)}</strong></div>
                <div className="revenue-result-row"><span>GPA Consultancy RCM Cost</span><strong>{currency.format(results.gpa)}</strong></div>
                <div className="revenue-result-row revenue-result-savings"><span>Estimated Annual Savings</span><strong>{currency.format(results.savings)}</strong></div>
              </>
            ) : (
              <div className="revenue-results-placeholder"><span>Enter your practice figures</span><small>{previewReady ? 'Calculate to see your estimated annual savings.' : 'Your results will appear here after calculation.'}</small></div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
