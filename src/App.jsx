import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  FileCheck2,
  CreditCard,
  PhoneCall,
  Calendar,
  Mail,
  MapPin,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  X,
  GraduationCap,
  Award,
  Layers,
  Check,
  Pill,
  HeartHandshake
} from 'lucide-react';

// ==========================================
// PAMELA CAPIA — PERSONAL CONFIG & LINKS
// ==========================================
const PROFILE = {
  fullName: 'Pamela Capia',
  initials: 'PC',
  handle: 'pamela.rcm',
  title: 'Senior Medical Virtual Assistant & RCM Billing Specialist',
  location: 'Leyte / Central Visayas, Philippines (EST / PST Ready)',
  email: 'pamelacapia@gmail.com',
  phone: '+63 926 322 3580',
  phoneRaw: '+639263223580',
  portraitSrc: '/pamela-portrait.jpg', // Upload the new Black & Gold portrait as pamela-portrait.jpg in /public
  web3FormsKey: 'REPLACE_WITH_PAMELA_WEB3FORMS_KEY', // Get free key at web3forms.com using pamelacapia@gmail.com
  zoomLink: 'https://zoom.us/j/REPLACE_WITH_HER_MEETING_ID',
  zoomId: 'REPLACE WITH HER MEETING ID'
};

// ==========================================
// DATA: ROTATING TYPING SUBTITLES (LIKE YOUR HERO)
// ==========================================
const TYPING_ROLES = [
  'Medical Billing & Prior Authorization Specialist',
  '14+ Years US Health Insurance & Payer Operations',
  'Optum PBM & Internal Training Team Alumni',
  'eClinicalWorks • Availity • Evernorth • Payspan'
];

// ==========================================
// DATA: HERO INLINE SOFTWARE PILLS (LIKE YOUR HERO)
// ==========================================
const HERO_PILLS = [
  'eClinicalWorks',
  'Availity',
  'Evernorth',
  'NaviNet',
  'Payspan',
  'Optum / UHC',
  'Retool',
  'Apero',
  'Talkdesk',
  'eFax',
  'NDIS Certified'
];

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

  // Typewriter Role Cycling State
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Discovery Call Booking State
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('09:00');
  const [bookingName, setBookingName] = useState('');
  const [bookingClinic, setBookingClinic] = useState('');

  // Contact Form State
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    const currentFull = TYPING_ROLES[roleIndex];
    const speed = isDeleting ? 28 : 55;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText.length < currentFull.length) {
        setTypedText(currentFull.slice(0, typedText.length + 1));
      } else if (!isDeleting && typedText.length === currentFull.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && typedText.length > 0) {
        setTypedText(currentFull.slice(0, typedText.length - 1));
      } else if (isDeleting && typedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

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
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-amber-500/30 selection:text-amber-200">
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
          TOP NAVIGATION BAR (MATCHING YOUR CLEAN EXECUTIVE NAV)
         ========================================================= */}
      <header className="sticky top-0 z-40 border-b border-amber-500/15 bg-[#050505]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center font-bold text-black text-xs shadow-md shadow-amber-500/20 group-hover:scale-105 transition">
              {PROFILE.initials}
            </div>
            <span className="font-bold tracking-tight text-white text-base">
              {PROFILE.handle}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-zinc-300">
            <a href="#workflows" className="hover:text-amber-400 transition">
              5 Healthcare LOBs
            </a>
            <a href="#denial-engine" className="hover:text-amber-400 transition">
              CARC & ERA Ledger
            </a>
            <a href="#experience" className="hover:text-amber-400 transition">
              Experience & Certs
            </a>
            <a href="#contact" className="hover:text-amber-400 transition">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-700/80 bg-zinc-900/70 text-xs font-medium text-zinc-200 hover:border-amber-400/50 hover:text-amber-300 transition cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-amber-400" />
              Resume (CV)
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-xs font-bold text-black shadow-lg shadow-amber-500/20 transition"
            >
              Get in touch
            </a>
          </div>
        </div>
      </header>

      {/* =========================================================
          HERO SECTION (FULL-VIEWPORT RIGHT-ANCHORED PORTRAIT LIKE YOURS)
         ========================================================= */}
      <section className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center pt-10 pb-12 lg:py-0 bg-gradient-to-r from-[#050505] via-[#0B0905] to-[#1A1306]">
        {/* Warm Studio Backlight Behind Portrait */}
        <div className="pointer-events-none absolute top-1/2 right-[5%] -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-amber-500/20 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 left-10 w-80 h-80 rounded-full bg-amber-600/10 blur-3xl" />

        {/* Full-Height Right-Anchored Portrait (Matches Your Portfolio Scale & Seamless Edge) */}
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[52%] z-0">
          <img
            src={PROFILE.portraitSrc}
            alt="Pamela Capia — Medical Virtual Assistant & RCM Billing Specialist"
            className="w-full h-full object-cover object-[center_12%] mix-blend-lighten"
            style={{
              maskImage:
                'radial-gradient(ellipse 76% 86% at 58% 48%, black 48%, transparent 92%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 76% 86% at 58% 48%, black 48%, transparent 92%)'
            }}
          />
        </div>

        {/* Left Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="lg:w-[58%] space-y-5 lg:py-14">
            {/* Eyebrow Status Line */}
            <div className="flex items-center gap-2 text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              PAMELA CAPIA • RCM BILLING SPECIALIST & MEDICAL VA • EST / PST
            </div>

            {/* Bold + Italic Serif Contrast Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.04]">
              Optimizing{' '}
              <span className="font-serif italic font-normal text-amber-300">
                revenue
              </span>
              <span className="block font-serif italic font-normal text-amber-300">
                cycles
              </span>
              <span className="block">that perform.</span>
            </h1>

            {/* Typewriter Role Line */}
            <div className="font-mono text-xs sm:text-sm text-amber-400 h-6 flex items-center">
              <span className="mr-2 text-amber-500">&gt;</span>
              <span>{typedText}</span>
              <span className="ml-0.5 inline-block w-1.5 h-4 bg-amber-400 animate-pulse" />
            </div>

            {/* Concise Executive Bio */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
              I’m <span className="text-white font-semibold">Pamela Capia</span>—a seasoned healthcare operations specialist since{' '}
              <span className="text-amber-300 font-semibold">2012 with 14+ solid years</span>{' '}
              across US Health Insurance, Pharmacy Benefit Management (Optum), and Clinical Medical Billing. I deliver end-to-end ownership across{' '}
              <span className="text-white font-medium">
                Prior Authorizations, Eligibility Verification, Clean Claim Submission, CARC Denial Disputes, and Payspan ERA Payment Posting
              </span>
              .
            </p>

            {/* Compact Software & Payer Pills */}
            <div className="flex flex-wrap gap-2 max-w-xl pt-1">
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-300 hover:border-amber-400/50 hover:text-amber-200 transition"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Dual Pill-Shaped CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => setBookingOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/25 transition cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Book Discovery Call
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-700 bg-zinc-900/80 hover:border-amber-400/50 text-zinc-200 font-semibold text-xs sm:text-sm transition cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4 text-amber-400" />
                View / Save Resume (5 Certs)
              </button>
            </div>

            {/* 4 Bottom Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-xl">
              <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/75 px-3.5 py-3">
                <div className="text-lg sm:text-xl font-bold text-amber-300">Since 2012</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mt-0.5">
                  US Healthcare
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/75 px-3.5 py-3">
                <div className="text-lg sm:text-xl font-bold text-amber-300">14+ Yrs</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mt-0.5">
                  Payer & Billing
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/75 px-3.5 py-3">
                <div className="text-lg sm:text-xl font-bold text-amber-300">5 Certs</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mt-0.5">
                  NDIS & Optum
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800/90 bg-zinc-950/75 px-3.5 py-3">
                <div className="text-lg sm:text-xl font-bold text-amber-300">98.4%</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mt-0.5">
                  Clean Claims
                </div>
              </div>
            </div>

            {/* Mobile Portrait Fallback */}
            <div className="lg:hidden pt-6">
              <img
                src={PROFILE.portraitSrc}
                alt="Pamela Capia — Medical Virtual Assistant & RCM Billing Specialist"
                className="w-full max-w-md mx-auto h-[460px] object-cover object-top mix-blend-lighten"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 80% 85% at 50% 45%, black 50%, transparent 94%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 80% 85% at 50% 45%, black 50%, transparent 94%)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SEAMLESS PAYER & PORTAL MARQUEE TICKER (BLACK & GOLD)
         ========================================================= */}
      <div className="relative border-y border-amber-500/20 bg-[#0A0907] py-3.5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#050505] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#050505] to-transparent z-10" />
        <div className="animate-marquee flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-8 shrink-0">
              <span className="text-xs font-mono tracking-widest text-zinc-300 hover:text-amber-300 transition">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          SECTION 2: 5 HEALTHCARE LINES OF BUSINESS SWITCHER
         ========================================================= */}
      <section id="workflows" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
            CORE REVENUE CYCLE CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            5 Healthcare & Payer Operations Specialties
          </h2>
          <p className="text-zinc-400 mt-3 text-sm sm:text-base">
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
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 border-amber-300 text-black shadow-lg shadow-amber-500/20'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-amber-400/50 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-amber-400'}`} />
                {lob.label}
              </button>
            );
          })}
        </div>

        {/* Active LOB Detail Card */}
        <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#0F0D09] to-[#070707] p-6 sm:p-8 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-800">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-amber-400/15 text-amber-300 border border-amber-400/35 mb-2">
                {selectedLob.badge}
              </span>
              <h3 className="text-2xl font-bold text-white">{selectedLob.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedLob.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-lg bg-black border border-zinc-800 text-xs font-mono text-amber-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <p className="text-zinc-300 mt-5 text-sm sm:text-base leading-relaxed">
            {selectedLob.summary}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {selectedLob.workflows.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-black/80 border border-zinc-800/90"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm text-zinc-200">{step}</span>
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
        className="py-20 border-y border-zinc-800/80 bg-[#090806]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Interactive CARC Denial Engine */}
          <div>
            <div className="max-w-3xl mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                DENIAL MANAGEMENT & APPEALS
              </span>
              <h2 className="text-3xl font-bold text-white mt-2">
                Interactive CARC / RARC Denial Resolution Playbook
              </h2>
              <p className="text-zinc-400 mt-2 text-sm">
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
                          ? 'bg-amber-500/10 border-amber-400 shadow-lg shadow-amber-500/10'
                          : 'bg-zinc-950 border-zinc-800 hover:border-amber-400/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-amber-400">
                          {item.code}
                        </span>
                        <span className="text-[11px] font-mono text-zinc-400">
                          {item.payer}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-white mt-1">{item.title}</p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-amber-500/25 bg-[#0D0B08] p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                      <span className="text-xs font-mono text-amber-400">
                        SELECTED DENIAL CODE
                      </span>
                      <h3 className="text-2xl font-bold text-white">
                        {activeCarc.code} — {activeCarc.title}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-xs font-mono text-amber-300">
                      SLA: {activeCarc.turnaround}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Root Cause Identification
                    </h4>
                    <p className="text-sm text-zinc-200 mt-1.5 leading-relaxed">
                      {activeCarc.rootCause}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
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
                <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                  REMITTANCE & CASH POSTING
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  Sample ERA / Payspan Reconciliation Ledger
                </h3>
              </div>
              <span className="text-xs font-mono text-amber-300 bg-zinc-950 border border-amber-400/35 px-3 py-1.5 rounded-lg">
                100% Line-Item EOB Accuracy
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-[11px] font-mono uppercase text-amber-300 bg-[#120F0A]">
                    <th className="py-3.5 px-4">Claim Ref</th>
                    <th className="py-3.5 px-4">Payer / Plan</th>
                    <th className="py-3.5 px-4">EHR / Portal</th>
                    <th className="py-3.5 px-4">Billed</th>
                    <th className="py-3.5 px-4">Allowed</th>
                    <th className="py-3.5 px-4">Net Paid</th>
                    <th className="py-3.5 px-4">Action Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/70 text-sm">
                  {POSTING_LEDGER.map((row) => (
                    <tr key={row.claimId} className="hover:bg-amber-500/5 transition">
                      <td className="py-3.5 px-4 font-mono text-amber-300">{row.claimId}</td>
                      <td className="py-3.5 px-4 text-white font-medium">{row.payer}</td>
                      <td className="py-3.5 px-4 text-zinc-300">{row.ehr}</td>
                      <td className="py-3.5 px-4 text-zinc-300 font-mono">{row.billed}</td>
                      <td className="py-3.5 px-4 text-zinc-300 font-mono">{row.allowed}</td>
                      <td className="py-3.5 px-4 text-amber-400 font-mono font-semibold">
                        {row.paid}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-400/15 text-amber-200 border border-amber-400/30">
                          <Check className="w-3.5 h-3.5 text-amber-400" />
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
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                PROVEN TRACK RECORD (2012 – 2026)
              </span>
              <h2 className="text-3xl font-bold text-white mt-2">
                Healthcare & Payer Experience
              </h2>
            </div>

            <div className="space-y-6 border-l-2 border-amber-500/40 pl-6 ml-2">
              {EXPERIENCE_HISTORY.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl border border-zinc-800 bg-[#0B0A08] p-6"
                >
                  <span className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-amber-400 border-4 border-[#050505]" />
                  <span className="text-xs font-mono text-amber-400">{exp.period}</span>
                  <h3 className="text-lg font-bold text-white mt-1">{exp.role}</h3>
                  <p className="text-sm text-amber-200/80 font-medium">{exp.company}</p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                    {exp.highlights.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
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
            <div className="rounded-2xl border border-amber-400/35 bg-[#0B0A08] p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5 text-amber-400 font-mono text-xs uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  Certifications & Training
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-400/15 text-amber-300 border border-amber-400/35">
                  5 Verified
                </span>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="border-b border-zinc-800 pb-3">
                  <p className="font-semibold text-white">
                    Supporting Safe and Enjoyable Meals
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li className="border-b border-zinc-800 pb-3">
                  <p className="font-semibold text-white">
                    Quality, Safety and You — NDIS Worker Orientation Module
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li className="border-b border-zinc-800 pb-3">
                  <p className="font-semibold text-white">
                    New Worker NDIS Induction Module
                  </p>
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    NDIS Quality and Safeguards Commission • July 13, 2026
                  </p>
                </li>
                <li className="border-b border-zinc-800 pb-3">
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
                  <p className="text-xs text-amber-300/90 mt-0.5">
                    Optum Global Solution • August 2018
                  </p>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#0B0A08] p-6">
              <div className="flex items-center gap-2.5 text-amber-400 font-mono text-xs uppercase tracking-wider mb-4">
                <GraduationCap className="w-4 h-4" />
                Academic Background
              </div>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold text-white">BS in Civil Engineering</p>
                  <p className="text-xs text-zinc-400">
                    Eastern Visayas State University – Tanauan Campus
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    Finishing Course for Call Center Agent
                  </p>
                  <p className="text-xs text-zinc-400">
                    Leyte Communication Training Center • 2012
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-[#0B0A08] p-6">
              <div className="flex items-center gap-2.5 text-amber-400 font-mono text-xs uppercase tracking-wider mb-4">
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
                    className="px-3 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 hover:border-amber-400/40"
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
        className="py-20 border-t border-zinc-800/80 bg-[#090806]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
                DIRECT HIRING & CONSULTATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Ready to Streamline Your Clinic’s Revenue Cycle?
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                Reach out directly for full-time Medical Virtual Assistant, Prior Authorization Specialist, or Medical Billing & A/R support roles.
              </p>

              <div className="space-y-4 pt-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-400/50 transition"
                >
                  <Mail className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Direct Email</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.email}</p>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phoneRaw}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-amber-400/50 transition"
                >
                  <PhoneCall className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Mobile / WhatsApp / Viber</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-4 rounded-xl border border-zinc-800 bg-zinc-950">
                  <MapPin className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-xs text-zinc-400">Location & Timezone</p>
                    <p className="text-sm font-semibold text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-amber-500/25 bg-zinc-950 p-6 sm:p-8 space-y-5 shadow-xl"
              >
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-amber-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Dr. Sarah Jenkins / Hiring Manager"
                      className="w-full rounded-xl bg-black border border-zinc-800 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-amber-300 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="sarah@medicalclinic.com"
                      className="w-full rounded-xl bg-black border border-zinc-800 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-amber-300 mb-1.5">
                    Practice / Organization & Role Needed
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="e.g. Prior Authorization & eClinicalWorks Billing Specialist"
                    className="w-full rounded-xl bg-black border border-zinc-800 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-amber-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your EHR system, shift hours, and RCM support needs..."
                    className="w-full rounded-xl bg-black border border-zinc-800 px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-sm shadow-lg shadow-amber-500/20 transition cursor-pointer"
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
      <footer className="border-t border-zinc-900 bg-[#030303] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} — Medical Virtual Assistant & US Healthcare RCM Specialist.
          </p>
          <p className="font-mono text-amber-400/80">
            HIPAA-Aligned Workflows • eClinicalWorks • Availity • Payspan
          </p>
        </div>
      </footer>

      {/* =========================================================
          MODAL 1: FULL CURRICULUM VITAE / RESUME VIEWER
         ========================================================= */}
      {resumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-amber-400/40 bg-[#0B0A08] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-5">
              <div>
                <h3 className="text-2xl font-bold text-white">{PROFILE.fullName}</h3>
                <p className="text-sm text-amber-400 font-medium mt-0.5">
                  Medical Virtual Assistant | Medical Billing & Prior Authorization Specialist
                </p>
                <p className="text-xs text-zinc-400 mt-1">
                  {PROFILE.phone} • {PROFILE.email}
                </p>
              </div>
              <button
                onClick={() => setResumeOpen(false)}
                className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-zinc-300">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-2">
                  Professional Summary
                </h4>
                <p className="leading-relaxed">
                  Customer Service Representative and Healthcare Operations Specialist since 2012, assisting Doctors, Pharmacists, and Members with medical coverage verification, pre-certification workflows, claim adjudication, and billing. Former Optum Training Team facilitator for new-hire agents and supervisors, and experienced Medical Virtual Assistant for US medical facilities.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 mb-3">
                  Work Experience
                </h4>
                <div className="space-y-4">
                  {EXPERIENCE_HISTORY.map((item, idx) => (
                    <div key={idx} className="rounded-xl bg-black border border-zinc-800 p-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-bold text-white">{item.role}</span>
                        <span className="text-xs font-mono text-amber-400">{item.period}</span>
                      </div>
                      <p className="text-xs text-amber-200/80 mb-2">{item.company}</p>
                      <ul className="list-disc list-inside space-y-1 text-xs text-zinc-300">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-2xl border border-amber-400/40 bg-[#0B0A08] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-xs font-mono text-amber-400">1-ON-1 CONSULTATION</span>
                <h3 className="text-xl font-bold text-white">Schedule Discovery Call</h3>
              </div>
              <button
                onClick={() => setBookingOpen(false)}
                className="p-2 rounded-lg bg-zinc-900 text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-mono text-amber-300 mb-1">Your Name</label>
                <input
                  type="text"
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Hiring Manager / Clinic Director"
                  className="w-full rounded-xl bg-black border border-zinc-800 px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-amber-300 mb-1">
                  Clinic / Organization
                </label>
                <input
                  type="text"
                  value={bookingClinic}
                  onChange={(e) => setBookingClinic(e.target.value)}
                  placeholder="Practice or Billing Agency Name"
                  className="w-full rounded-xl bg-black border border-zinc-800 px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-amber-300 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full rounded-xl bg-black border border-zinc-800 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-amber-300 mb-1">
                    Time (EST / PHT)
                  </label>
                  <input
                    type="time"
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full rounded-xl bg-black border border-zinc-800 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-bold text-sm shadow-lg transition mt-2"
              >
                <Calendar className="w-4 h-4" />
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
