import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Building2, Phone, Mail, MapPin } from 'lucide-react';
import logo from '../assets/logo.png';
import RevealOnScroll from './RevealOnScroll';

const OFFICE_ADDRESS =
  '84 Sahdev, 60 Feet Road, Vishwas Nagar, Shahdara, Delhi - 110032';
const MAP_QUERY = encodeURIComponent(
  '84 Sahdev, 60 Feet Road, Vishwas Nagar, Shahdara, Delhi 110032, India'
);
const WHATSAPP_URL = `https://wa.me/919555529034?text=${encodeURIComponent(
  'Hello Sky Tech Net Solutions, I would like to enquire about your services.'
)}`;
const FACEBOOK_URL = 'https://www.facebook.com/share/1BiiwboHSK/';
const INSTAGRAM_URL =
  'https://www.instagram.com/skytechnetsofficial?utm_source=qr&lqvp=dWZ6aWtpeGcwdGQ=';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (hash) => {
    const element = document.querySelector(hash);
    if (element) {
      const navbarHeight = 80;
      const offsetPosition =
        element.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleSectionClick = (e, hash) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(hash), 120);
    } else {
      scrollToSection(hash);
    }
  };

  const handleRouteClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand Column */}
          <RevealOnScroll delay={0} className="sm:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={logo}
                  alt="Sky Tech Net Solutions Logo"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-contain bg-white/95 p-1 shadow-sm shrink-0"
                />
                <div className="min-w-0">
                  <span className="block text-base sm:text-lg lg:text-base xl:text-lg font-black text-white leading-tight tracking-tight">
                    SKY TECH NET SOLUTIONS
                  </span>
                  <p className="text-xs text-slate-400 mt-0.5">
                    One Stop For All Online Services
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-400 leading-relaxed max-w-md lg:max-w-none">
                Fast, reliable, secure, and professional online documentation
                services and commercial EV cargo fleet solutions (Grevol Cargo
                L5 EVAUM D016, Grevol Loader L5 &amp; Mayuri L5).
              </p>

              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400 bg-sky-950/90 border border-sky-800/80 px-3 py-1.5 rounded-lg">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Professional Online &amp; Documentation Desk</span>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sky Tech Net Solutions on Facebook"
                  className="w-11 h-11 rounded-2xl bg-slate-900 hover:bg-sky-600 text-slate-200 hover:text-white border border-slate-800 hover:border-sky-500 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V12H8v3h2v6h3v-6h2.2l.8-3H13V9.5c0-.28.22-.5.5-.5Z" />
                  </svg>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sky Tech Net Solutions on Instagram"
                  className="w-11 h-11 rounded-2xl bg-slate-900 hover:bg-pink-600 text-slate-200 hover:text-white border border-slate-800 hover:border-pink-500 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Sky Tech Net Solutions on WhatsApp"
                  className="w-11 h-11 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-slate-200 hover:text-white border border-slate-800 hover:border-emerald-500 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* Online & Doc Services */}
          <RevealOnScroll delay={80}>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white mb-3.5 sm:mb-4">
                Online &amp; Doc Services
              </h4>
              <ul className="space-y-1.5 sm:space-y-2 text-sm">
                <li>
                  <Link
                    to="/online-services"
                    onClick={handleRouteClick}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    DL Services (Driving Licence)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/online-services"
                    onClick={handleRouteClick}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    RC Services (Registration)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/online-services"
                    onClick={handleRouteClick}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    Commercial Insurance
                  </Link>
                </li>
                <li>
                  <Link
                    to="/online-services"
                    onClick={handleRouteClick}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    PAN Card &amp; GST Support
                  </Link>
                </li>
                <li>
                  <Link
                    to="/online-services"
                    onClick={handleRouteClick}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    Vahan &amp; Parivahan Desk
                  </Link>
                </li>
              </ul>
            </div>
          </RevealOnScroll>

          {/* EV & Fleet Catalog */}
          <RevealOnScroll delay={160}>
            <div>
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white mb-3.5 sm:mb-4">
                EV &amp; Fleet Catalog
              </h4>
              <ul className="space-y-1.5 sm:space-y-2 text-sm">
                <li>
                  <a
                    href="#grevol-cargo-showcase"
                    onClick={(e) => handleSectionClick(e, '#grevol-cargo-showcase')}
                    className="inline-block py-1 hover:text-emerald-400 transition-colors font-semibold"
                  >
                    Grevol Cargo L5 (EVAUM D016)
                  </a>
                </li>
                <li>
                  <a
                    href="#grevol-loader"
                    onClick={(e) => handleSectionClick(e, '#grevol-loader')}
                    className="inline-block py-1 hover:text-emerald-400 transition-colors font-semibold"
                  >
                    Grevol Loader L5 (750 kg EV)
                  </a>
                </li>
                <li>
                  <a
                    href="#catalog"
                    onClick={(e) => handleSectionClick(e, '#catalog')}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    Mayuri L5 Rattan Cargo
                  </a>
                </li>
                <li>
                  <a
                    href="#catalog"
                    onClick={(e) => handleSectionClick(e, '#catalog')}
                    className="inline-block py-1 hover:text-sky-400 transition-colors"
                  >
                    Mayuri L5 Loader (Closed Body)
                  </a>
                </li>
                <li>
                  <a
                    href="#other-services"
                    onClick={(e) => handleSectionClick(e, '#other-services')}
                    className="inline-block py-1 text-emerald-400 font-bold hover:text-emerald-300 transition-colors"
                  >
                    ✨ Advanced Solutions
                  </a>
                </li>
              </ul>
            </div>
          </RevealOnScroll>

          {/* Contact & Location Map Column */}
          <RevealOnScroll delay={240} className="sm:col-span-2 lg:col-span-1">
            <div className="pt-4 sm:pt-0 border-t border-slate-800/70 sm:border-t-0">
              <h4 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white mb-3.5 sm:mb-4">
                Contact Sky Tech Net
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                  <span className="leading-relaxed">{OFFICE_ADDRESS}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <a
                    href="tel:9555529034"
                    className="font-bold text-white hover:text-sky-400 transition-colors py-0.5"
                  >
                    9555529034
                  </a>
                </li>
                <li className="flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <a
                    href="mailto:support@skytechnets.com"
                    className="hover:text-sky-400 transition-colors break-all py-0.5"
                  >
                    support@skytechnets.com
                  </a>
                </li>
              </ul>

              {/* Embedded Google Map */}
              <div className="mt-4 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-md">
                <div className="relative aspect-video w-full">
                  <iframe
                    title={`Sky Tech Net Solutions Location Map — ${OFFICE_ADDRESS}`}
                    src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
                <div className="px-3 py-2 bg-slate-900/95 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-300 truncate">
                    <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="truncate">{OFFICE_ADDRESS}</span>
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 hover:text-sky-300 font-semibold whitespace-nowrap"
                  >
                    Open in Maps →
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom Legal & Tagline Bar */}
        <RevealOnScroll delay={300}>
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} Sky Tech Net Solutions. All rights
              reserved.
            </p>
            <p className="text-slate-400 sm:text-slate-500">
              {OFFICE_ADDRESS}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </footer>
  );
}