import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sparkles, Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import logo from "../assets/logo.png";

const VEHICLE_ITEMS = [
  {
    href: "#grevol-cargo-showcase",
    label: "Grevol Cargo L5 (EVAUM D016)",
    subtitle: "16 kWh • 180 km Range • 170 cu ft",
  },
  {
    href: "#grevol-loader",
    label: "Grevol Loader L5",
    subtitle: "750 kg L5N Cargo Loader",
  },
  {
    href: "#catalog",
    label: "Mayuri L5 EV Fleet",
    subtitle: "Rattan Cargo & Closed Body",
  },
];

const NAV_ITEMS = [
  {
    href: "#comparison",
    label: "Spec Comparison",
    type: "default",
    isRoute: false,
  },
  {
    href: "#services",
    label: "Commercial EV Support",
    type: "default",
    isRoute: false,
  },
  {
    href: "#other-services",
    label: "Advanced Solutions",
    type: "emerald",
    isRoute: false,
  },
  {
    href: "#calculator",
    label: "ROI Calculator",
    type: "default",
    isRoute: false,
  },
  {
    href: "/online-services",
    label: "Online Services",
    type: "sky",
    isRoute: true,
  },
];

const TRACKED_SECTIONS = [
  "#grevol-cargo-showcase",
  "#grevol-loader",
  "#catalog",
  ...NAV_ITEMS.filter((item) => !item.isRoute).map((item) => item.href),
];

const NAVBAR_OFFSET = 72;

export default function Navbar({ openEnquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vehiclesOpen, setVehiclesOpen] = useState(false);
  const [mobileVehiclesOpen, setMobileVehiclesOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#grevol-cargo-showcase");

  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);
  const scrollLockTimerRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();

  const effectiveActiveLink =
    location.pathname === "/online-services" ? "/online-services" : activeLink;

  const isVehicleSectionActive =
    effectiveActiveLink === "#grevol-cargo-showcase" ||
    effectiveActiveLink === "#grevol-loader" ||
    effectiveActiveLink === "#catalog";

  const clearHoverTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleDesktopMouseEnter = () => {
    clearHoverTimer();
    setVehiclesOpen(true);
  };

  const handleDesktopMouseLeave = () => {
    clearHoverTimer();
    closeTimerRef.current = setTimeout(() => {
      setVehiclesOpen(false);
    }, 120);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setVehiclesOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setVehiclesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearHoverTimer();
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (e) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () =>
      mediaQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (location.pathname === "/online-services") {
      return;
    }

    let rafId = null;

    const handleIntersect = (entries) => {
      if (isProgrammaticScrollRef.current) return;

      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

      if (visibleEntries.length > 0) {
        setActiveLink(`#${visibleEntries[0].target.id}`);
      }
    };

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: `-${NAVBAR_OFFSET + 8}px 0px -52% 0px`,
      threshold: [0.05, 0.25],
    });

    TRACKED_SECTIONS.forEach((selector) => {
      const element = document.querySelector(selector);
      if (element) observer.observe(element);
    });

    const handleScrollTop = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (isProgrammaticScrollRef.current) return;

        const firstSection = document.querySelector("#grevol-cargo-showcase");
        if (
          firstSection &&
          window.scrollY < firstSection.offsetTop - NAVBAR_OFFSET - 80
        ) {
          setActiveLink("");
        }
      });
    };

    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = useCallback((href) => {
    isProgrammaticScrollRef.current = true;
    if (scrollLockTimerRef.current) {
      clearTimeout(scrollLockTimerRef.current);
    }

    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const targetElement = document.querySelector(href);
      if (targetElement) {
        const elementTop = targetElement.getBoundingClientRect().top;
        const offsetPosition = Math.max(
          0,
          elementTop + window.scrollY - NAVBAR_OFFSET,
        );

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }

    scrollLockTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 750);
  }, []);

  const handleSectionClick = useCallback(
    (e, href) => {
      e.preventDefault();
      clearHoverTimer();
      setActiveLink(href === "#top" ? "" : href);
      setMobileMenuOpen(false);
      setVehiclesOpen(false);

      if (location.pathname !== "/") {
        navigate("/");
        window.requestAnimationFrame(() => {
          setTimeout(() => scrollToSection(href), 80);
        });
      } else {
        scrollToSection(href);
      }
    },
    [location.pathname, navigate, scrollToSection],
  );

  const handleEnquiryClick = useCallback(() => {
    clearHoverTimer();
    setMobileMenuOpen(false);
    setVehiclesOpen(false);
    openEnquiry(
      "General Enquiry / Online Services",
      "Sky Tech Net Service Request",
    );
  }, [openEnquiry]);

  const getDesktopLinkStyles = (type, isActive) => {
    if (type === "emerald") {
      return `text-emerald-700 hover:text-emerald-800 font-bold inline-flex items-center gap-1.5 transition-colors ${
        isActive ? "text-emerald-800" : ""
      }`;
    }
    if (type === "sky") {
      return `text-sky-700 hover:text-sky-800 font-bold inline-flex items-center gap-1.5 transition-colors ${
        isActive ? "text-sky-800" : ""
      }`;
    }
    return `hover:text-sky-600 transition-colors ${
      isActive ? "text-sky-600" : "text-slate-700"
    }`;
  };

  const getMobileLinkStyles = (type, isActive) => {
    if (type === "emerald") {
      return `text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-2.5 transition-colors ${
        isActive ? "text-emerald-300" : ""
      }`;
    }
    if (type === "sky") {
      return `text-sky-400 hover:text-sky-300 font-bold flex items-center gap-2.5 transition-colors ${
        isActive ? "text-sky-300" : ""
      }`;
    }
    return `flex items-center transition-colors ${
      isActive
        ? "text-sky-400 font-bold"
        : "text-slate-200 hover:text-sky-400 font-semibold"
    }`;
  };

  const getUnderlineColor = (type) => {
    if (type === "emerald") return "bg-emerald-600";
    return "bg-sky-600";
  };

  const renderDesktopNavItem = (item) => {
    const isActive = effectiveActiveLink === item.href;

    const innerContent = (
      <>
        {item.type === "emerald" && (
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        )}
        {item.type === "sky" && (
          <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0" />
        )}

        <span>{item.label}</span>

        <span
          className={`absolute left-0 bottom-0 h-0.5 w-full rounded-full transition-transform duration-300 ease-out origin-left ${getUnderlineColor(
            item.type,
          )} ${isActive ? "scale-x-100" : "scale-x-0"}`}
        />
      </>
    );

    if (item.isRoute) {
      return (
        <Link
          key={item.href}
          to={item.href}
          onClick={() => {
            setActiveLink(item.href);
            setMobileMenuOpen(false);
            setVehiclesOpen(false);
          }}
          className={`relative py-1.5 whitespace-nowrap ${getDesktopLinkStyles(item.type, isActive)}`}
        >
          {innerContent}
        </Link>
      );
    }

    return (
      <a
        key={item.href}
        href={item.href}
        onClick={(e) => handleSectionClick(e, item.href)}
        className={`relative py-1.5 whitespace-nowrap ${getDesktopLinkStyles(item.type, isActive)}`}
      >
        {innerContent}
      </a>
    );
  };

  const renderMobileNavItem = (item) => {
    const isActive = effectiveActiveLink === item.href;

    const content = (
      <>
        {item.type === "emerald" && (
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
        )}
        {item.type === "sky" && (
          <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
        )}
        <span className="truncate">{item.label}</span>
      </>
    );

    if (item.isRoute) {
      return (
        <Link
          key={item.href}
          to={item.href}
          onClick={() => {
            setActiveLink(item.href);
            setMobileMenuOpen(false);
            setVehiclesOpen(false);
          }}
          className={`rounded-xl px-3.5 py-2.5 text-sm sm:text-base ${getMobileLinkStyles(item.type, isActive)} ${
            isActive ? "bg-slate-800/90" : "hover:bg-slate-800/60"
          }`}
        >
          {content}
        </Link>
      );
    }

    return (
      <a
        key={item.href}
        href={item.href}
        onClick={(e) => handleSectionClick(e, item.href)}
        className={`rounded-xl px-3.5 py-2.5 text-sm sm:text-base ${getMobileLinkStyles(item.type, isActive)} ${
          isActive ? "bg-slate-800/90" : "hover:bg-slate-800/60"
        }`}
      >
        {content}
      </a>
    );
  };

  return (
    <header className="sticky top-0 inset-x-0 z-40 m-0 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 lg:bg-white/95 lg:border-slate-200/90 lg:shadow-sm lg:supports-backdrop-filter:bg-white/85">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleSectionClick(e, "#top")}
          aria-label="Sky Tech Net Solutions Home"
          className="relative z-50 shrink-0 flex items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <img
            src={logo}
            alt="Sky Tech Net Solutions logo"
            width={60}
            height={44}
            className="h-9 sm:h-10 lg:h-11 w-auto object-contain rounded-lg bg-white/95 p-0.5 lg:bg-transparent lg:p-0 cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
          />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-semibold min-w-0"
        >
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleDesktopMouseEnter}
            onMouseLeave={handleDesktopMouseLeave}
          >
            <button
              type="button"
              onClick={() => setVehiclesOpen((prev) => !prev)}
              aria-expanded={vehiclesOpen}
              aria-haspopup="menu"
              className={`relative py-1.5 inline-flex items-center gap-1 whitespace-nowrap hover:text-sky-600 transition-colors cursor-pointer ${
                isVehicleSectionActive ? "text-sky-600" : "text-slate-700"
              }`}
            >
              <span>Vehicles</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  vehiclesOpen ? "rotate-180" : ""
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-0.5 w-full rounded-full bg-sky-600 transition-transform duration-300 ease-out origin-left ${
                  isVehicleSectionActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>

            <div
              role="menu"
              className={`absolute left-0 top-full pt-1.5 w-64 z-50 transition-all duration-200 origin-top ${
                vehiclesOpen
                  ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                  : "opacity-0 -translate-y-1 scale-95 pointer-events-none"
              }`}
            >
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-2 space-y-1">
                {VEHICLE_ITEMS.map((vItem) => {
                  const isSubActive = effectiveActiveLink === vItem.href;
                  return (
                    <a
                      key={vItem.href}
                      href={vItem.href}
                      role="menuitem"
                      onClick={(e) => handleSectionClick(e, vItem.href)}
                      className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                        isSubActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-800 hover:bg-slate-50 hover:text-sky-600"
                      }`}
                    >
                      <p className="text-sm font-bold">{vItem.label}</p>
                      <p className="text-xs text-slate-500 font-normal mt-0.5">
                        {vItem.subtitle}
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {NAV_ITEMS.map((item) => renderDesktopNavItem(item))}
        </nav>

        {/* Desktop CTA + Small-Device Hamburger Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleEnquiryClick}
            className="hidden lg:inline-flex items-center gap-1.5 xl:gap-2 bg-sky-600 hover:bg-sky-700 active:scale-[0.98] text-white text-xs xl:text-sm font-bold px-3.5 xl:px-5 py-2.5 rounded-xl shadow-sm transition-all duration-150 cursor-pointer whitespace-nowrap"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="relative z-50 lg:hidden p-2.5 rounded-xl bg-slate-800/90 text-white hover:bg-slate-700 active:scale-95 transition-all cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Full-Featured Dark Mobile Drawer With Zero White Space */}
      <div
        className={`lg:hidden fixed inset-x-0 top-0 bottom-0 z-40 transition-opacity duration-200 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
        />

        <nav
          aria-label="Mobile Navigation"
          className={`relative z-10 mt-18 w-full bg-slate-950 border-b border-slate-800 shadow-2xl max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain transition-transform duration-200 ease-out ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-2"
          }`}
        >
          <div className="p-3.5 sm:p-4 flex flex-col space-y-1 bg-slate-950">
            {/* Vehicles Accordion */}
            <div className="border-b border-slate-800/90 pb-2 mb-1">
              <button
                type="button"
                onClick={() => setMobileVehiclesOpen((prev) => !prev)}
                aria-expanded={mobileVehiclesOpen}
                className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm sm:text-base font-semibold cursor-pointer transition-colors ${
                  isVehicleSectionActive
                    ? "text-sky-400 bg-slate-800/70"
                    : "text-slate-200 hover:bg-slate-800/50 hover:text-sky-400"
                }`}
              >
                <span>Vehicles</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    mobileVehiclesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  mobileVehiclesOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-3 pl-3 border-l border-sky-500/40 space-y-1 py-1.5">
                    {VEHICLE_ITEMS.map((vItem) => (
                      <a
                        key={vItem.href}
                        href={vItem.href}
                        onClick={(e) => handleSectionClick(e, vItem.href)}
                        className={`block rounded-xl px-3 py-2 transition-colors ${
                          effectiveActiveLink === vItem.href
                            ? "bg-sky-500/15 text-sky-300 font-bold"
                            : "text-slate-300 hover:bg-slate-800/60 hover:text-sky-300 font-semibold"
                        }`}
                      >
                        <p className="text-xs sm:text-sm">{vItem.label}</p>
                        <p className="text-[11px] sm:text-xs text-slate-400 font-normal mt-0.5">
                          {vItem.subtitle}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {NAV_ITEMS.map((item) => renderMobileNavItem(item))}

            <div className="pt-3 pb-1">
              <button
                type="button"
                onClick={handleEnquiryClick}
                className="w-full bg-sky-600 hover:bg-sky-500 active:scale-[0.99] text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-sm sm:text-base transition-all cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}