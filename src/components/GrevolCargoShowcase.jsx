import { useState, useRef } from 'react';
import {
  BatteryCharging,
  Gauge,
  ShieldCheck,
  Box,
  Wrench,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  IndianRupee,
  Layers,
  Zap,
  Download,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import GrevolFront from '../assets/images/Grevol/front.jpg';
import GrevolBack from '../assets/images/Grevol/back.jpg';
import GrevolBrochurePdf from '../assets/Grevol Loader 16 KW.pdf';

const GREVOL_D016_HIGHLIGHTS = [
  { label: 'Starting Booking / Offer', value: '₹51,000', sub: 'EV gaadi offer', icon: IndianRupee },
  { label: 'Battery Capacity', value: '16 kWh LFP', sub: '51.2V • 314 Ah', icon: BatteryCharging },
  { label: 'Real-Life Range', value: '180 km', sub: '248 km certified range', icon: Gauge },
  { label: 'Cargo Volume', value: '170 cu ft', sub: '2050 × 1480 × 1530 mm', icon: Box },
  { label: 'Running Cost', value: '₹0.70 / km', sub: '45 kmph • 21% gradeability', icon: Zap },
];

const GREVOL_D016_BENEFITS = [
  '3 Years or 1,50,000 km warranty on Vehicle & Battery (whichever is earlier)',
  'Fast charging with DC001 — 50 km in under 40 minutes (3 hrs @ 100A)',
  'Standard 15A socket charging with 3 kW / 3.3 kW charger (6 hrs @ 50A)',
  '180 mm highest ground clearance with Two-Speed Gear System (Two-Step Differential)',
  'Spacious cabin & covered lightweight composite load body (170 cu ft)',
  'Economy & Boost modes, regenerative braking, parking brake & fire extinguisher',
  'Smart & Connected IoT (Optional): GPS, telematics, geo-fencing, remote immobilisation, OTA updates, cloud fleet management & payment wallet integration',
];

const GREVOL_D016_SPEC_GROUPS = [
  {
    id: 'dimensions',
    title: 'Vehicle Dimensions & Weight',
    badgeBg: 'bg-sky-50 text-sky-700',
    rows: [
      { label: 'Category & Seating', value: 'L5 • Driver (D)' },
      { label: 'Overall (L × W × H)', value: '3620 mm × 1500 mm × 2260 mm' },
      { label: 'Wheelbase & Clearance', value: '2290 mm • 180 mm Ground Clearance' },
      { label: 'Turning Radius', value: '3.05 meters' },
      { label: 'Kerb / Gross Weight', value: '525 Kg kerb • 1350 Kg gross' },
    ],
  },
  {
    id: 'cargo',
    title: 'Cargo Body',
    badgeBg: 'bg-emerald-50 text-emerald-700',
    rows: [
      { label: 'Load Body Type', value: 'Covered Light Weight Composite' },
      { label: 'Length × Width × Height', value: '2050 mm × 1480 mm × 1530 mm' },
      { label: 'Cargo Volume', value: '170 cu ft' },
      { label: 'Spare Wheel', value: '1' },
    ],
  },
  {
    id: 'battery',
    title: 'Battery & Charging',
    badgeBg: 'bg-sky-50 text-sky-700',
    rows: [
      { label: 'Battery Pack', value: '1 × 16 kWh Lithium Iron Phosphate' },
      { label: 'Voltage & Capacity', value: '51.2 V • 314 Ah' },
      { label: 'Fast Charging Time', value: '3 Hours @ 100A (DC001: 50 km < 40 min)' },
      { label: 'Standard Charging Time', value: '6 Hours @ 50A (3.3 kW / 50A off-board)' },
    ],
  },
  {
    id: 'drivetrain',
    title: 'Drivetrain & Performance',
    badgeBg: 'bg-emerald-50 text-emerald-700',
    rows: [
      { label: 'Motor & Controller', value: '5 kW Rated / 9.5 kW Peak • 10 kW' },
      { label: 'Motor Rated Torque', value: '15 Nm @ 3500 RPM' },
      { label: 'Rated Wheel Torque', value: 'G1: 120 Nm • G2: 225 Nm' },
      { label: 'Transmission & Modes', value: 'Two-Step Differential • Economy & Boost' },
      { label: 'Speed, Range & Gradeability', value: '45 kmph • 180 km (248 km cert.) • 21%' },
    ],
  },
  {
    id: 'chassis',
    title: 'Suspension, Brakes & Warranty',
    badgeBg: 'bg-sky-50 text-sky-700',
    rows: [
      { label: 'Front / Rear Suspension', value: 'Helical Spring + Shocker / Rubber Damper + Shocker' },
      { label: 'Brakes (Front / Rear)', value: 'Hydraulically Actuated Drum + Regen + Parking' },
      { label: 'Tyres & Rear Axle', value: "4.5-10' Front/Rear • 345 mm × 2 Axle" },
      { label: 'Warranty', value: '4 Years or 1,50,000 km (Vehicle & Battery)' },
      { label: 'IoT Smart (Optional)', value: 'GPS, Geo-fence, Immobilisation, OTA & Fleet Cloud' },
    ],
  },
];

export default function GrevolCargoShowcase({ openEnquiry }) {
  const [usageType, setUsageType] = useState('business');
  const [showSpecs, setShowSpecs] = useState(false);
  const specsRef = useRef(null);

  const handleToggleSpecs = () => {
    setShowSpecs((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            if (specsRef.current) {
              const top =
                specsRef.current.getBoundingClientRect().top + window.scrollY - 84;
              window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            }
          }, 60);
        });
      }
      return next;
    });
  };

  return (
    <section
      id="grevol-cargo-showcase"
      className="py-8 sm:py-11 lg:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-clip"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mb-6 sm:mb-8">
          <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-emerald-600">
            L5 Electric Cargo • 16 kWh Fast Charging
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mt-1 sm:mt-1.5 tracking-tight leading-tight">
            GREVOL CARGO L5 — EVAUM D016
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base lg:text-lg leading-relaxed">
            India&apos;s largest electric 3-wheeler cargo platform with a 16 kWh LFP battery, 180 km
            real-life range, 170 cu ft covered composite load body, and dual charging support.
          </p>
        </div>
      </RevealOnScroll>

      <div className="space-y-6 sm:space-y-8">
        {/* Highlights & Benefits Card */}
        <RevealOnScroll delay={80}>
          <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl border border-slate-800 shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 xl:grid-cols-12">
              {/* Left Key Metrics */}
              <div className="xl:col-span-7 p-4 sm:p-6 lg:p-8 flex flex-col justify-between border-b xl:border-b-0 xl:border-r border-slate-800">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950 border border-emerald-700/70 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider leading-snug">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Introducing EVAUM D016 • With Fast Charging</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white mt-3 sm:mt-3.5 leading-tight">
                    16 kWh Battery • 180 km Real-Life Range
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                    Engineered with a <strong className="text-white">170 cu ft</strong> covered
                    lightweight composite cargo box, <strong className="text-white">180 mm</strong>{' '}
                    ground clearance, two-speed gear system, and{' '}
                    <strong className="text-white">₹0.70/km</strong> running cost.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-5">
                    {GREVOL_D016_HIGHLIGHTS.map((item) => {
                      const IconComp = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="p-3.5 sm:p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-sky-500/50 transition-all duration-300"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-400">
                            <span className="truncate">{item.label}</span>
                            <IconComp className="w-4 h-4 text-sky-400 shrink-0" />
                          </div>
                          <p className="text-lg sm:text-xl lg:text-2xl font-black text-white mt-1.5 tracking-tight">
                            {item.value}
                          </p>
                          <p className="text-xs text-emerald-400 font-medium mt-0.5">{item.sub}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Usage Selector */}
                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-300 leading-snug">
                      Aap apne use ke liye le rahe ho ya business ke liye?
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Select your purpose before opening the enquiry desk
                    </p>
                  </div>
                  <div className="grid grid-cols-2 md:flex items-center gap-2.5 w-full md:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => setUsageType('business')}
                      className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 active:scale-[0.98] cursor-pointer text-center whitespace-nowrap ${
                        usageType === 'business'
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      Business Use
                    </button>
                    <button
                      type="button"
                      onClick={() => setUsageType('personal')}
                      className={`px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 active:scale-[0.98] cursor-pointer text-center whitespace-nowrap ${
                        usageType === 'personal'
                          ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-sm'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      Self / Personal Use
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Benefits, Images & Actions */}
              <div className="xl:col-span-5 p-4 sm:p-6 lg:p-8 bg-slate-950/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-extrabold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 shrink-0" /> Proven Technology &amp; Warranty
                  </div>
                  <h4 className="text-lg sm:text-xl font-black text-white mt-1.5">
                    EVAUM D016 Key Features &amp; Warranty
                  </h4>

                  <ul className="mt-3.5 sm:mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-2 sm:gap-2.5">
                    {GREVOL_D016_BENEFITS.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Vehicle Front & Rear Images */}
                  <div className="grid grid-cols-2 gap-3 sm:gap-3.5 mt-5">
                    <div className="relative aspect-4/3 sm:aspect-16/10 w-full bg-white rounded-xl sm:rounded-2xl p-2 sm:p-2.5 border border-slate-800 overflow-hidden flex items-center justify-center group/front">
                      <img
                        src={GrevolFront}
                        alt="Grevol EVAUM D016 Front View"
                        loading="lazy"
                        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                        className="max-w-full max-h-full w-auto h-auto object-contain object-center transition-transform duration-300 will-change-transform group-hover/front:scale-105"
                      />
                      <span className="pointer-events-none absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 px-2 py-0.5 rounded-md bg-slate-900/85 text-[10px] font-bold text-white">
                        Front View
                      </span>
                    </div>

                    <div className="relative aspect-4/3 sm:aspect-16/10 w-full bg-white rounded-xl sm:rounded-2xl p-2 sm:p-2.5 border border-slate-800 overflow-hidden flex items-center justify-center group/back">
                      <img
                        src={GrevolBack}
                        alt="Grevol EVAUM D016 Rear View"
                        loading="lazy"
                        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                        className="max-w-full max-h-full w-auto h-auto object-contain object-center transition-transform duration-300 will-change-transform group-hover/back:scale-105"
                      />
                      <span className="pointer-events-none absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 px-2 py-0.5 rounded-md bg-slate-900/85 text-[10px] font-bold text-white">
                        Rear View
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-slate-800 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry(
                        `GREVOL CARGO L5 EVAUM D016 (${usageType === 'business' ? 'Business Use' : 'Personal Use'})`,
                        'Grevol EVAUM D016 16 kWh Enquiry'
                      )
                    }
                    className="w-full bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-extrabold py-3.5 px-5 rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <span>Enquire for Grevol EVAUM D016</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleToggleSpecs}
                      aria-expanded={showSpecs}
                      aria-controls="evaum-d016-specs"
                      className="w-full bg-slate-800/90 hover:bg-slate-800 active:scale-[0.99] text-white border border-slate-700 hover:border-sky-400/60 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{showSpecs ? 'Hide Specs' : 'More Details'}</span>
                      {showSpecs ? (
                        <ChevronUp className="w-4 h-4 text-sky-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-sky-400 shrink-0" />
                      )}
                    </button>

                    <a
                      href={GrevolBrochurePdf}
                      download="Grevol Loader 16 KW.pdf"
                      className="w-full bg-sky-600/20 hover:bg-sky-600/30 active:scale-[0.99] text-sky-300 border border-sky-500/40 hover:border-sky-400/70 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>Download Brochure</span>
                    </a>
                  </div>

                  <p className="text-[11px] text-slate-400 text-center leading-relaxed pt-0.5">
                    *Photos for representation purposes only. Certified range 248 km; real-life range 180 km.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Collapsible Technical Specifications Grid */}
        {showSpecs && (
          <div
            id="evaum-d016-specs"
            ref={specsRef}
            className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-lg p-4 sm:p-6 lg:p-8 transition-all duration-300"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 sm:pb-5 border-b border-slate-200">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-600">
                  <Layers className="w-4 h-4 shrink-0" /> Technical Datasheet
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 mt-1">
                  Grevol EVAUM D016 — L5 Specifications
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 w-full sm:w-fit">
                <Wrench className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="leading-snug">Battery: 16 kWh (314 Ah, 51.2V) • Volume: 170 cu ft</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 mt-5 sm:mt-6">
              {GREVOL_D016_SPEC_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between hover:border-sky-300 transition-colors duration-200"
                >
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-wide ${group.badgeBg}`}
                    >
                      {group.title}
                    </span>
                    <dl className="mt-3.5 sm:mt-4 space-y-2.5 text-xs sm:text-sm">
                      {group.rows.map((row) => (
                        <div
                          key={row.label}
                          className="flex flex-col sm:flex-row sm:items-start justify-between gap-0.5 sm:gap-4 py-1.5 border-b border-slate-200/70 last:border-b-0"
                        >
                          <dt className="text-slate-500 font-medium shrink-0">{row.label}</dt>
                          <dd className="text-slate-900 font-bold sm:text-right wrap-break-word">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              ))}

              {/* Dual Charging & Fleet Summary Tile */}
              <div className="rounded-2xl bg-linear-to-br from-sky-50 to-emerald-50 border border-sky-200/80 p-4 sm:p-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-900 text-[11px] sm:text-xs font-extrabold uppercase shadow-2xs">
                    <BatteryCharging className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Dual Charging
                  </div>
                  <h4 className="text-base sm:text-lg font-black text-slate-900 mt-3.5 sm:mt-4">
                    DC001 Fast Charging + 3.3 kW Standard
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    Get <strong>50 km in under 40 minutes</strong> via DC001 fast charging (3 hrs @
                    100A) or charge via a standard 15A socket with the <strong>3.3 kW charger</strong>{' '}
                    (6 hrs @ 50A).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openEnquiry(
                      `GREVOL CARGO L5 EVAUM D016 (${usageType === 'business' ? 'Business Use' : 'Personal Use'})`,
                      'Request Full EVAUM D016 Spec & Quote'
                    )
                  }
                  className="mt-5 sm:mt-6 w-full bg-slate-900 hover:bg-sky-600 active:scale-[0.99] text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all duration-200 cursor-pointer"
                >
                  Get Quote &amp; Delivery Info
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}