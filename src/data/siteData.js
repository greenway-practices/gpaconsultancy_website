import { Activity, Baby, BarChart3, BadgeCheck, Bone, Brain, BrainCircuit, Building2, CalendarCheck2, ClipboardCheck, CircleDollarSign, FileCheck2, FileText, Footprints, HandHelping, HeartPulse, Hospital, Megaphone, MessageCircle, PersonStanding, ScanFace, ShieldCheck, Stethoscope, Target, Users, UserRoundCheck, WalletCards, Zap } from 'lucide-react';

export const contact = {
  phone: '(856) 617-1923',
  tel: '+18566171923',
  email: 'info@gpaconsultancy.com',
  us: '1980 Post Oak Blvd. Suite 1500, Houston, TX, United States',
  pk: 'Suite #203, Tariq Center Building, Tariq Road, PECHS Block #02, Karachi, Sindh, 75600, Pakistan',
};

export const socials = [
  ['Facebook','https://www.facebook.com/gpaconsultancy/'],
  ['Instagram','https://www.instagram.com/gpaconsultancy/'],
  ['LinkedIn','https://www.linkedin.com/company/greenway-practice-analytics/'],
  ['X','https://x.com/gpaconsultancy'],
];

export const services = [
 {slug:'revenue-cycle-management',title:'Revenue Cycle Management',icon:CircleDollarSign,desc:'End-to-end RCM built around visibility, accountability and measurable follow-through.',items:['Patient registration and demographic accuracy','Eligibility and benefits','Authorization workflows','Charge/coding workflow support','Claims submission','Payment posting','Denial management','A/R recovery','Performance reporting']},
 {slug:'medical-billing',title:'Medical Billing',icon:FileText,desc:'Medical billing that follows every claim through the revenue cycle.',items:['Charge and encounter review','ICD-10/CPT/HCPCS workflow support','Payer-specific claim preparation','Electronic submission','Claim-status monitoring','Corrected claims','Payment posting coordination','Denial and A/R escalation']},
 {slug:'provider-credentialing',title:'Provider Credentialing',icon:BadgeCheck,desc:'Keep your providers enrolled, contracted and ready to bill.',items:['NPI registration and updates','CAQH maintenance and attestation support','PECOS/Medicare enrollment support','Medicaid enrollment','Commercial payer enrollment','Contracting coordination','Recredentialing/revalidation tracking','EFT/ERA setup support','Provider demographic updates','Application follow-up']},
 {slug:'patient-registration',title:'Patient Registration & Demographics',icon:ClipboardCheck,desc:'Start the revenue cycle with accurate patient information.',items:['Demographic entry','Insurance information capture','Subscriber validation','Provider/location association','Data-quality checks','Duplicate prevention','Correction workflows','Registration standards']},
 {slug:'claims-submission',title:'Claims Submission',icon:FileCheck2,desc:'Cleaner claims. Fewer avoidable interruptions.',items:['Claim scrubbing','Payer-specific edits','Modifier/coding review coordination','Place-of-service validation','Timely-filing monitoring','Rejection correction','Corrected claims','Claim-status tracking']},
 {slug:'eligibility-benefits',title:'Eligibility & Benefits',icon:ShieldCheck,desc:'Know coverage before the encounter becomes a billing problem.',items:['Active coverage','Plan/payer details','Copay/coinsurance','Deductible and out-of-pocket status','Referral requirements','Authorization requirements','Service-specific benefit details where available']},
 {slug:'prior-authorization',title:'Prior Authorization',icon:CalendarCheck2,desc:'Keep required authorizations from becoming preventable revenue delays.',items:['Authorization requirement checks','Documentation collection','Payer submission','Status follow-up','Expiration tracking','Renewal workflows','Authorization documentation']},
 {slug:'ar-follow-up',title:'A/R Follow-Up',icon:Target,desc:'Turn aging accounts into active recovery opportunities.',items:['A/R aging segmentation','High-dollar prioritization','Payer status checks','Non-payment/underpayment investigation','Appeal/corrected-claim routing','Timely-filing monitoring','Escalation tracking','Resolution documentation']},
 {slug:'denial-management',title:'Denial Management',icon:Zap,desc:'Resolve denials — and learn why they happened.',items:['Denial categorization','CARC/RARC review support','Documentation coordination','Corrected claims','Appeal preparation','Payer follow-up','Root-cause analysis','Trend reporting','Prevention recommendations']},
 {slug:'payment-posting',title:'Payment Posting',icon:WalletCards,desc:'Know what was paid, adjusted and still needs action.',items:['ERA/EOB posting','Payment and adjustment reconciliation','Contractual adjustment review','Underpayment identification','Unapplied payment workflows','Patient responsibility routing','Exception tracking','Reconciliation reporting']},
 {slug:'reporting-analytics',title:'Reporting & Analytics',icon:BarChart3,desc:'Turn billing activity into decisions you can act on.',items:['Charges','Payments','Adjustments','Net collections','Days in A/R','A/R aging','Denial rate','Clean-claim rate','Payer mix','Underpayment trends','Outstanding high-value claims']},
 {slug:'virtual-billing-assistance',title:'Virtual Billing Assistance',icon:Users,desc:'Extend your team without adding another full-time operational layer.',items:['Charge entry','Eligibility/verification','Claims follow-up','A/R work queues','Denial research','Payment posting support','Credentialing administration','Reporting preparation','Administrative data entry']},
 {slug:'remote-patient-monitoring',title:'Remote Patient Monitoring',icon:HeartPulse,desc:'Operational support for remote patient monitoring programs.',items:['Eligibility review','Workflow documentation','Billing coordination','Patient enrollment administration','Documentation readiness checks','Claims tracking','Denial follow-up','Reporting support']},
 {slug:'additional-services',title:'Additional Services',icon:Building2,desc:'Additional operational support for growing practices.',items:['Practice operations support','Business process documentation','Administrative staffing support','Workflow optimization','Payer administration','Practice launch support','Business/entity administration coordination where applicable']},
 {slug:'dental-billing',title:'Dental Billing',icon:Stethoscope,desc:'Dental billing built around clean claims, follow-up and clear reporting.',items:['Dental eligibility/benefits','Claim submission','Claim follow-up','Payment posting','Denial management','A/R recovery','Patient balance workflow','Performance reporting']},
 {slug:'healthcare-marketing',title:'Healthcare Marketing',icon:Megaphone,desc:'Build visibility that supports practice growth.',items:['Healthcare website strategy','Brand positioning','Local SEO','Content strategy','Paid campaigns','Social strategy','Conversion landing pages','Reputation support','Analytics']},
];

export const homeSpecialties = [
  ['Primary Care', '/images/specialty-icons/specialty-01.webp', 'primary-care'],
  ['Internal Medicine', '/images/specialty-icons/specialty-02.webp', 'internal-medicine'],
  ['Family Medicine', '/images/specialty-icons/specialty-03.webp', 'family-medicine'],
  ['Behavioral Health & Psychiatry', '/images/specialty-icons/specialty-04.webp', 'behavioral-health-and-psychiatry'],
  ['Mental Health Therapy', '/images/specialty-icons/specialty-05.webp', 'mental-health-therapy'],
  ['Cardiology', '/images/specialty-icons/specialty-06.webp', 'cardiology'],
  ['Pediatrics', '/images/specialty-icons/specialty-07.webp', 'pediatrics'],
  ['Orthopedics', '/images/specialty-icons/specialty-12.webp', 'orthopedics'],
  ['Vascular Surgery', '/images/specialty-icons/specialty-13.webp', 'vascular-surgery'],
  ['Cardiovascular', '/images/specialty-icons/specialty-14.webp', 'cardiovascular'],
  ['Chiropractic', '/images/specialty-icons/specialty-15.webp', 'chiropractic'],
  ['Urgent Care', '/images/specialty-icons/specialty-16.webp', 'urgent-care'],
  ['Pulmonologist', '/images/specialty-icons/pulmonologist.svg', 'pulmonologist'],
  ['Gastroenterologist', '/images/specialty-icons/gastroenterologist.svg', 'gastroenterologist'],
  ['Interventional Radiologist', '/images/specialty-icons/interventional-radiologist.svg', 'interventional-radiologist'],
];

// Shared specialty directory used by the homepage, specialty index and footer.
export const specialties = homeSpecialties.map(([name, icon, slug]) => [name, icon, slug]);

export const process = [['Assess','Identify revenue-cycle gaps.'],['Design','Build workflows around specialty, payer mix and systems.'],['Execute','Manage billing, follow-up, denials, posting and credentialing.'],['Improve','Use reporting and root-cause analysis to strengthen performance.']];

export const faqs = [
 ['What does GPA Consultancy support?','GPA supports medical billing, revenue cycle management, credentialing, eligibility and benefits, claims, prior authorization, A/R, denial management, payment posting, reporting and selected practice-growth services.'],
 ['Can GPA support a specialty-specific workflow?','Yes. GPA positions its workflows around specialty, payer mix and existing systems so the operating model can fit the practice rather than forcing a generic process.'],
 ['Do you offer credentialing support?','Yes. Credentialing support includes NPI updates, CAQH maintenance, Medicare/PECOS support, Medicaid and commercial payer enrollment, contracting coordination and recredentialing tracking.'],
 ['Can you help with aging A/R and denials?','Yes. A/R follow-up includes aging segmentation, prioritization, payer status checks, investigation and escalation. Denial management includes categorization, appeal preparation, payer follow-up and root-cause analysis.'],
 ['Do you support reporting and analytics?','Yes. Reporting can cover charges, payments, adjustments, net collections, days in A/R, aging, denial rate, clean-claim rate, payer mix and other operational indicators.'],
 ['How do I start?','Request a free revenue cycle assessment and share your specialty, billing setup and the areas where you want more visibility or support.']
];
