import React, { useState } from 'react';
import {
  ShieldCheck,
  Activity,
  FileCheck2,
  CreditCard,
  PhoneCall,
  Calendar,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  Download,
  X,
  Briefcase,
  GraduationCap,
  Award,
  Sparkles,
  Clock,
  Layers,
  Search,
  Check,
  Building2,
  Stethoscope,
  Pill,
  HeartHandshake,
  Users
} from 'lucide-react';

// ==========================================
// PAMELA CAPIA — PERSONAL CONFIG & LINKS
// ==========================================
const PROFILE = {
  fullName: 'Pamela Capia',
  initials: 'PC',
  handle: 'pamela.rcm',
  title: 'Senior Medical Virtual Assistant & RCM Billing Specialist',
  location: 'Leyte / Central Visayas, Philippines (US Shift Ready)',
  email: 'pamelacapia@gmail.com',
  phone: '+63 926 322 3580',
  phoneRaw: '+639263223580',
  portraitSrc: '/pamela-portrait.png', // Place her updated emerald-backdrop portrait inside /public/pamela-portrait.png
  web3FormsKey: 'REPLACE_WITH_PAMELA_WEB3FORMS_KEY', // Get free key at web3forms.com using pamelacapia@gmail.com
  zoomLink: 'https://zoom.us/j/REPLACE_WITH_HER_MEETING_ID',
  zoomId: 'REPLACE WITH HER MEETING ID'
};

// ==========================================
// DATA: MARQUEE PAYERS, EHR & RCM PLATFORMS
// ==========================================
const MARQUEE_ITEMS = [
  'ECLINICALWORKS (ECW)',
  'AVAILITY ESSENTIALS',
  'EVERNORTH HEALTH',
  'NAVINET PORTAL',
  'PAYSPAN ERA/EFT',
  'RETOOL WORKFLOWS',
  'APERO HEALTH',
  'TALKDESK CLOUD',
  'OPTUM / UHC',
  'PRIOR AUTHORIZATION',
  'PHARMACY BENEFIT & PBM',
  'NDIS QUALITY & SAFEGUARDS'
];

// ==========================================
// DATA: 5 HEALTHCARE LINES OF BUSINESS
// ==========================================
const LOB_DATA = [
  {
    id: 'medical-billing',
    label: 'Medical Billing & Claims',
    icon: FileCheck2,
    badge: 'Clean Claim Rate 98.4%',
    summary:
      'End-to-end CMS-1500 claim scrubbing, electronic submission, eligibility verification, and payer follow-up inside eClinicalWorks and clearinghouse portals.',
    workflows: [
      'Real-time insurance eligibility & active benefits verification via Availity & NaviNet',
      'Clean claim submission & modifier validation in eClinicalWorks (eCW)',
      'Proactive claim status tracking & aged A/R follow-up with commercial & federal payers',
      'Patient demographic updates & policy coordination of benefits (COB)'
    ],
    tools: ['eClinicalWorks', 'Availity', 'NaviNet', 'Apero']
  },
  {
    id: 'prior-auth',
    label: 'Prior Authorization & Pre-Cert',
    icon: ShieldCheck,
    badge: 'Zero-Delay Approvals',
    summary:
      'Initiating, documenting, and tracking medical and pharmacy pre-certifications directly with health plans, physicians, and specialty pharmacies.',
    workflows: [
      'Inbound & outbound prior authorization intake via phone, email, eFax, and payer portals',
      'Clinical documentation coordination between ordering providers and insurance medical directors',
      'Pre-certification status escalation to prevent scheduled procedure or medication delays',
      'Member & clinic notification upon authorization approval or peer-to-peer review'
    ],
    tools: ['Evernorth', 'Availity', 'eFax', 'Retool']
  },
  {
    id: 'denials-posting',
    label: 'Denial Disputes & Payment Posting',
    icon: CreditCard,
    badge: 'CARC/RARC Resolution',
    summary:
      'Root-cause denial analysis, formal payer appeals, and accurate ERA/EOB payment posting and reconciliation via Payspan.',
    workflows: [
      'Denial categorization by CARC/RARC codes (eligibility, medical necessity, timely filing)',
      'Structured claim disputes, corrected claim resubmissions, and appeal packet tracking',
      'ERA/EFT reconciliation and line-item payment posting via Payspan',
      'Contractual adjustment verification & patient balance reconciliation'
    ],
    tools: ['Payspan', 'eClinicalWorks', 'Availity', 'Microsoft Excel']
  },
  {
    id: 'pharmacy-pbm',
    label: 'Pharmacy Help Desk & PBM',
    icon: Pill,
    badge: 'Optum PBM Background',
    summary:
      'Specialized support for pharmacists, prescribing doctors, and members on home delivery medications, formulary coverage, and claim adjudication.',
    workflows: [
      'Live pharmacist & prescriber support for real-time pharmacy claim adjudication overrides',
      'Home delivery medication order processing, refill coordination, and PA checks',
      'Formulary tier verification, copay breakdown, and coverage determination guidance',
      'Open enrollment benefits education & member premium payment assistance'
    ],
    tools: ['Optum Rx Systems', 'Evernorth', 'Talkdesk', 'Webex']
  },
  {
    id: 'training-ndis',
    label: 'RCM Training & NDIS Support',
    icon: HeartHandshake,
    badge: 'Certified Trainer & NDIS',
    summary:
      'Former Optum Training Team facilitator for new-hire agents and supervisors, plus certified NDIS Worker Induction & Effective Communication specialist.',
    workflows: [
      'Structured onboarding & special coaching classes for healthcare CSRs and team leads',
      'SOP documentation, QA call calibration, and workflow optimization in Retool',
      'NDIS participant communication support aligned with Quality & Safeguards standards',
      'Omnichannel patient coordination across Talkdesk, Zoom, Teams, Slack, and Textline'
    ],
    tools: ['Talkdesk', 'Retool', 'Textline', 'Microsoft Teams / Slack']
  }
];

// ==========================================
// DATA: INTERACTIVE CARC DENIAL SIMULATOR
// ==========================================
const CARC_SCENARIOS = [
  {
    code: 'CO-197',
    title: 'Precertification / Authorization Absent',
    payer: 'Commercial / Evernorth',
    rootCause:
      'Procedure or specialty medication billed without an approved pre-certification number on file.',
    pamelaAction:
      'Cross-check portal authorization log in Availity/Evernorth, attach approved auth reference ID or retro-auth clinical notes, and submit corrected claim dispute.',
    turnaround: '24–48 Hours'
  },
  {
    code: 'CO-27',
    title: 'Expenses Incurred After Coverage Terminated',
    payer: 'UHC / Optum Health Plan',
    rootCause:
      'Patient policy lapsed or employer group switched plans prior to Date of Service (DOS).',
    pamelaAction:
      'Verify retroactive eligibility or secondary active policy via NaviNet, update patient insurance profile in eClinicalWorks, and re-route claim to active payer.',
    turnaround: 'Same-Day Verification'
  },
  {
    code: 'CO-16',
    title: 'Claim Lacks Information / Submission Error',
    payer: 'Multi-Payer / Payspan ERA',
    rootCause:
      'Missing referring provider NPI, taxonomy code, or incomplete coordination of benefits (COB) indicator.',
    pamelaAction:
      'Audit CMS-1500 loop fields inside eClinicalWorks, append missing provider/COB data, and transmit clean corrected claim electronically.',
    turnaround: 'Under 24 Hours'
  },
  {
    code: 'PR-1 / CO-45',
    title: 'Deductible & Contractual Fee Schedule Variance',
    payer: 'Payspan / Commercial EOB',
    rootCause:
      'ERA payment posted with unexpected patient deductible split or underpayment below contracted rate.',
    pamelaAction:
      'Reconcile Payspan remittance advice against payer fee schedule, post contractual write-off accurately, and flag underpaid lines for payer adjustment.',
    turnaround: '48 Hours'
  }
];

// ==========================================
// DATA: LIVE ERA / PAYMENT POSTING LEDGER
// ==========================================
const POSTING_LEDGER = [
  {
    claimId: 'CLM-88412',
    payer: 'Optum / UHC',
    ehr: 'eClinicalWorks',
    billed: '$480.00',
    allowed: '$365.00',
    paid: '$325.00',
    status: 'Posted via Payspan'
  },
  {
    claimId: 'CLM-88419',
    payer: 'Evernorth Health',
    ehr: 'Availity EDI',
    billed: '$1,150.00',
    allowed: '$920.00',
    paid: '$920.00',
    status: 'Pre-Cert Matched'
  },
  {
    claimId: 'CLM-88427',
    payer: 'BCBS / NaviNet',
    ehr: 'eClinicalWorks',
    billed: '$310.00',
    allowed: '$245.00',
    paid: '$210.00',
    status: 'CO-45 Adjusted'
  },
  {
    claimId: 'CLM-88435',
    payer: 'Aetna Commercial',
    ehr: 'Apero / eCW',
    billed: '$640.00',
    allowed: '$510.00',
    paid: '$510.00',
    status: 'Dispute Won & Paid'
  }
];

// ==========================================
// DATA: EXPERIENCE TIMELINE (FROM RESUME)
// ==========================================
const EXPERIENCE_HISTORY = [
  {
    period: '2022 – May 31, 2026',
    role: 'Medical Billing Specialist',
    company: 'Staffing Solution (US Healthcare)',
    highlights: [
      'Managed end-to-end Prior Authorization inquiries and requests via phone and email, initiating and tracking approvals to prevent care delays.',
      'Verified member insurance eligibility and submitted clean medical claims inside eClinicalWorks and payer portals.',
      'Conducted systematic claim status follow-ups, disputed denied claims, posted received payments, and maintained accurate member profiles.'
    ]
  },
  {
    period: 'October 2015 – November 2021',
    role: 'Pharmacy Help Desk & Member Service Advocate',
    company: 'Optum Global Solution',
    highlights: [
      'Assisted members with Home Delivery medication processing, coverage checks, and prescription fulfillment.',
      'Supported doctors’ offices and members with medical coverage verification, pre-certification workflows, and claim status inquiries.',
      'Partnered directly with pharmacists on real-time claim adjudication and billing troubleshooting.'
    ]
  },
  {
    period: 'August 2018 – November 2021',
    role: 'Internal Training Facilitator',
    company: 'Optum Global Solution',
    highlights: [
      'Selected for the Optum Training Team to lead specialized training classes for both new-hire healthcare agents and team supervisors.',
      'Delivered coaching on Principles of Effective Training Delivery, payer policy compliance, and customer advocacy.'
    ]
  },
  {
    period: 'August 2012 – July 2014',
    role: 'Healthcare Customer Service Representative',
    company: 'Expert Global Solutions',
    highlights: [
      'Answered physician inquiries regarding patient insurance coverage, benefits, and claim adjudication status.',
      'Issued pre-certification decisions and guided members through open enrollment benefits and premium payments.'
    ]
  }
];

export default function App() {
  const [activeLob, setActiveLob] = useState(LOB_DATA[0].id);
  const [activeCarc, setActiveCarc] = useState(CARC_SCENARIOS[0]);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  // Discovery Call Booking State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('09:00');
  const [bookingName, setBookingName] = useState('');
  const [bookingClinic, setBookingClinic] = useState('');

  // Contact Form State
  const [formStatus, setFormStatus] = useState('idle');

  const selectedLob = LOB_DATA.find((item) => item.id === activeLob) || LOB_DATA[0];

  const buildGoogleCalendarUrl = () => {
    const cleanDate = bookingDate ? bookingDate.replace(/-/g, '') : '20261205';
    const startHour = bookingTime.replace(':', '') + '00';
    const endHourNum = String(Number(bookingTime.split(':')[0]) + 1).padStart(2, '0');
    const endHour = `${endHourNum}${bookingTime.split(':')[1]}00`;

    const title = encodeURIComponent(
      `RCM & Medical VA Discovery Call — ${bookingClinic || bookingName || 'Practice Consultation'}`
    );
    const details = encodeURIComponent(
      `Discovery Call with Pamela Capia (Medical Virtual Assistant & RCM Billing Specialist)\n\nMeeting Link: ${PROFILE.zoomLink}\nMeeting ID: ${PROFILE.zoomId}\nDirect Contact: ${PROFILE.phone} | ${PROFILE.email}`
    );

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${cleanDate}T${startHour}/${cleanDate}T${endHour}&details=${details}&add=${encodeURIComponent(
      PROFILE.email
    )}`;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    const formData = new FormData(e.target);
    formData.append('access_key', PROFILE.web3FormsKey);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setFormStatus('success');
        e.target.reset();
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#030A07] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-amber-200">
      {/* CUSTOM MARQUEE KEYFRAMES */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 34s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* =========================================================
          TOP NAVIGATION BAR (FOREST OBSIDIAN, EMERALD & CHAMPAGNE)
         ========================================================= */}
      <header className="sticky top-0 z-40 border-b border-emerald-900/40 bg-[#030A07]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 via-emerald-600 to-amber-500/80 flex items-center justify-center font-bold text-white shadow-lg shadow-emerald-950/60 group-hover:scale-105 transition">
              {PROFILE.initials}
            </div>
            <div>
              <span className="font-bold tracking-tight text-white text-base block leading-none">
                {PROFILE.handle}
              </span>
              <span className="text-[11px] font-mono text-amber-300/90 tracking-wider uppercase">
                US Healthcare RCM & VA
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#workflows" className="hover:text-emerald-400 transition">
              RCM Workflows
            </a>
            <a href="#denial-engine" className="hover:text-emerald-400 transition">
              CARC Engine
            </a>
            <a href="#experience" className="hover:text-emerald-400 transition">
              Experience
            </a>
            <a href="#contact" className="hover:text-emerald-400 transition">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-400/30 bg-emerald-950/40 text-xs font-medium text-amber-200 hover:bg-emerald-900/50 transition cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-amber-300" />
              Resume & Credentials
            </button>
            <button
              onClick={() => setBookingOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white shadow-lg shadow-emerald-950/70 transition cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-200" />
              Book Discovery Call
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================
          HERO SECTION (CLINICAL EMERALD + WARM GOLD ACCENTS)
         ========================================================= */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
        {/* Ambient Emerald & Champagne Glows */}
        <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-emerald-600/15 blur-3xl" />
        <div className="pointer-events-none absolute top-40 right-10 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Executive Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/35 bg-emerald-950/70 text-amber-200 text-xs font-mono shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                AVAILABLE FOR FULL-TIME US HEALTHCARE / RCM ROLES
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                {PROFILE.fullName}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-200 mt-1 text-3xl sm:text-4xl lg:text-5xl">
                  Medical Virtual Assistant & RCM Billing Specialist
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Healthcare revenue cycle and payer-operations specialist with{' '}
                <span className="text-amber-300 font-semibold">
                  14+ years of US health insurance & clinical billing experience
                </span>{' '}
                (since 2012). Proven track record supporting physicians, pharmacists, and patients across{' '}
                <span className="text-white font-medium">
                  Prior Authorizations, Clean Claim Submission, Denial Disputes, Payment Posting, and Pharmacy Benefit Adjudication
                </span>{' '}
                using{' '}
                <span className="text-emerald-300 font-medium">
                  eClinicalWorks, Availity, Evernorth, NaviNet, and Payspan
                </span>
                .
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-xl shadow-emerald-950/80 transition cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-amber-200" />
                  Schedule Interview / Discovery Call
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-amber-400/35 bg-[#07150F] hover:bg-emerald-950/70 text-amber-200 font-semibold text-sm transition cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4 text-amber-300" />
                  View Full CV & 5 Certifications
                </button>
              </div>

              {/* Key Metric Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-900/50 max-w-xl">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-amber-300">14+ Yrs</div>
                  <div className="text-xs text-emerald-300/80 font-mono mt-0.5">
                    US Healthcare & Payer Ops
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-emerald-400">E2E RCM</div>
                  <div className="text-xs text-emerald-300/80 font-mono mt-0.5">
                    Pre-Cert to Payment Posting
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white">Optum</div>
                  <div className="text-xs text-amber-300/85 font-mono mt-0.5">
                    PBM & Agent Trainer Alumni
                  </div>
                </div>
              </div>
            </div>

            {/* Right Framed Studio Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-emerald-500/45 via-teal-500/20 to-amber-300/35 blur-lg" />
                <div className="relative rounded-2xl border border-emerald-700/60 bg-gradient-to-b from-[#0A1D15] to-[#040D09] p-4 shadow-2xl">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-gradient-to-b from-[#0C2E20] to-[#061A11] border border-emerald-800/50 flex items-end justify-center">
                    <img
                      src={PROFILE.portraitSrc}
                      alt="Pamela Capia — Medical Virtual Assistant & RCM Billing Specialist"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Floating Credential Footer inside Frame */}
                  <div className="mt-4 flex items-center justify-between gap-2 px-1">
                    <div>
                      <p className="text-sm font-bold text-white">{PROFILE.fullName}</p>
                      <p className="text-xs text-emerald-400 font-mono">
                        eCW • Availity • Evernorth • Payspan
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-400/15 border border-amber-400/40 text-[11px] font-semibold text-amber-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
                      HIPAA Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEAMLESS PAYER & PORTAL MARQUEE TICKER
         ========================================================= */}
      <div className="relative border-y border-emerald-900/50 bg-[#05120C] py-3.5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#030A07] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#030A07] to-transparent z-10" />
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-8 shrink-0">
              <span className="text-xs font-mono tracking-widest text-slate-300 hover:text-amber-300 transition">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          SECTION 2: 5 HEALTHCARE LINES OF BUSINESS SWITCHER
         ========================================================= */}
      <section id="workflows" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
            CORE REVENUE CYCLE CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            5 Healthcare & Payer Operations Specialties
          </h2>
          <p className="text-slate-400 mt-3 text-sm sm:text-base">
            Select a line of business below to inspect Pamela’s daily clinical billing, prior authorization, and pharmacy support workflows.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {LOB_DATA.map((lob) => {
            const Icon = lob.icon;
            const isActive = lob.id === activeLob;
            return (
              <button
                key={lob.id}
                onClick={() => setActiveLob(lob.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 border-amber-300/60 text-white shadow-lg shadow-emerald-950/70'
                    : 'bg-[#07140E] border-emerald-900/50 text-slate-300 hover:border-emerald-700 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-200' : 'text-emerald-400'}`} />
                {lob.label}
              </button>
            );
          })}
        </div>

        {/* Active LOB Detail Card */}
        <div className="rounded-2xl border border-emerald-800/50 bg-gradient-to-br from-[#081911] to-[#040D09] p-6 sm:p-8 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-emerald-900/40">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-amber-400/15 text-amber-200 border border-amber-400/35 mb-2">
                {selectedLob.badge}
              </span>
              <h3 className="text-2xl font-bold text-white">{selectedLob.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedLob.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-lg bg-[#040D09] border border-emerald-800/60 text-xs font-mono text-emerald-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <p className="text-slate-300 mt-5 text-sm sm:text-base leading-relaxed">
            {selectedLob.summary}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {selectedLob.workflows.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#040D09]/90 border border-emerald-900/40"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: CARC DENIAL RESOLUTION & LIVE PAYMENT POSTING
         ========================================================= */}
      <section
        id="denial-engine"
        className="py-20 border-y border-emerald-900/40 bg-[#05110B]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Interactive CARC Denial Engine */}
          <div>
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
                DENIAL MANAGEMENT & APPEALS
              </span>
              <h2 className="text-3xl font-bold text-white mt-2">
                Interactive CARC / RARC Denial Resolution Playbook
              </h2>
              <p className="text-slate-400 mt-2 text-sm">
                Click any claim adjustment reason code to see how Pamela investigates, resolves, and recovers denied reimbursement.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3">
                {CARC_SCENARIOS.map((item) => {
                  const active = activeCarc.code === item.code;
                  return (
                    <button
                      key={item.code}
                      onClick={() => setActiveCarc(item)}
                      className={`w-full text-left p-4 rounded-xl border transition cursor-pointer ${
                        active
                          ? 'bg-emerald-950/80 border-amber-400/60 shadow-lg shadow-emerald-950/60'
                          : 'bg-[#07160F] border-emerald-900/40 hover:border-emerald-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-amber-300">
                          {item.code}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">
                          {item.payer}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white mt-1">{item.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-emerald-800/60 bg-[#071710] p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-emerald-900/50 pb-4">
                    <div>
                      <span className="text-xs font-mono text-emerald-400">
                        SELECTED DENIAL CODE
                      </span>
                      <h3 className="text-2xl font-bold text-white">
                        {activeCarc.code} — {activeCarc.title}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-xs font-mono text-amber-200">
                      SLA: {activeCarc.turnaround}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Root Cause Identification
                    </h4>
                    <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
                      {activeCarc.rootCause}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-700/40">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-300" />
                      Pamela’s Resolution Protocol
                    </h4>
                    <p className="text-sm text-white mt-2 leading-relaxed">
                      {activeCarc.pamelaAction}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Payment Posting & ERA Table */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
                  REMITTANCE & CASH POSTING
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  Sample ERA / Payspan Reconciliation Ledger
                </h3>
              </div>
              <span className="text-xs font-mono text-amber-200 bg-emerald-950/80 border border-amber-400/35 px-3 py-1.5 rounded-lg">
                100% Line-Item EOB Accuracy
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-emerald-900/50 bg-[#07160F]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-emerald-900/50 text-[11px] font-mono uppercase text-emerald-300 bg-emerald-950/50">
                    <th className="py-3.5 px-4">Claim Ref</th>
                    <th className="py-3.5 px-4">Payer / Plan</th>
                    <th className="py-3.5 px-4">EHR / Portal</th>
                    <th className="py-3.5 px-4">Billed</th>
                    <th className="py-3.5 px-4">Allowed</th>
                    <th className="py-3.5 px-4">Net Paid</th>
                    <th className="py-3.5 px-4">Action Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-900/30 text-sm">
                  {POSTING_LEDGER.map((row) => (
                    <tr key={row.claimId} className="hover:bg-emerald-950/30 transition">
                      <td className="py-3.5 px-4 font-mono text-amber-300">{row.claimId}</td>
                      <td className="py-3.5 px-4 text-white font-medium">{row.payer}</td>
                      <td className="py-3.5 px-4 text-slate-300">{row.ehr}</td>
                      <td className="py-3.5 px-4 text-slate-300 font-mono">{row.billed}</td>
                      <td className="py-3.5 px-4 text-slate-300 font-mono">{row.allowed}</td>
                      <td className="py-3.5 px-4 text-emerald-400 font-mono font-semibold">
                        {row.paid}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          <Check className="w-3.5 h-3.5 text-amber-300" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: CAREER TIMELINE & 5 CERTIFICATIONS
         ========================================================= */}
      <section id="experience" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Career Progression */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
                PROVEN TRACK RECORD (2012 – 2026)
              </span>
              <h2 className="text-3xl font-bold text-white mt-2">
                Healthcare & Payer Experience
              </h2>
            </div>

            <div className="space-y-6 border-l-2 border-emerald-800/70 pl-6 ml-2">
              {EXPERIENCE_HISTORY.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl border border-emerald-900/50 bg-[#07150E] p-6"
                >
                  <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-amber-400 border-4 border-[#030A07]" />
                  <span className="text-xs font-mono text-amber-300">{exp.period}</span>
                  <h3 className="text-lg font-bold text-white mt-1">{exp.role}</h3>
                  <p className="text-sm text-emerald-400 font-medium">{exp.company}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right Education, 5 NDIS/Optum Certifications & Software Stack */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-amber-400/30 bg-[#07150E] p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5 text-amber-300 font-mono text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  Certifications & Training
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-400/15 text-amber-200 border border-amber-400/30">
                  5 Verified
                </span>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="border-b border-emerald-900/40 pb-3">
                  <p className="font-semibold text-white">
                    Supporting Safe and Enjoyable Meals
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li className="border-b border-emerald-900/40 pb-3">
                  <p className="font-semibold text-white">
                    Quality, Safety and You — NDIS Worker Orientation Module
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li className="border-b border-emerald-900/40 pb-3">
                  <p className="font-semibold text-white">
                    New Worker NDIS Induction Module
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li className="border-b border-emerald-900/40 pb-3">
                  <p className="font-semibold text-white">
                    Supporting Effective Communication Module
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li>
                  <p className="font-semibold text-white">
                    Principles of Effective Training Delivery
                  </p>
                  <p className="text-xs text-emerald-300 mt-0.5">
                    Optum Global Solution • August 2018
                  </p>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-800/50 bg-[#07150E] p-6">
              <div className="flex items-center gap-2.5 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-4">
                <GraduationCap className="w-4 h-4" />
                Academic Background
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-white">BS in Civil Engineering</p>
                  <p className="text-xs text-slate-400">
                    Eastern Visayas State University – Tanauan Campus
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Finishing Course for Call Center Agent
                  </p>
                  <p className="text-xs text-slate-400">
                    Leyte Communication Training Center • 2012
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-800/50 bg-[#07150E] p-6">
              <div className="flex items-center gap-2.5 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-4">
                <Layers className="w-4 h-4" />
                EHR, Payer & Collaboration Tools
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'eClinicalWorks',
                  'Availity',
                  'Evernorth',
                  'NaviNet',
                  'Payspan',
                  'Retool',
                  'Apero',
                  'Talkdesk',
                  'Zoom',
                  'Microsoft Teams',
                  'Webex',
                  'Slack',
                  'Textline',
                  'eFax',
                  'Google Workspace',
                  'Microsoft Office'
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg bg-emerald-950/80 border border-emerald-800/60 text-xs text-emerald-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: DIRECT CONTACT & WEB3FORMS INQUIRY
         ========================================================= */}
      <section
        id="contact"
        className="py-20 border-t border-emerald-900/40 bg-[#05110B]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-300">
                DIRECT HIRING & CONSULTATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Ready to Streamline Your Clinic’s Revenue Cycle?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Reach out directly for full-time Medical Virtual Assistant, Prior Authorization Specialist, or Medical Billing & A/R support roles.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl border border-emerald-900/50 bg-[#07160F] hover:border-amber-400/50 transition"
                >
                  <Mail className="w-5 h-5 text-amber-300" />
                  <div>
                    <p className="text-xs text-slate-400">Direct Email</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl border border-emerald-900/50 bg-[#07160F] hover:border-amber-400/50 transition"
                >
                  <PhoneCall className="w-5 h-5 text-amber-300" />
                  <div>
                    <p className="text-xs text-slate-400">Mobile / WhatsApp / Viber</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-xl border border-emerald-900/50 bg-[#07160F]">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-xs text-slate-400">Location & Timezone</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-emerald-800/60 bg-[#07160F] p-6 sm:p-8 space-y-5 shadow-xl"
              >
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-emerald-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Dr. Sarah Jenkins / Hiring Manager"
                      className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-4 py-3 text-sm text-white focus:border-amber-300 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-emerald-300 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="sarah@medicalclinic.com"
                      className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-4 py-3 text-sm text-white focus:border-amber-300 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-emerald-300 mb-1.5">
                    Practice / Organization & Role Needed
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="e.g. Prior Authorization & eClinicalWorks Billing Specialist"
                    className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-4 py-3 text-sm text-white focus:border-amber-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-emerald-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your EHR system, shift hours, and RCM support needs..."
                    className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-4 py-3 text-sm text-white focus:border-amber-300 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-950/70 transition cursor-pointer"
                >
                  {formStatus === 'submitting'
                    ? 'Sending Inquiry...'
                    : 'Send Message to Pamela Capia'}
                </button>

                {formStatus === 'success' && (
                  <p className="text-xs text-amber-300 font-medium text-center">
                    Message sent! Pamela will reply to your email shortly.
                  </p>
                )}
                {formStatus === 'error' && (
                  <p className="text-xs text-rose-400 font-medium text-center">
                    Please verify the Web3Forms access key or email {PROFILE.email} directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
         ========================================================= */}
      <footer className="border-t border-emerald-900/40 bg-[#020705] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} — Medical Virtual Assistant & US Healthcare RCM Specialist.
          </p>
          <p className="font-mono text-amber-300/80">
            HIPAA-Aligned Workflows • eClinicalWorks • Availity • Payspan
          </p>
        </div>
      </footer>

      {/* =========================================================
          MODAL 1: FULL CURRICULUM VITAE / RESUME VIEWER
         ========================================================= */}
      {resumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-400/40 bg-[#06130D] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-emerald-900/50 pb-5">
              <div>
                <h3 className="text-2xl font-bold text-white">{PROFILE.fullName}</h3>
                <p className="text-sm text-amber-300 font-medium mt-0.5">
                  Medical Virtual Assistant | Medical Billing & Prior Authorization Specialist
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {PROFILE.phone} • {PROFILE.email}
                </p>
              </div>
              <button
                onClick={() => setResumeOpen(false)}
                className="p-2 rounded-lg bg-emerald-950 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-slate-300">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-2">
                  Professional Summary
                </h4>
                <p className="leading-relaxed">
                  Customer Service Representative and Healthcare Operations Specialist since 2012, assisting Doctors, Pharmacists, and Members with medical coverage verification, pre-certification workflows, claim adjudication, and billing. Former Optum Training Team facilitator for new-hire agents and supervisors, and experienced Medical Virtual Assistant for US medical facilities.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 mb-3">
                  Work Experience
                </h4>
                <div className="space-y-4">
                  {EXPERIENCE_HISTORY.map((item, idx) => (
                    <div key={idx} className="rounded-xl bg-[#040C08] border border-emerald-900/40 p-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-bold text-white">{item.role}</span>
                        <span className="text-xs font-mono text-amber-300">{item.period}</span>
                      </div>
                      <p className="text-xs text-emerald-400 mb-2">{item.company}</p>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                        {item.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL 2: DISCOVERY CALL SCHEDULER (GOOGLE CALENDAR + ZOOM)
         ========================================================= */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-2xl border border-amber-400/40 bg-[#06130D] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-emerald-900/50 pb-4">
              <div>
                <span className="text-xs font-mono text-amber-300">1-ON-1 CONSULTATION</span>
                <h3 className="text-xl font-bold text-white">Schedule Discovery Call</h3>
              </div>
              <button
                onClick={() => setBookingOpen(false)}
                className="p-2 rounded-lg bg-emerald-950 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-mono text-emerald-300 mb-1">Your Name</label>
                <input
                  type="text"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Hiring Manager / Clinic Director"
                  className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-emerald-300 mb-1">
                  Clinic / Organization
                </label>
                <input
                  type="text"
                  value={bookingClinic}
                  onChange={(e) => setBookingClinic(e.target.value)}
                  placeholder="Practice or Billing Agency Name"
                  className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-emerald-300 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-emerald-300 mb-1">
                    Time (EST / PHT)
                  </label>
                  <input
                    type="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full rounded-xl bg-[#030A07] border border-emerald-900/70 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg transition mt-2"
              >
                <Calendar className="w-4 h-4 text-amber-200" />
                Confirm & Add to Google Calendar
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
