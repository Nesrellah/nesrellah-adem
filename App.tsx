import React, { useState, useEffect, useCallback } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  Download,
  Menu,
  X,
  ShieldCheck,
  Code2,
  Send,
  GraduationCap,
  Award,
  Briefcase,
  Shield,
  Copy,
  Check,
  ArrowUpRight,
  Terminal,
  CheckSquare,
  ShoppingBag,
  Dumbbell,
  Usb,
  Activity,
  Lock,
  ShieldAlert,
  ZoomIn,
  Eye,
  CalendarCheck,
  Sparkles,
  BookOpen,
  Star,
  BedDouble,
  Gamepad2,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  EDUCATION,
  QUICK_HIGHLIGHTS,
  SKILL_CATEGORIES,
  SOFT_SKILLS,
  PROJECTS,
  EXPERIENCES,
  CERTIFICATIONS,
} from './constants';
import { Project, Certification } from './types';

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificates', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({
  activeSection,
  onNavClick,
}: {
  activeSection: string;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    onNavClick(e, href);
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/85 backdrop-blur-lg border-b border-slate-800/80 py-3 shadow-lg shadow-slate-950/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <a
            href="#top"
            onClick={(e) => onNavClick(e, '#top')}
            className="flex items-center gap-2.5 group"
            aria-label="Nesrellah Adem Home"
          >
            <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white uppercase mono">
              NA<span className="text-indigo-500">.</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => onNavClick(e, link.href)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-white bg-slate-800/80'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href={PERSONAL_INFO.cvLink}
              download={PERSONAL_INFO.cvFileName}
              className="ml-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-md shadow-indigo-600/20"
            >
              <Download className="w-3.5 h-3.5" />
              CV
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden bg-slate-950/95 backdrop-blur-lg border-b border-slate-800 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-b-0'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleMobileClick(e, link.href)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'text-indigo-400 bg-indigo-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href={PERSONAL_INFO.cvLink}
            download={PERSONAL_INFO.cvFileName}
            onClick={() => setIsOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
};

const SectionHeading = ({
  children,
  subtitle,
  eyebrow,
  align = 'left',
}: {
  children?: React.ReactNode;
  subtitle?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
}) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center flex flex-col items-center' : ''}`}>
    {eyebrow && (
      <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mono mb-3">
        // {eyebrow}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
      {children}
      <span className="text-indigo-500">.</span>
    </h2>
    {subtitle && (
      <p className={`text-slate-400 mt-3 leading-relaxed ${align === 'center' ? 'max-w-xl' : 'max-w-2xl'}`}>
        {subtitle}
      </p>
    )}
    <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-5" />
  </div>
);

const ArgusPreview = () => (
  <div className="relative h-full min-h-[260px] bg-gradient-to-br from-emerald-950/60 via-slate-900 to-indigo-950/60 p-6 sm:p-7 overflow-hidden flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
    <div className="bg-grid absolute inset-0 opacity-30 pointer-events-none" />
    <div className="relative flex items-center justify-between gap-2">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
      </div>
      <span className="text-[11px] mono text-indigo-300 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/25">
        argus · capstone
      </span>
    </div>

    <div className="relative my-6 grid grid-cols-2 gap-3">
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <Usb className="w-4 h-4 text-amber-400" />
          <span className="text-[10px] mono text-amber-300">GUARDED</span>
        </div>
        <p className="text-xs font-semibold text-white">USB Control</p>
        <p className="text-[11px] text-slate-400 mt-0.5">Unauthorized transfer block</p>
      </div>
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span className="text-[10px] mono text-emerald-300">LIVE</span>
        </div>
        <p className="text-xs font-semibold text-white">Endpoint Monitor</p>
        <p className="text-[11px] text-slate-400 mt-0.5">Real-time device telemetry</p>
      </div>
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <Lock className="w-4 h-4 text-indigo-400" />
          <span className="text-[10px] mono text-indigo-300">ENFORCED</span>
        </div>
        <p className="text-xs font-semibold text-white">Policy Engine</p>
        <p className="text-[11px] text-slate-400 mt-0.5">Rule-based data protection</p>
      </div>
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span className="text-[10px] mono text-rose-300">ALERTS</span>
        </div>
        <p className="text-xs font-semibold text-white">Risk Detection</p>
        <p className="text-[11px] text-slate-400 mt-0.5">Endpoint threat visibility</p>
      </div>
    </div>

    <div className="relative flex items-center justify-between text-[11px] mono text-slate-400 pt-3 border-t border-slate-800/80">
      <span>DLP &amp; Endpoint Protection</span>
      <span className="text-emerald-400">AAU Final-Year</span>
    </div>
  </div>
);

const ProjectPreview = ({ project }: { project: Project }) => {
  if (project.category === 'hotel') {
    return (
      <div className="relative h-44 bg-gradient-to-br from-amber-950/60 via-slate-900 to-slate-950 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] mono text-amber-300/90 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
            Luxury · Suite
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            4.9
          </span>
        </div>
        <div className="rounded-xl bg-slate-950/85 border border-slate-800 p-3.5 group-hover:scale-[1.03] transition-transform duration-500">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">The Vesper Grand Ocean Suite</p>
              <p className="text-[10px] text-slate-400 mt-0.5">1 King Bed · 650 sqft · 2 Guests</p>
            </div>
            <span className="text-xs font-bold text-amber-300 mono flex-shrink-0">
              $280<span className="text-[9px] text-slate-400">/nt</span>
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Ocean View', 'Balcony', 'Wi-Fi'].map((a) => (
              <span
                key={a}
                className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
        <BedDouble className="absolute -right-3 -bottom-3 w-20 h-20 text-amber-500/10" />
      </div>
    );
  }

  if (project.category === 'cli') {
    return (
      <div className="relative h-44 bg-gradient-to-br from-orange-950/50 via-slate-900 to-slate-950 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-[10px] mono text-orange-300/90 px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20">
            Java · CLI
          </span>
        </div>
        <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 mono text-[10px] leading-5 space-y-0.5 group-hover:scale-[1.03] transition-transform duration-500">
          <p className="text-slate-500">$ java ShopListOrganizer</p>
          <p className="text-orange-300">[1] Manage Categories</p>
          <p className="text-slate-300">[2] Add / Organize Item</p>
          <p className="text-emerald-400">✓ List updated (DSA)</p>
        </div>
        <Terminal className="absolute -right-3 -bottom-3 w-20 h-20 text-orange-500/10" />
      </div>
    );
  }

  if (project.category === 'game') {
    return (
      <div className="relative h-44 bg-gradient-to-br from-violet-950/60 via-slate-900 to-slate-950 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] mono text-violet-300/90 px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/20">
            Console · 2P
          </span>
          <span className="text-[10px] mono text-emerald-400">Turn: X</span>
        </div>
        <div className="flex items-center justify-center group-hover:scale-[1.05] transition-transform duration-500">
          <div className="grid grid-cols-3 gap-1.5 bg-slate-950/90 p-2.5 rounded-xl border border-slate-800">
            {['1', 'X', '3', '4', 'O', '6', 'X', '8', '9'].map((cell, i) => (
              <div
                key={i}
                className={`w-8 h-7 rounded-md flex items-center justify-center text-xs font-bold mono border ${
                  cell === 'X'
                    ? 'bg-indigo-500/15 border-indigo-500/35 text-indigo-300'
                    : cell === 'O'
                    ? 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
        </div>
        <Gamepad2 className="absolute -right-3 -bottom-3 w-20 h-20 text-violet-500/10" />
      </div>
    );
  }

  if (project.category === 'habit') {
    return (
      <div className="relative h-48 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950/60 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-[10px] mono text-blue-300 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/25">
            N× / week · Cadence
          </span>
        </div>
        <div className="space-y-2 mt-2 group-hover:scale-[1.03] transition-transform duration-500">
          {[
            { name: 'Study', ratio: '3/3', dots: [true, true, true, false, false, false, false], done: true },
            { name: 'Gym', ratio: '2/2', dots: [false, true, false, false, true, false, false], done: true },
            { name: 'Read', ratio: '3/5', dots: [true, false, true, true, false, false, false], done: false },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-slate-950/85 border border-slate-800"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    row.done ? 'bg-blue-400' : 'bg-slate-600'
                  }`}
                />
                <span className="text-[11px] font-medium text-slate-200">{row.name}</span>
              </div>
              <div className="flex items-center gap-1">
                {row.dots.map((filled, idx) => (
                  <span
                    key={idx}
                    className={`w-2.5 h-2.5 rounded-[3px] ${
                      filled ? 'bg-blue-500' : 'bg-slate-800 border border-slate-700/60'
                    }`}
                  />
                ))}
              </div>
              <span
                className={`text-[10px] mono font-semibold ${
                  row.done ? 'text-blue-400' : 'text-slate-400'
                }`}
              >
                {row.ratio}
              </span>
            </div>
          ))}
        </div>
        <CalendarCheck className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-500/10" />
      </div>
    );
  }

  if (project.category === 'fullstack') {
    return (
      <div className="relative h-48 bg-gradient-to-br from-indigo-950/90 via-slate-900 to-slate-950 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-[10px] mono text-indigo-300/80 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
            RBAC · Dashboard
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-3 group-hover:scale-[1.03] transition-transform duration-500">
          {['To Do', 'In Progress', 'Done'].map((col, i) => (
            <div key={col} className="rounded-lg bg-slate-900/90 border border-slate-800 p-2.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                  {col}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    i === 0 ? 'bg-amber-400' : i === 1 ? 'bg-indigo-400' : 'bg-emerald-400'
                  }`}
                />
              </div>
              <div className="h-2 rounded bg-slate-800 w-full" />
              <div className="h-2 rounded bg-slate-800/70 w-3/4" />
              {i < 2 && <div className="h-5 rounded bg-indigo-500/15 border border-indigo-500/20" />}
            </div>
          ))}
        </div>
        <CheckSquare className="absolute -right-4 -bottom-4 w-24 h-24 text-indigo-500/10" />
      </div>
    );
  }

  if (project.category === 'web') {
    return (
      <div className="relative h-48 bg-gradient-to-br from-purple-950/80 via-slate-900 to-slate-950 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-[10px] mono text-purple-300/80 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
            Flask · Storefront
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-3 group-hover:scale-[1.03] transition-transform duration-500">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-lg bg-slate-900/90 border border-slate-800 p-2 flex flex-col gap-2"
            >
              <div className="h-12 rounded-md bg-gradient-to-br from-purple-500/20 to-indigo-500/10 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-purple-300/60" />
              </div>
              <div className="h-1.5 rounded bg-slate-700 w-4/5" />
              <div className="h-1.5 rounded bg-indigo-400/50 w-1/2" />
            </div>
          ))}
        </div>
        <ShoppingBag className="absolute -right-4 -bottom-4 w-24 h-24 text-purple-500/10" />
      </div>
    );
  }

  return (
    <div className="relative h-48 bg-gradient-to-br from-cyan-950/70 via-slate-900 to-slate-950 p-5 overflow-hidden border-b border-slate-800/80 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
        </div>
        <span className="text-[10px] mono text-cyan-300/80 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
          Flutter · Kotlin · Web
        </span>
      </div>
      <div className="flex items-end justify-center gap-4 mt-2 group-hover:scale-[1.03] transition-transform duration-500">
        <div className="w-20 h-28 rounded-t-xl bg-slate-900/95 border border-b-0 border-slate-700 p-2 flex flex-col gap-1.5">
          <div className="w-8 h-1 rounded-full bg-slate-700 mx-auto mb-1" />
          <div className="h-7 rounded bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center">
            <Dumbbell className="w-3.5 h-3.5 text-cyan-300/80" />
          </div>
          <div className="h-1.5 rounded bg-slate-700 w-full" />
          <div className="h-1.5 rounded bg-slate-800 w-3/4" />
          <div className="h-4 rounded bg-indigo-500/20 mt-auto" />
        </div>
        <div className="w-40 h-24 rounded-t-xl bg-slate-900/90 border border-b-0 border-slate-700 p-2.5 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-[8px] mono text-slate-400">WORKOUT PLAN</span>
            <span className="text-[8px] mono text-emerald-400">ACTIVE</span>
          </div>
          <div className="grid grid-cols-5 gap-1 items-end h-10">
            {[45, 70, 55, 90, 65].map((h, idx) => (
              <div
                key={idx}
                className="rounded-sm bg-gradient-to-t from-indigo-500/60 to-cyan-400/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
      <Dumbbell className="absolute -right-4 -bottom-4 w-24 h-24 text-cyan-500/10" />
    </div>
  );
};

const ProjectModal = ({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-800 bg-slate-950/80">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                {project.role}
              </span>
              {project.status && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-blue-500/15 text-blue-300 border border-blue-500/30">
                  {project.status}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            {project.subtitle && (
              <p className="text-slate-400 text-sm mt-1">{project.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {project.longDescription && (
            <div className="space-y-3">
              {project.longDescription.map((para, i) => (
                <p key={i} className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          )}

          {project.keyFeatures && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-400 mono mb-3">
                // Key Features
              </h4>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-300 text-sm"
                  >
                    <Check className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.engineeringHighlights && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400 mono mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.engineeringHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/90 text-slate-300 text-sm leading-relaxed"
                  >
                    <span className="text-emerald-400 font-bold mt-0.5">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-2.5">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700/60 text-slate-200 text-xs font-medium mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          {project.githubUrl && (
            <div className="pt-4 border-t border-slate-800">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-indigo-600 text-white rounded-xl font-semibold text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CertificateModal = ({
  cert,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: {
  cert: Certification;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev();
      if (hasMultiple && e.key === 'ArrowRight') onNext();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext, hasMultiple]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.name} certificate`}
    >
      <div
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-800 bg-slate-950/70">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-lg sm:text-xl font-bold text-white">{cert.name}</h3>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                  cert.category === 'certification'
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                    : 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25'
                }`}
              >
                {cert.status}
              </span>
            </div>
            <p className="text-slate-400 text-sm">
              {cert.issuer} · <span className="text-slate-300">{cert.date}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden p-3 sm:p-5">
          <img
            src={cert.image}
            alt={`${cert.name} issued by ${cert.issuer}`}
            className="max-h-[62vh] w-auto max-w-full object-contain rounded-lg shadow-xl"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/90 hover:bg-indigo-600 border border-slate-700 text-white transition-colors shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/90 hover:bg-indigo-600 border border-slate-700 text-white transition-colors shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-t border-slate-800 bg-slate-950/70">
          <div className="text-xs text-slate-400 space-y-0.5">
            {cert.note && <p className="text-slate-300">{cert.note}</p>}
            {cert.credentialId && (
              <p className="mono text-slate-500">ID: {cert.credentialId}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Full Image
            </a>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Verify
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [certFilter, setCertFilter] = useState<'all' | 'certification' | 'ctf'>('all');
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProject = PROJECTS.find((p) => p.featured);
  const coreProjects = PROJECTS.filter((p) => !p.featured && p.tier !== 'practice');
  const practiceProjects = PROJECTS.filter((p) => p.tier === 'practice');

  const filteredCerts =
    certFilter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === certFilter);

  const certCount = CERTIFICATIONS.filter((c) => c.category === 'certification').length;
  const ctfCount = CERTIFICATIONS.filter((c) => c.category === 'ctf').length;

  useEffect(() => {
    const sectionIds = ['top', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleCloseModal = useCallback(() => setSelectedCertIndex(null), []);
  const handlePrevCert = useCallback(() => {
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredCerts.length) % filteredCerts.length
    );
  }, [filteredCerts.length]);
  const handleNextCert = useCallback(() => {
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredCerts.length
    );
  }, [filteredCerts.length]);

  const selectedCert =
    selectedCertIndex !== null && filteredCerts[selectedCertIndex]
      ? filteredCerts[selectedCertIndex]
      : null;

  return (
    <div id="top" className="min-h-screen bg-slate-950 text-slate-100 relative overflow-x-clip">
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-24 overflow-hidden">
        <div className="bg-grid absolute inset-0 -z-20 opacity-40" />
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-16 left-1/4 w-80 h-80 bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[130px]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs sm:text-sm font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PERSONAL_INFO.availability}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-[1.08]">
              Building <span className="gradient-text">secure</span> &amp; <br className="hidden sm:block" />
              reliable software systems.
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Hi, I&apos;m <span className="text-white font-semibold">{PERSONAL_INFO.name}</span> — a{' '}
              <span className="text-slate-200">{PERSONAL_INFO.title}</span> focused on{' '}
              <span className="text-slate-200">{PERSONAL_INFO.specialization}</span>, crafting
              database-driven applications with security built in from the ground up.
            </p>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <a
                href="#projects"
                onClick={(e) => handleNavClick(e, '#projects')}
                className="px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-indigo-600/25 flex items-center gap-2"
              >
                View Projects <Code2 className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="px-7 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all border border-slate-700/80 hover:border-slate-600 flex items-center gap-2"
              >
                Get in Touch <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.cvLink}
                download={PERSONAL_INFO.cvFileName}
                className="px-7 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold rounded-xl transition-all border border-slate-800 hover:border-indigo-500/40 flex items-center gap-2"
              >
                Download CV <Download className="w-4 h-4" />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap justify-center items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 text-sm transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 text-sm transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TryHackMe profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/40 text-sm transition-colors"
              >
                <Shield className="w-4 h-4" />
                <span>TryHackMe</span>
              </a>
              <a
                href={PERSONAL_INFO.cvLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Preview CV PDF"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/40 text-sm transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>View CV</span>
              </a>
            </div>

            {/* Highlights Strip */}
            <div className="mt-16 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {QUICK_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm text-center"
                >
                  <p className="text-xl sm:text-2xl font-bold text-white mono">{item.value}</p>
                  <p className="text-xs text-slate-400 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900/40 border-y border-slate-800/60 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl shadow-indigo-950/20">
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mono">
                    <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                    nesrellah.ts
                  </div>
                  <div className="w-10" />
                </div>
                <div className="p-6 text-sm mono leading-7 overflow-x-auto">
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-sky-300">engineer</span>{' '}
                    <span className="text-slate-400">=</span>{' '}
                    <span className="text-slate-300">&#123;</span>
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">name</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-emerald-300">&quot;Nesrellah Adem&quot;</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">role</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-emerald-300">&quot;Software Engineer&quot;</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">stream</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-emerald-300">&quot;Cybersecurity&quot;</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">university</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-emerald-300">&quot;Addis Ababa University&quot;</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">graduation</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-amber-300">2027</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">focus</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-slate-300">[</span>
                    <span className="text-emerald-300">&quot;Full-Stack&quot;</span>,{' '}
                    <span className="text-emerald-300">&quot;UI/UX&quot;</span>,{' '}
                    <span className="text-emerald-300">&quot;Security&quot;</span>
                    <span className="text-slate-300">]</span>,
                  </p>
                  <p className="pl-5">
                    <span className="text-indigo-300">finalProject</span>
                    <span className="text-slate-400">:</span>{' '}
                    <span className="text-emerald-300">&quot;ARGUS&quot;</span>,
                  </p>
                  <p>
                    <span className="text-slate-300">&#125;;</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Profile" subtitle="Based in Addis Ababa, Ethiopia">
                About Me
              </SectionHeading>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                {PERSONAL_INFO.summary}
              </p>

              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
                    Education
                  </p>
                  <p className="text-white font-semibold text-sm">{EDUCATION.institution}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{EDUCATION.period}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
                    Specialization
                  </p>
                  <p className="text-white font-semibold text-sm">Full-Stack &amp; Security</p>
                  <p className="text-slate-400 text-xs mt-0.5">UI/UX, APIs, PKI &amp; Endpoints</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
                    Location
                  </p>
                  <p className="text-white font-semibold text-sm">Addis Ababa</p>
                  <p className="text-slate-400 text-xs mt-0.5">Ethiopia</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 mb-3">
                  Soft Skills
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {SOFT_SKILLS.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300 text-sm font-medium"
                    >
                      <span className="text-indigo-400">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Capabilities"
            subtitle="Technologies, design tools, and security practices I use to build maintainable applications."
          >
            Technical Skills
          </SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.category}
                className="group p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/50 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-950/30"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-500 transition-all">
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-4">{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 text-slate-200 text-xs font-medium group-hover:border-slate-600/80 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-slate-900/40 border-y border-slate-800/60 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Experience"
            subtitle="Practical full-stack engineering, UI/UX design, and cybersecurity experience."
          >
            Experience
          </SectionHeading>
          <div className="max-w-4xl space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <div key={`${exp.company}-${idx}`} className="relative pl-8 sm:pl-10">
                {idx < EXPERIENCES.length - 1 && (
                  <div className="absolute left-3 top-2 bottom-[-2rem] w-px bg-slate-800" />
                )}
                <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center shadow-md shadow-indigo-500/20">
                  {exp.type === 'security' ? (
                    <Shield className="w-3 h-3 text-indigo-400" />
                  ) : (
                    <Briefcase className="w-3 h-3 text-indigo-400" />
                  )}
                </div>

                <div className="bg-slate-950/80 p-6 sm:p-7 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition-all">
                  <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                      <p className="text-indigo-400 font-medium text-sm sm:text-base mt-0.5">
                        {exp.title}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                      {exp.period}
                    </span>
                  </div>

                  {exp.summary && (
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      {exp.summary}
                    </p>
                  )}

                  <ul className="space-y-2.5 mb-5">
                    {exp.description.map((item) => (
                      <li key={item} className="flex gap-2.5 text-slate-300 text-sm leading-relaxed">
                        <span className="text-indigo-500 font-bold mt-0.5">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300 text-xs font-medium mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="[&>div]:mb-0">
              <SectionHeading
                eyebrow="Selected Work"
                subtitle="Endpoint security research, full-stack web platforms, and cross-platform mobile apps."
              >
                Projects
              </SectionHeading>
            </div>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-indigo-500/50 text-white rounded-xl transition-all font-semibold text-sm group"
            >
              <Github className="w-4 h-4 text-indigo-400" />
              <span>More on GitHub</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Featured Senior Capstone: ARGUS */}
          {featuredProject && (
            <article className="mb-10 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-indigo-500/40 overflow-hidden transition-all shadow-xl shadow-indigo-950/10">
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <ArgusPreview />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                        {featuredProject.status}
                      </span>
                      <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
                        {featuredProject.role}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {featuredProject.title}
                      {featuredProject.subtitle && (
                        <span className="text-slate-400 font-medium text-lg sm:text-xl">
                          {' '}— {featuredProject.subtitle}
                        </span>
                      )}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-4 mb-6">
                      {featuredProject.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 mb-2.5">
                      Core Focus
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-slate-800/90 border border-slate-700/60 text-slate-200 text-xs font-medium mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                      <span className="text-xs text-slate-400 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-indigo-400" />
                        Senior Software Engineering capstone · Addis Ababa University
                      </span>
                      {featuredProject.githubUrl && (
                        <a
                          href={featuredProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-semibold text-sm transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          View Repo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Other Completed Projects */}
          <div className="grid md:grid-cols-2 gap-7">
            {coreProjects.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col h-full rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden hover:border-indigo-500/50 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-950/30"
              >
                <ProjectPreview project={project} />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-indigo-400 text-xs font-semibold uppercase tracking-wider">
                      {project.role}
                    </span>
                    {project.status && (
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-[10px] font-semibold uppercase tracking-wider">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-blue-400/90 text-xs font-medium mb-3">
                      {project.subtitle}
                    </p>
                  )}
                  <p className={`text-slate-400 text-sm leading-relaxed mb-5 flex-1 ${!project.subtitle ? 'mt-2' : ''}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/50 text-slate-300 text-[11px] font-medium mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2.5">
                    {project.longDescription && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-all"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>View Case Study</span>
                      </button>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-3 bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white rounded-xl font-semibold text-sm transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Source Code</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Frontend Practice & CLI Foundations */}
          {practiceProjects.length > 0 && (
            <div className="mt-14">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mono">
                  // Practice &amp; CLI Foundations
                </span>
                <div className="h-px flex-1 bg-slate-800" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {practiceProjects.map((project) => (
                  <article
                    key={project.title}
                    className="group flex flex-col h-full rounded-2xl bg-slate-900/60 border border-slate-800/90 overflow-hidden hover:border-indigo-500/40 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-950/25"
                  >
                    <ProjectPreview project={project} />
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-indigo-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                        {project.role}
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h3>
                      {project.subtitle && (
                        <p className="text-slate-500 text-xs mt-0.5 mb-3">{project.subtitle}</p>
                      )}
                      <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700/50 text-slate-300 text-[10px] font-medium mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-full gap-2 px-4 py-2.5 bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white rounded-xl font-semibold text-xs transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>View Source Code</span>
                          <ExternalLink className="w-3 h-3 opacity-80" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section
        id="certifications"
        className="py-20 bg-slate-900/40 border-y border-slate-800/60 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Education + TryHackMe Row */}
          <div className="mb-16">
            <SectionHeading eyebrow="Academic Background">Education</SectionHeading>
            <div className="grid lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 p-6 sm:p-7 rounded-2xl bg-slate-950/90 border border-slate-800 relative overflow-hidden group hover:border-indigo-500/40 transition-all">
                <GraduationCap className="absolute -right-4 -bottom-4 w-32 h-32 text-indigo-500/10 group-hover:text-indigo-500/15 transition-colors" />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                      {EDUCATION.period}
                    </span>
                    <span className="text-emerald-400 text-xs font-semibold">
                      {EDUCATION.status}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{EDUCATION.degree}</h3>
                  <p className="text-indigo-400 font-medium text-sm mt-1">
                    {EDUCATION.stream}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-sm">
                    <span className="text-slate-200 font-medium">{EDUCATION.institution}</span>
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <MapPin className="w-4 h-4 text-slate-500" />
                      {EDUCATION.location}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={PERSONAL_INFO.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between p-6 rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-emerald-500/40 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Shield className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                </div>
                <div className="mt-6">
                  <h4 className="text-white text-lg font-bold group-hover:text-emerald-400 transition-colors">
                    TryHackMe Profile
                  </h4>
                  <p className="text-slate-400 text-sm mono mt-0.5">@thenasrijr</p>
                  <p className="text-xs text-slate-500 mt-2">
                    Hands-on cybersecurity labs &amp; Advent of Cyber challenges
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Certificates & CTF Gallery */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
              <div className="[&>div]:mb-0">
                <SectionHeading
                  eyebrow="Credentials & CTFs"
                  subtitle="Click any certificate to inspect it in full size."
                >
                  Certificates
                </SectionHeading>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all' as const, label: `All (${CERTIFICATIONS.length})` },
                  { id: 'certification' as const, label: `Certifications (${certCount})` },
                  { id: 'ctf' as const, label: `CTFs & Events (${ctfCount})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCertFilter(tab.id);
                      setSelectedCertIndex(null);
                    }}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all border ${
                      certFilter === tab.id
                        ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20'
                        : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredCerts.map((cert, idx) => (
                <button
                  key={cert.name}
                  type="button"
                  onClick={() => setSelectedCertIndex(idx)}
                  className="group text-left flex flex-col rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-indigo-500/50 overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/30 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <div className="relative aspect-[4/3] w-full bg-slate-900 overflow-hidden border-b border-slate-800/80 p-2 flex items-center justify-center">
                    <img
                      src={cert.image}
                      alt={cert.name}
                      loading="lazy"
                      className="w-full h-full object-contain rounded transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/45 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-semibold shadow-lg">
                        <ZoomIn className="w-3.5 h-3.5" />
                        View
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3 w-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            cert.category === 'certification'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                          }`}
                        >
                          <Award className="w-3 h-3" />
                          {cert.status}
                        </span>
                        <span className="text-[11px] text-slate-500 mono">{cert.date}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                        {cert.name}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{cert.issuer}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-indigo-950/40 via-slate-900/90 to-purple-950/40 rounded-3xl p-8 sm:p-12 md:p-14 border border-slate-800 relative overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative">
              <SectionHeading
                align="center"
                eyebrow="Contact"
                subtitle="Interested in collaborating, discussing a software engineering role, or connecting on cybersecurity? Reach out anytime."
              >
                Get In Touch
              </SectionHeading>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10">
                <div className="flex items-center justify-between gap-2 p-4 bg-slate-950/90 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all">
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-slate-500 text-[11px] uppercase font-semibold tracking-wider">
                        Email
                      </p>
                      <p className="text-white text-sm font-medium truncate">{PERSONAL_INFO.email}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 p-4 bg-slate-950/90 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all">
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="text-slate-500 text-[11px] uppercase font-semibold tracking-wider">
                        Phone
                      </p>
                      <p className="text-white text-sm font-medium truncate">{PERSONAL_INFO.phone}</p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex-shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <a
                  href={PERSONAL_INFO.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-2 lg:col-span-1 flex items-center gap-3 p-4 bg-slate-950/90 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all group"
                >
                  <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Send className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-slate-500 text-[11px] uppercase font-semibold tracking-wider">
                      Telegram
                    </p>
                    <p className="text-white text-sm font-medium">@{PERSONAL_INFO.telegram}</p>
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-3">
                <a
                  href={PERSONAL_INFO.cvLink}
                  download={PERSONAL_INFO.cvFileName}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-all shadow-lg"
                >
                  Download CV <Download className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.cvLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-white font-semibold rounded-full transition-colors"
                >
                  Preview CV <Eye className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-3.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-white rounded-full transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-3.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-white rounded-full transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TryHackMe"
                  className="p-3.5 bg-slate-800/90 hover:bg-emerald-600/20 border border-slate-700 hover:border-emerald-500/40 text-white hover:text-emerald-400 rounded-full transition-colors"
                >
                  <Shield className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-indigo-500" />
              <span className="text-base font-bold text-white mono uppercase">
                {PERSONAL_INFO.name}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-xs text-slate-500 uppercase font-semibold tracking-widest">
              <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="hover:text-indigo-400 transition-colors">
                About
              </a>
              <a href="#experience" onClick={(e) => handleNavClick(e, '#experience')} className="hover:text-indigo-400 transition-colors">
                Experience
              </a>
              <a href="#projects" onClick={(e) => handleNavClick(e, '#projects')} className="hover:text-indigo-400 transition-colors">
                Projects
              </a>
              <a href="#certifications" onClick={(e) => handleNavClick(e, '#certifications')} className="hover:text-indigo-400 transition-colors">
                Certificates
              </a>
              <a
                href={PERSONAL_INFO.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                TryHackMe
              </a>
            </div>

            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <CertificateModal
          cert={selectedCert}
          onClose={handleCloseModal}
          onPrev={handlePrevCert}
          onNext={handleNextCert}
          hasMultiple={filteredCerts.length > 1}
        />
      )}
    </div>
  );
};

export default App;
