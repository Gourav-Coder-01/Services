import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck2,
  CarFront,
  ShieldCheck,
  Ticket,
  FileText,
  Search,
  ChevronDown,
  PhoneCall,
  MapPin,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const PHONE = '9555529034';
const ADDRESS = '84 Sahdev, 60 Feet Road, Vishwas Nagar, Shahdara, Delhi – 110032';

const DL_SERVICES = [
  {
    title: 'Learner Licence (LL)',
    subtitle: 'Naya learner licence apply & slot booking',
    docs: ['Age Proof (Birth Cert / School TC / Passport)', 'Address Proof', 'Passport Photo & Signature'],
  },
  {
    title: 'Permanent Driving Licence (DL)',
    subtitle: 'LL ke baad permanent DL & driving test slot',
    docs: ['Valid Learner Licence (LL)', 'Address Proof', 'Form 1 / Medical Cert (if applicable)'],
  },
  {
    title: 'DL Renewal',
    subtitle: 'Expire ya expire hone wale DL ka renewal',
    docs: ['Original Driving Licence', 'Form 1A Medical Cert (40+ / transport)', 'Address Proof & Passport Photo'],
  },
  {
    title: 'Commercial Badge & Endorsement',
    subtitle: 'Commercial / transport vehicle & badge addition',
    docs: ['Existing DL & LL/Test Eligibility', 'Form 5 (Training Cert if required)', 'Medical Cert & Address Proof'],
  },
  {
    title: 'Duplicate DL',
    subtitle: 'DL kho gaya ya kharab ho gaya? Dubara banwayein',
    docs: ['FIR / Lost Report (if lost)', 'DL Number / Copy (if available)', 'ID, Address Proof & Photo'],
  },
  {
    title: 'Address / Name / Detail Change in DL',
    subtitle: 'DL par naya pata ya detail update',
    docs: ['Original DL', 'New Address Proof / Name Change Proof', 'Passport Photo'],
  },
];

const PAN_MAIN_CARDS = [
  {
    title: 'New PAN Apply',
    subtitle: 'Naya PAN card banwayein',
    docs: ['Identity & DOB Proof', 'Address Proof', '2 Passport Photos & Signature'],
  },
  {
    title: 'PAN Correction',
    subtitle: 'Naam, DOB, photo ya detail sudhaar',
    docs: ['Existing PAN Details', 'Supporting Proof for Correction (Name/DOB/Photo)', 'ID & Address Proof'],
  },
  {
    title: 'Duplicate PAN Card',
    subtitle: 'PAN kho gaya? Dubara payein',
    docs: ['PAN Number / Name & DOB Details', 'Identity & Address Proof', 'Registered Mobile / Email'],
  },
];

const PAN_GST_EXTRA = [
  { label: 'Aadhaar se PAN PDF Download', docs: ['PAN / Aadhaar Number', 'OTP Access'] },
  { label: 'PAN Find Instant', docs: ['Name, Father Name & DOB / Mobile'] },
  { label: 'Mobile / Name se PAN Find', docs: ['Registered Mobile / Full Name & DOB'] },
  { label: 'PAN se Aadhaar Find', docs: ['PAN Number & Applicant Details'] },
  { label: 'PAN Details', docs: ['PAN Number'] },
  { label: 'PAN Card Download (Advance)', docs: ['PAN / Acknowledgement Number & DOB'] },
  { label: 'PAN Card Download (Manual)', docs: ['PAN / Coupon Number & DOB'] },
  { label: 'Aadhaar se Mask PAN', docs: ['Aadhaar / PAN Details & OTP'] },
  { label: 'PAN se Mask Aadhaar', docs: ['PAN & Linked Identity Details'] },
  { label: 'PAN Aadhaar Link', docs: ['PAN Number & Aadhaar Number'] },
  { label: 'PAN se GST Find', docs: ['PAN Number'] },
  { label: 'GST se PAN / GST Details', docs: ['15-Digit GSTIN Number'] },
];

const RC_NUMBERED_SERVICES = [
  {
    num: '1',
    title: 'Mobile Number Update',
    subtitle: 'RTO jaye bina, ghar baithe',
    docs: ['RC Number & Chassis / Engine No.', 'Owner ID Proof & Active Mobile'],
  },
  {
    num: '2',
    title: 'Ownership Transfer',
    subtitle: 'Gaadi ka naam transfer',
    docs: ['Original RC, Insurance & PUC', 'Form 29 & Form 30, Buyer ID/Address & Photo'],
  },
  {
    num: '3',
    title: 'Duplicate RC',
    subtitle: 'RC kho gayi? Nayi banwayein',
    docs: ['Police FIR / NCR (if lost)', 'Insurance, PUC & HP NOC (if applicable)', 'Owner ID & Address Proof'],
  },
  {
    num: '4',
    title: 'Address Change',
    subtitle: 'RC par naya pata',
    docs: ['Original RC, Insurance & PUC', 'New Address Proof & Owner ID'],
  },
  {
    num: '5',
    title: 'HP Termination',
    subtitle: 'Loan/Hypothecation hatwayein',
    docs: ['Bank/Financier NOC (Form 35)', 'Original RC, Insurance & PUC', 'Owner ID & Address Proof'],
  },
  {
    num: '6',
    title: 'Fitness',
    subtitle: 'E-Rickshaw, Commercial Vehicle, Cargo L5 Loader',
    docs: ['Original RC, Insurance & Valid PUC', 'Chassis/Engine Imprint & Tax/Permit', 'Vehicle Physical Inspection'],
  },
  {
    num: '7',
    title: 'Duplicate Fitness Certificate',
    subtitle: 'Fitness certificate ki duplicate copy',
    docs: ['RC Details & Fitness Record', 'Owner ID Proof & Insurance/PUC'],
  },
  {
    num: '8',
    title: 'RC PDF in 5 Minutes',
    subtitle: 'Turant RC PDF payein',
    docs: ['Vehicle Registration Number', 'Chassis / Engine No. (if required)'],
  },
];

const RC_FIND_DOWNLOAD_SERVICES = [
  { label: '1st Prefer RC Download', docs: ['Vehicle Registration No.'] },
  { label: 'RC PDF Download (Ultra Fast)', docs: ['Vehicle Registration No.'] },
  { label: 'Complete RC Download', docs: ['Vehicle Registration No.'] },
  { label: 'Chassis se RC Find', docs: ['Full Chassis Number'] },
  { label: 'Chassis se Number Find', docs: ['Chassis Number'] },
  { label: 'Engine se RC Find', docs: ['Full Engine Number'] },
  { label: 'RC se Mobile Find', docs: ['Vehicle Registration No.'] },
  { label: 'RC se Number (with Chassis)', docs: ['Chassis Number'] },
  { label: 'Mobile se RC Find', docs: ['Registered Mobile Number'] },
];

const INSURANCE_SERVICES = [
  {
    title: 'Car Insurance',
    subtitle: 'Comprehensive & Third Party',
    docs: ['RC Copy', 'Previous Policy (if renewal)', 'Owner ID & Contact'],
  },
  {
    title: 'Two Wheeler Insurance',
    subtitle: 'Bike / Scooter, instant policy',
    docs: ['RC Copy', 'Previous Policy (if renewal)', 'Owner ID & Contact'],
  },
  {
    title: 'Commercial Vehicle Insurance',
    subtitle: 'Truck, Loader, E-Rickshaw',
    docs: ['RC Copy & Fitness/Permit', 'Previous Policy (if renewal)', 'Owner / Fleet KYC'],
  },
  {
    title: 'Health Insurance',
    subtitle: 'Family & Individual cover',
    docs: ['Member Age / DOB Details', 'ID & Address Proof', 'Existing Medical History (if any)'],
  },
  {
    title: 'Term Insurance',
    subtitle: 'Bade cover, kam premium',
    docs: ['Age/DOB & ID/Address Proof', 'Income Proof (ITR / Salary Slip)', 'Nominee Details & Photo'],
  },
];

const TICKET_BOOKING_SERVICES = [
  {
    title: 'Train / IRCTC',
    subtitle: 'Tatkal & Regular tickets',
    docs: ['Passenger Name, Age & Gender', 'Journey Date, Quota & Boarding/Dest.', 'Mobile & Email'],
  },
  {
    title: 'Flight',
    subtitle: 'Domestic & International',
    docs: ['Passenger Name (as on ID/Passport)', 'Travel Dates & Route', 'Passport Details (for International)'],
  },
  {
    title: 'Bus',
    subtitle: 'AC / Sleeper / Volvo',
    docs: ['Passenger Name, Age & Gender', 'Travel Date & Pickup/Drop Point', 'Mobile Number'],
  },
  {
    title: 'Corporate Travel',
    subtitle: 'Business & group bookings',
    docs: ['Employee / Team Passenger List', 'Travel Dates & GST Billing Details', 'Approval / Itinerary Notes'],
  },
];

export default function SkyTechServices({ openEnquiry, asPageHeading = false }) {
  const [expandedDocsKey, setExpandedDocsKey] = useState(null);
  const HeadingTag = asPageHeading ? 'h1' : 'h2';

  const toggleDocs = (key) => {
    setExpandedDocsKey((prev) => (prev === key ? null : key));
  };

  const renderDocsPanel = (key, docs, theme = 'dark') => {
    const isOpen = expandedDocsKey === key;
    const panelClasses =
      theme === 'light'
        ? 'rounded-xl bg-slate-100 border border-slate-200 text-slate-800'
        : 'rounded-xl bg-slate-950/95 border border-sky-800/70 text-slate-200';
    const triggerClasses =
      theme === 'light'
        ? 'text-[#071936] hover:text-amber-700'
        : 'text-sky-300 hover:text-amber-300';

    return (
      <div className="mt-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleDocs(key);
          }}
          aria-expanded={isOpen}
          className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded ${triggerClasses}`}
        >
          <span>{isOpen ? 'Hide required docs' : 'Required documents'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            isOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 mt-0'
          }`}
        >
          <div className="overflow-hidden">
            <ul className={`space-y-1 p-2.5 sm:p-3 text-[11px] sm:text-xs ${panelClasses}`}>
              {docs.map((doc) => (
                <li key={doc} className="leading-snug flex items-start gap-1.5">
                  <span className="text-amber-500 font-black shrink-0">•</span>
                  <span className="min-w-0 wrap-break-word">{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="skytechnet-services"
      className="py-10 sm:py-16 lg:py-20 bg-slate-950 text-white relative overflow-x-clip"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-sky-500/15 blur-3xl transition-transform duration-700" />
      <div className="pointer-events-none absolute bottom-12 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Single Main Section Header */}
        <RevealOnScroll delay={0}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-slate-800/90">
            <div className="max-w-3xl min-w-0">
              <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-amber-400">
                SKYTECHNET SOLUTION • ONE STOP DESK
              </p>
              <HeadingTag className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white mt-1.5 leading-tight">
                Driving Licence, PAN &amp; GST, Vahan RC, Insurance &amp; Ticket Booking Services
              </HeadingTag>
              <p className="text-slate-300 text-xs sm:text-base mt-2 leading-relaxed">
                Complete service desk with required document checklists—click any service to enquire
                directly.
              </p>
              <p className="inline-flex items-start sm:items-center gap-1.5 text-xs sm:text-sm text-sky-300 mt-2.5 leading-snug">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
                <span>{ADDRESS}</span>
              </p>
            </div>

            <a
              href={`tel:${PHONE}`}
              className="w-full sm:w-auto lg:self-auto inline-flex items-center justify-center gap-2 px-4 py-3 sm:py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 text-xs sm:text-sm font-extrabold shadow-sm transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Call / WhatsApp: {PHONE}</span>
            </a>
          </div>
        </RevealOnScroll>

        {/* 1. Driving Licence (DL) Services */}
        <RevealOnScroll delay={60}>
          <div className="rounded-2xl sm:rounded-3xl bg-[#071936] border border-sky-900/70 p-4 sm:p-8 shadow-2xl transition-colors duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <div className="min-w-0">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  DRIVING LICENCE DESK
                </span>
                <h3 className="text-xl sm:text-3xl font-black text-white mt-0.5 leading-tight">
                  Driving Licence <span className="text-amber-400">(DL) Services</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                  Learner, Permanent DL, Renewal, Commercial Badge, Duplicate &amp; Address Change
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEnquiry('DL Services', 'Driving Licence Desk Enquiry')}
                className="w-full sm:w-auto self-start sm:self-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-slate-950 text-xs font-extrabold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
              >
                <span>Enquire DL Desk</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {DL_SERVICES.map((dl, idx) => (
                <RevealOnScroll key={dl.title} delay={idx * 45} className="flex">
                  <div className="w-full min-w-0 group rounded-2xl bg-slate-900/95 border border-sky-800/60 hover:border-amber-400/75 p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
                    <div className="min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105">
                        <FileCheck2 className="w-5 h-5" />
                      </div>
                      <h4 className="text-base sm:text-lg font-black text-white leading-snug">
                        {dl.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                        {dl.subtitle}
                      </p>
                      {renderDocsPanel(`dl-${dl.title}`, dl.docs, 'dark')}
                    </div>

                    <button
                      type="button"
                      onClick={() => openEnquiry(`DL — ${dl.title}`, dl.title)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-1.5 bg-sky-600 hover:bg-sky-500 active:scale-[0.98] text-white text-xs font-extrabold py-2.5 px-3.5 rounded-xl transition-all duration-200 cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* 2. PAN Card & GST Services */}
        <RevealOnScroll delay={80}>
          <div className="rounded-2xl sm:rounded-3xl bg-[#071936] border border-sky-900/70 overflow-hidden shadow-2xl">
            <div className="p-4 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div className="min-w-0">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                    SKYTECHNET SOLUTION
                  </span>
                  <h3 className="text-xl sm:text-3xl font-black text-white leading-tight">
                    PAN Card <span className="text-amber-400">Services</span>
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1">
                    Naya PAN, correction aur duplicate – sab ek jagah
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-300 shrink-0">
                  Call / WhatsApp: {PHONE}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-7">
                {PAN_MAIN_CARDS.map((card, idx) => (
                  <RevealOnScroll key={card.title} delay={idx * 50} className="flex">
                    <div className="w-full min-w-0 group rounded-2xl bg-white text-slate-900 p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 flex flex-col justify-between">
                      <div className="min-w-0">
                        <div className="flex items-start gap-3.5">
                          <div className="w-11 h-11 rounded-xl bg-[#071936] text-amber-400 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-base sm:text-lg font-black text-[#071936] leading-snug">
                              {card.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                              {card.subtitle}
                            </p>
                          </div>
                        </div>
                        <ul className="mt-3 pt-2.5 border-t border-slate-200 space-y-1 text-[11px] sm:text-xs text-slate-700 font-medium">
                          {card.docs.map((d) => (
                            <li key={d} className="leading-snug">
                              • Docs: {d}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => openEnquiry(`PAN Card — ${card.title}`, card.title)}
                        className="mt-4 w-full inline-flex items-center justify-center gap-1.5 bg-[#071936] hover:bg-[#0d2752] active:scale-[0.98] text-amber-400 text-xs font-extrabold py-2.5 px-3.5 rounded-xl transition-all duration-200 cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>

              <h4 className="text-sm sm:text-base font-extrabold text-amber-400 mb-3.5">
                Aur bhi PAN &amp; GST Services
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {PAN_GST_EXTRA.map((item) => (
                  <div
                    key={item.label}
                    className="group rounded-xl bg-[#0c254d] hover:bg-[#103063] border-l-4 border-amber-400 p-3.5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => openEnquiry(`PAN & GST — ${item.label}`, item.label)}
                        className="w-full text-left text-xs sm:text-sm font-bold text-white hover:text-amber-300 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="leading-snug">{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                      {renderDocsPanel(`pan-${item.label}`, item.docs, 'dark')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-500 text-slate-950 px-4 sm:px-5 py-3 text-center text-xs sm:text-sm font-black tracking-wide">
              SKYTECHNET SOLUTION | {PHONE}
            </div>
          </div>
        </RevealOnScroll>

        {/* 3. Vahan / Parivahan RC Related Services */}
        <RevealOnScroll delay={80}>
          <div className="rounded-2xl sm:rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl">
            <div className="bg-[#071936] px-4 sm:px-8 py-5 sm:py-6">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400">
                VAHAN / PARIVAHAN SERVICES
              </p>
              <h3 className="text-xl sm:text-3xl font-black text-white mt-1 leading-tight">
                RC Related Services
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                Sab kaam ek jagah, bina line ke
              </p>
            </div>

            <div className="p-4 sm:p-8 space-y-7">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {RC_NUMBERED_SERVICES.map((item) => (
                  <div
                    key={item.num}
                    className="group rounded-2xl bg-slate-950 border border-slate-800 hover:border-amber-500/60 p-4 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col xs:flex-row sm:flex-row items-start justify-between gap-3">
                      <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
                        <span className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-sm flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105">
                          {item.num}
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openEnquiry(`RC Service — ${item.title}`, item.title)}
                        className="w-full xs:w-auto sm:w-auto shrink-0 inline-flex items-center justify-center gap-1 px-3 py-2 sm:py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 active:scale-[0.98] text-white text-xs font-extrabold transition-all duration-200 cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    {renderDocsPanel(`rc-${item.num}`, item.docs, 'dark')}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-sm sm:text-base font-extrabold text-amber-400 mb-3.5 flex items-center gap-2">
                  <Search className="w-4 h-4 shrink-0" />
                  <span>RC Find &amp; Download Services</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {RC_FIND_DOWNLOAD_SERVICES.map((item) => (
                    <div
                      key={item.label}
                      className="group rounded-xl bg-slate-950 hover:bg-slate-900 border-l-4 border-amber-500 p-3.5 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          openEnquiry(`RC Find/Download — ${item.label}`, item.label)
                        }
                        className="w-full text-left text-xs sm:text-sm font-bold text-slate-100 hover:text-amber-300 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="leading-snug">{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                      {renderDocsPanel(`rc-find-${item.label}`, item.docs, 'dark')}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-amber-500 text-slate-950 px-4 sm:px-5 py-3 text-center text-xs sm:text-sm font-black">
              SKYTECHNET SOLUTION • Call / WhatsApp: {PHONE}
            </div>
          </div>
        </RevealOnScroll>

        {/* 4. Har Gaadi Aur Parivaar Ke Liye Insurance */}
        <RevealOnScroll delay={80}>
          <div className="rounded-2xl sm:rounded-3xl bg-[#071936] border border-sky-900/70 p-4 sm:p-8 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div className="min-w-0">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  SKY TECH NET SOLUTION
                </span>
                <h3 className="text-xl sm:text-3xl font-black text-white mt-0.5 leading-tight">
                  Har Gaadi aur Parivaar ke liye{' '}
                  <span className="text-amber-400">Insurance</span>
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  Sahi plan, sahi price, aur poori madad – ek hi jagah
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 shrink-0">
                <CarFront className="w-4 h-4 shrink-0" />
                <span>Vishwas Nagar, Shahdara</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {INSURANCE_SERVICES.map((ins, idx) => (
                <RevealOnScroll key={ins.title} delay={idx * 45} className="flex">
                  <div className="w-full min-w-0 group rounded-2xl bg-white text-slate-900 p-4 sm:p-5 shadow-md hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-1 flex flex-col justify-between">
                    <div className="min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#071936] text-amber-400 flex items-center justify-center mb-3 mx-auto transition-transform duration-300 group-hover:scale-105">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm sm:text-base font-black text-[#071936] text-center leading-snug">
                        {ins.title}
                      </h4>
                      <p className="text-xs text-slate-600 text-center mt-1 leading-snug">
                        {ins.subtitle}
                      </p>
                      <ul className="mt-3 pt-2.5 border-t border-slate-200 space-y-1 text-[11px] text-slate-700 font-medium">
                        {ins.docs.map((d) => (
                          <li key={d} className="leading-snug">
                            • {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEnquiry(`Insurance — ${ins.title}`, ins.title)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-1 bg-[#071936] hover:bg-[#0d2752] active:scale-[0.98] text-amber-400 text-xs font-extrabold py-2 px-3 rounded-xl transition-all duration-200 cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-amber-500 text-slate-950 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm font-extrabold">
              <span>Call / WhatsApp: {PHONE}</span>
              <span className="leading-snug">{ADDRESS}</span>
            </div>
          </div>
        </RevealOnScroll>

        {/* 5. Ticket Booking Services */}
        <RevealOnScroll delay={80}>
          <div className="rounded-2xl sm:rounded-3xl bg-linear-to-br from-[#06112e] via-[#091c47] to-[#06112e] border border-sky-800/60 p-4 sm:p-8 shadow-2xl">
            <div className="mb-6">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400">
                SKYTECHNET SOLUTION • TRAVEL DESK
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-white mt-0.5 leading-tight">
                Ticket Booking <span className="text-sky-400">Services</span>
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                Rail, bus aur flight ki booking – business travel, courier dispatch personnel aur
                fleet operators ke liye.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TICKET_BOOKING_SERVICES.map((tkt, idx) => (
                <RevealOnScroll key={tkt.title} delay={idx * 45} className="flex">
                  <div className="w-full min-w-0 group rounded-2xl bg-[#07173d]/90 border border-sky-500/30 hover:border-sky-400 p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
                    <div className="min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-3 mx-auto transition-transform duration-300 group-hover:scale-105">
                        <Ticket className="w-6 h-6" />
                      </div>
                      <h4 className="text-base sm:text-lg font-black text-white text-center leading-snug">
                        {tkt.title}
                      </h4>
                      <p className="text-xs text-slate-300 text-center mt-1 leading-snug">
                        {tkt.subtitle}
                      </p>
                      {renderDocsPanel(`tkt-${tkt.title}`, tkt.docs, 'dark')}
                    </div>

                    <button
                      type="button"
                      onClick={() => openEnquiry(`Ticket Booking — ${tkt.title}`, tkt.title)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-1.5 bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-slate-950 text-xs font-extrabold py-2.5 px-3.5 rounded-xl transition-all duration-200 cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </RevealOnScroll>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-sky-800/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs sm:text-sm">
              <span className="font-bold text-sky-300">Instant Processing</span>
              <span className="font-bold text-slate-200">Call / WhatsApp: {PHONE}</span>
              <button
                type="button"
                onClick={() => openEnquiry('Ticket Booking Services', 'Ticket Booking Desk')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-full bg-sky-500 hover:bg-sky-400 active:scale-[0.98] text-slate-950 text-xs font-extrabold transition-all duration-200 cursor-pointer"
              >
                <span>Enquire →</span>
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Bottom Navigation */}
        <div className="pt-4 border-t border-slate-800 flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-sky-300 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Home</span>
          </Link>
          <span className="text-xs text-slate-400">{PHONE}</span>
        </div>
      </div>
    </section>
  );
}