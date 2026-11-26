import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Clock,
  Euro,
  Users,
  Award,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  FileCheck2,
  Building,
  Hammer,
  GraduationCap
} from 'lucide-react';
import { OfferLetterVerification } from '../components/OfferLetterVerification.tsx';
import { BlueprintGrid } from '../components/motion/BlueprintElements.tsx';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salaryRange: string;
  description: string;
  keyResponsibilities: string[];
  requirements: string[];
}

const OPEN_POSITIONS: JobPosition[] = [
  {
    id: 'pm-arch-01',
    title: 'Senior Architectural Project Manager',
    department: 'Project Management & Engineering',
    location: 'Amsterdam Oud-Zuid (Hybrid)',
    type: 'Full-time (40 hrs/wk)',
    experience: '5+ years experience',
    salaryRange: '€5,200 – €6,800 / month + bonus',
    description:
      'Lead prestigious residential renovations, canal palace restorations, and commercial boutique hospitality builds across Amsterdam and the Randstad from inception to completion.',
    keyResponsibilities: [
      'Manage day-to-day site operations, contractor scheduling, and subcontractor procurement',
      'Oversee architectural compliance with Dutch building regulations and municipal permits (Omgevingsvergunning)',
      'Maintain rigorous quality assurance and client executive reporting on budget and timeline milestones',
      'Coordinate with structural engineers, interior designers, and bespoke joinery craftsmen'
    ],
    requirements: [
      'BSc or MSc in Civil Engineering, Architecture, or Construction Management',
      'Demonstrated track record of delivering high-end European residential or hospitality projects',
      'Fluency in English; working proficiency in Dutch is an advantage',
      'VCA-VOL certification (or willingness to obtain with company sponsorship)'
    ]
  },
  {
    id: 'site-eng-02',
    title: 'Site Engineer & Quality Inspector',
    department: 'Site Execution & Quality',
    location: 'Amsterdam / Randstad',
    type: 'Full-time (40 hrs/wk)',
    experience: '3+ years experience',
    salaryRange: '€4,100 – €5,300 / month',
    description:
      'Ensure flawless technical precision on active construction sites, supervising structural steel reinforcements, foundation underpinnings, and acoustic insulation installations.',
    keyResponsibilities: [
      'Perform daily site inspections, structural audits, and technical compliance measurements',
      'Supervise subcontractors and enforce rigorous European safety standards',
      'Document as-built modifications and prepare handover dossiers (O&M manuals)',
      'Act as liaison between lead architects, building inspectors, and on-site craftsmen'
    ],
    requirements: [
      'Technical degree in Civil/Structural Engineering or Building Physics',
      'Hands-on expertise with Dutch building codes (Bouwbesluit / BBL)',
      'High attention to detail and zero-tolerance for subpar craftsmanship',
      'Valid EU driver license (Category B)'
    ]
  },
  {
    id: 'carpenter-03',
    title: 'Master Carpenter & Joinery Specialist',
    department: 'Artisanal Craftsmanship',
    location: 'Amsterdam Workshop & Site',
    type: 'Full-time (38–40 hrs/wk)',
    experience: '4+ years experience',
    salaryRange: '€3,600 – €4,800 / month + tool allowance',
    description:
      'Execute high-precision interior woodwork, monumental timber sash restoration, herringbone and Hungarian point parquet, and bespoke walnut/oak cabinetry.',
    keyResponsibilities: [
      'Fabricate and install bespoke architectural millwork, staircases, and hidden storage systems',
      'Restore historical Dutch timber roof trusses, dormers, and decorative cornices',
      'Collaborate with interior architects to bring custom finishings from CAD to reality',
      'Maintain Festool/Hilti precision tooling and safe, pristine workshop environments'
    ],
    requirements: [
      'Vocational training (MBO Bouw/Timmerman) or equivalent guild/artisanal qualification',
      'Deep knowledge of European hardwoods, finishing oils, and precision joinery methods',
      'Pride in creating long-lasting, monumental-grade architectural woodwork',
      'VCA Basic certification'
    ]
  },
  {
    id: 'cad-bim-04',
    title: 'BIM Modeler & Technical Draftsperson',
    department: 'Design & Spatial Engineering',
    location: 'Amsterdam Studio / Remote Flex',
    type: 'Full-time or 32 hrs/wk',
    experience: '2+ years experience',
    salaryRange: '€3,400 – €4,600 / month',
    description:
      'Develop precise 3D Revit models, 2D execution drawings, clash detection reports, and fabrication details for luxury extensions and bespoke interiors.',
    keyResponsibilities: [
      'Translate conceptual sketches into comprehensive Revit/AutoCAD construction drawing sets',
      'Perform digital clash detection between MEP services, HVAC runs, and structural steel beams',
      'Produce bill of quantities and technical schedules for procurement',
      'Conduct 3D point-cloud laser scan imports and existing-structure modeling'
    ],
    requirements: [
      'Proficiency in Autodesk Revit, AutoCAD, and BIM 360 / ACC',
      'Understanding of European residential construction detailing and thermal bridging',
      'Strong spatial reasoning, problem-solving mindset, and visual clarity',
      'Collaborative team spirit with passion for contemporary and classical architecture'
    ]
  }
];

const VALUES = [
  {
    icon: Award,
    title: 'Artisanal Excellence',
    desc: 'We never cut corners. Every joint, seam, and structural beam is executed with uncompromising European craftsmanship.'
  },
  {
    icon: ShieldCheck,
    title: 'Absolute Transparency',
    desc: 'From verified offer letters to open-book billing, integrity is the cornerstone of our client and team relationships.'
  },
  {
    icon: Users,
    title: 'Empowered Colleagues',
    desc: 'We invest in our people with competitive salaries, modern Hilti/Festool equipment, and continuous professional development.'
  },
  {
    icon: Sparkles,
    title: 'Monumental Projects',
    desc: 'Work on iconic Amsterdam canal mansions, boutique hotels, and landmark residences that stand for generations.'
  }
];

const FAQS = [
  {
    question: 'How does the Offer Letter Verification portal work?',
    answer:
      'Every official employment contract, offer letter, or consulting agreement issued by Proven Projecten B.V. receives a unique cryptographic reference number (e.g., OFF-2026-CZY9LD). When entered into our portal, the system validates the reference against our employer registry, displaying the authenticated status, company credentials, and an embedded view of the original document.'
  },
  {
    question: 'Why do you provide public offer verification?',
    answer:
      'To prevent employment fraud, unauthorized recruitment representation, and counterfeit documentation. Candidates and immigration authorities can instantaneously confirm that an employment letter is authentic, unmodified, and formally issued by our company.'
  },
  {
    question: 'What benefits and conditions are offered to employees?',
    answer:
      'We comply strictly with the Dutch CAO Bouw & Infra (Construction Collective Agreement), offering 25+ vacation days, 15 ADV days, pension contributions (bpfBOUW), tool and vehicle allowances for site staff, health insurance discounts, and performance bonuses.'
  },
  {
    question: 'How do I apply for an open role?',
    answer:
      'You can apply directly by emailing your CV and portfolio to careers@provenprojecten.nl with the role title in the subject line, or contact our recruitment desk at +31 6 54 39 82 45.'
  }
];

export const CareersPage: React.FC = () => {
  const [expandedJobId, setExpandedJobId] = useState<string | null>('pm-arch-01');
  const [selectedJobForModal, setSelectedJobForModal] = useState<JobPosition | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleJob = (id: string) => {
    setExpandedJobId(expandedJobId === id ? null : id);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="space-y-0">
      {/* 1. Executive Careers Hero */}
      <section className="relative pt-12 pb-24 bg-[#F7F7F5] overflow-hidden border-b border-[#030407]/10">
        <BlueprintGrid opacity={0.035} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mb-12">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-8 h-[1px] bg-[#1558C9]" />
              <span className="font-secondary text-xs uppercase tracking-[0.25em] font-semibold text-[#1558C9]">
                Careers & Verification Portal
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] text-[#030407] tracking-[-0.025em] font-bold leading-[1.05]"
            >
              Build with Mastery. <br />
              <span className="text-[#1558C9]">Thrive with Integrity.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-base sm:text-xl text-[#66686D] mt-6 font-light leading-relaxed max-w-2xl"
            >
              Join Amsterdam's premier architectural renovation and construction team. We unite master craftsmen, site directors, and spatial designers on the Netherlands' most demanding residential and commercial restorations.
            </motion.p>

            {/* Quick Hero Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#open-positions"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#030407] bg-[#D4FF24] hover:bg-[#bceb16] transition-all hover:translate-x-0.5 rounded-md shadow-sm"
              >
                <Briefcase className="w-4 h-4 text-[#030407]" />
                <span>View Open Positions</span>
              </a>

              <a
                href="#verify-offer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#030407] hover:bg-[#1558C9] transition-all rounded-md shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-[#D4FF24]" />
                <span>Verify Offer Letter</span>
              </a>
            </motion.div>
          </div>

          {/* Quick Value Metrics Ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-[#030407]/10">
            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#030407] font-display">100%</div>
              <div className="text-xs text-[#66686D] mt-1 font-medium">CAO Bouw & Infra Compliant</div>
            </div>
            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1558C9] font-display">€0</div>
              <div className="text-xs text-[#66686D] mt-1 font-medium">Candidate Recruitment Fee Guarantee</div>
            </div>
            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-extrabold text-[#030407] font-display">25+15</div>
              <div className="text-xs text-[#66686D] mt-1 font-medium">Annual Paid Vacation & ADV Days</div>
            </div>
            <div className="p-4 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/80">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-display">Instant</div>
              <div className="text-xs text-[#66686D] mt-1 font-medium">Digital Verification & PDF Lookup</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEDICATED SECTION: Offer Letter Verification & Document Lookup */}
      <section id="verify-offer" className="py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-[#1558C9] bg-blue-50 border border-blue-200">
              <ShieldCheck className="w-4 h-4 text-[#1558C9]" />
              <span>Official Employer Verification System</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
              Offer Letter Verification & Document Lookup
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Received an official employment contract or project assignment from our company? Enter your reference number below to verify its authenticity, inspect issuing authority credentials, and review or download the original signed document.
            </p>
          </div>

          {/* Embedded Offer Letter Verification Component */}
          <OfferLetterVerification
            defaultCompanyId="6b0814aad616ffec9c0c1a86"
            initialReference=""
            className="shadow-2xl"
          />

          {/* Safety & Fraud Warning Notice */}
          <div className="mt-8 max-w-4xl mx-auto p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold uppercase tracking-wider">Candidate Protection Notice</span>
              <p className="leading-relaxed text-amber-800">
                Proven Projecten B.V. never charges candidates fees for job interviews, visa documentation, equipment deposits, or background checks. All legitimate offers originate directly from <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">@provenprojecten.nl</code> and can be verified instantaneously on this official portal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Positions Section */}
      <section id="open-positions" className="py-20 bg-white border-b border-[#030407]/10 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-[1px] bg-[#1558C9]" />
                <span className="font-secondary text-xs uppercase tracking-[0.2em] font-semibold text-[#1558C9]">
                  Current Opportunities
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#030407] font-display">
                Open Positions in Amsterdam
              </h2>
            </div>
            <p className="text-sm text-[#66686D] max-w-md">
              We are expanding our team of site directors, structural engineers, and master joiners. Discover your next career chapter with us.
            </p>
          </div>

          {/* Positions Accordion List */}
          <div className="space-y-4">
            {OPEN_POSITIONS.map((job) => {
              const isExpanded = expandedJobId === job.id;
              return (
                <div
                  key={job.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? 'border-[#1558C9] bg-white shadow-lg ring-1 ring-[#1558C9]/20'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 shadow-xs'
                  }`}
                >
                  {/* Job Card Header */}
                  <div
                    onClick={() => toggleJob(job.id)}
                    className="p-6 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#1558C9]/10 text-[#1558C9]">
                          {job.department}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200 text-slate-700">
                          {job.type}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 font-display">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{job.location}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{job.experience}</span>
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-slate-700">
                          <Euro className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{job.salaryRange}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedJobForModal(job);
                        }}
                        className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#1558C9] hover:bg-[#0f439c] transition-all cursor-pointer shadow-xs"
                      >
                        Apply Now
                      </button>

                      <div className="p-2 rounded-xl bg-slate-100 text-slate-600">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details Drawer */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-6 animate-fade-in text-sm text-slate-700">
                      <p className="leading-relaxed text-slate-600">{job.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Key Responsibilities */}
                        <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-[#1558C9]" />
                            <span>Key Responsibilities</span>
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-600">
                            {job.keyResponsibilities.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1558C9] mt-1.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Requirements */}
                        <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Candidate Requirements</span>
                          </h4>
                          <ul className="space-y-2 text-xs text-slate-600">
                            {job.requirements.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-slate-500">
                          Reference Role Code: <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">{job.id}</code>
                        </span>
                        <div className="flex items-center gap-3">
                          <a
                            href={`mailto:careers@provenprojecten.nl?subject=${encodeURIComponent(`Application: ${job.title} (${job.id})`)}`}
                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#030407] hover:bg-[#1558C9] transition-all cursor-pointer shadow-sm"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Send Application Email</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Open Application Prompt */}
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-[#030407] text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold font-display">
                Don't see your specific role?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                We are always eager to meet master artisans, stone masons, MEP technicians, and architectural draughtspersons. Submit an open unsolicited application.
              </p>
            </div>
            <a
              href="mailto:careers@provenprojecten.nl?subject=Unsolicited%20Application%20-%20Proven%20Projecten"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#030407] bg-[#D4FF24] hover:bg-[#bceb16] transition-all rounded-md shrink-0 shadow-md"
            >
              <Mail className="w-4 h-4 text-[#030407]" />
              <span>Send Open Application</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Why Join Us (Values & Benefits) */}
      <section className="py-20 bg-[#F7F7F5] border-b border-[#030407]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="font-secondary text-xs uppercase tracking-[0.25em] font-semibold text-[#1558C9] block mb-2">
              Why Proven Projecten
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#030407] font-display">
              A Culture of Mastery, Respect & Transparency
            </h2>
            <p className="text-base text-[#66686D] mt-3">
              We combine the rigor of premier Dutch building science with a close-knit, supportive studio atmosphere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#1558C9]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">
                    {val.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <span className="font-secondary text-xs uppercase tracking-[0.25em] font-semibold text-[#1558C9]">
              Questions & Answers
            </span>
            <h2 className="text-3xl font-extrabold text-[#030407] font-display">
              Careers & Verification FAQ
            </h2>
            <p className="text-sm text-[#66686D]">
              Clear information on recruitment practices, offer security, and employment terms.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/50"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-[#1558C9] transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <div className="p-1 rounded-md bg-white border border-slate-200 text-slate-500 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Application Modal */}
      {selectedJobForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative space-y-5 animate-scale-up">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1558C9]">Apply for Position</span>
                <h3 className="text-xl font-bold text-slate-900 font-display mt-0.5">
                  {selectedJobForModal.title}
                </h3>
                <span className="text-xs text-slate-500 font-mono">Ref: {selectedJobForModal.id}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJobForModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              To apply for this role, please email your CV, credentials, and brief introduction to our recruitment team.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <Mail className="w-4 h-4 text-[#1558C9]" />
                <span>careers@provenprojecten.nl</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>+31 6 54 39 82 45 (Hiring Desk)</span>
              </div>
              <div className="text-[11px] text-slate-500 pt-1">
                Subject: <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 font-mono">Application: {selectedJobForModal.title} ({selectedJobForModal.id})</code>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedJobForModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
              <a
                href={`mailto:careers@provenprojecten.nl?subject=${encodeURIComponent(`Application: ${selectedJobForModal.title} (${selectedJobForModal.id})`)}`}
                className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#1558C9] hover:bg-[#0f439c] shadow-sm inline-flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open Mail Client</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
