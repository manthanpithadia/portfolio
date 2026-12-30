import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import AIWorkflowComparison from './AIWorkflowComparison';
import ProcessRoadmap from './ProcessRoadmap';
import FounderSection from './FounderSection';
import WorkSection from './WorkSection';
import profilePic from '../assets/images/profile_pic.png';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Brain,
  Calendar,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  FileEdit,
  FileText,
  Flag,
  GitBranch,
  Globe,
  Headset,
  Hourglass,
  Info,
  Lightbulb,
  ListChecks,
  Mail,
  Megaphone,
  MessageCircle,
  Network,
  Play,
  Receipt,
  RefreshCw,
  Repeat,
  RotateCcw,
  Search,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  User,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { EXPLORE_PROJECTS, THEME_COLORS } from '../data/exploreProjects';

const ICON_MAP = {
  mail: Mail,
  contacts: Users,
  chat: MessageCircle,
  target: Target,
  support_agent: Headset,
  monitoring: Activity,
  repeat: Repeat,
  hub: Network,
  hourglass_empty: Hourglass,
  trending_up: TrendingUp,
  person: User,
  edit_note: FileEdit,
  checklist: ListChecks,
  auto_awesome: Sparkles,
  bolt: Zap,
  psychology: Brain,
  task_alt: CheckCircle2,
  check: Check,
  play_arrow: Play,
  hourglass_top: Hourglass,
  replay: RotateCcw,
  assignment_ind: UserCheck,
  database: Database,
  calendar_month: Calendar,
  autorenew: RefreshCw,
  check_circle: CheckCircle2,
  info: Info,
  account_tree: GitBranch,
  notifications_active: Bell,
  web: Globe,
  smartphone: Smartphone,
  headset_mic: Headset,
  campaign: Megaphone,
  settings: Settings,
  description: FileText,
  bar_chart: BarChart3,
  search: Search,
  explore: Compass,
  travel_explore: Compass,
  lightbulb: Lightbulb,
  code: Code2,
  verified_user: ShieldCheck,
  flag: Flag,
  tune: SlidersHorizontal,
  receipt_long: Receipt,
  shield: Shield,
  moving: ArrowUpRight,
};

const Icon = ({ name, className = '', size = 24 }) => {
  const LucideIcon = ICON_MAP[name] || Sparkles;
  return <LucideIcon className={className} size={size} strokeWidth={1.75} aria-hidden="true" />;
};

const DEMO_STEPS = [
  { icon: 'support_agent', title: 'Customer support agent', desc: 'Understands and answers the inquiry' },
  { icon: 'assignment_ind', title: 'Lead qualification agent', desc: "Identifies the customer's requirements" },
  { icon: 'database', title: 'CRM automation', desc: 'Creates or updates the customer record' },
  { icon: 'calendar_month', title: 'Scheduling agent', desc: 'Offers an available consultation' },
  { icon: 'monitoring', title: 'Reporting agent', desc: 'Notifies the team and logs the activity' },
];

const Home = () => {
  // Projects filter & search state
  const [activeCategory, setActiveCategory] = useState('All projects');
  const [searchQuery, setSearchQuery] = useState('');

  // ROI Calculator state
  const [employees, setEmployees] = useState(5);
  const [hours, setHours] = useState(2);
  const [rate, setRate] = useState(25);
  const [reduction, setReduction] = useState(60);

  // Interactive Demo state
  const [demoState, setDemoState] = useState('idle'); // 'idle' | 'running' | 'done'
  const [activeStep, setActiveStep] = useState(-1);
  const timerRef = useRef(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const categories = useMemo(
    () => [
      'All projects',
      'Customer support',
      'Sales & leads',
      'Content',
      'AI assistants',
      'Data & reporting',
    ],
    []
  );

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXPLORE_PROJECTS.filter((p) => {
      const matchesCategory =
        activeCategory === 'All projects' || p.category === activeCategory;
      const matchesSearch =
        !q ||
        [p.title, p.description, p.category, p.status, ...p.stack]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Calculator derived values
  const fmt = useMemo(() => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }), []);
  const safeRate = Math.min(5000, Math.max(0, Number(rate) || 0));
  const savedHours = (employees * hours * 22 * reduction) / 100;
  const savedValue = savedHours * safeRate;
  const annualHours = savedHours * 12;

  const runDemo = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setDemoState('running');
    setActiveStep(0);

    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 250 : 750;
    let current = 0;

    const advance = () => {
      current += 1;
      if (current >= DEMO_STEPS.length) {
        setActiveStep(DEMO_STEPS.length);
        setDemoState('done');
        return;
      }
      setActiveStep(current);
      timerRef.current = setTimeout(advance, delay);
    };

    timerRef.current = setTimeout(advance, delay);
  };

  const handleServiceSelect = (serviceName) => {
    setContactForm((prev) => ({ ...prev, service: serviceName }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const message = `Hi Manthan! I'd like to discuss an AI automation or software opportunity.\n\nName: ${contactForm.name}\nEmail: ${contactForm.email}\nCompany: ${contactForm.company || 'Not provided'}\nInterested in: ${contactForm.service}\n\nBusiness challenge:\n${contactForm.message}`;
    window.open(
      'https://wa.me/918780572995?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <main id="top" className="mx-auto max-w-[1120px] px-6 pt-6 pb-[100px] flex flex-col gap-[104px]">
      {/* Hero */}
      <section className="flex flex-col gap-12" aria-labelledby="hero-title">
        <div className="flex flex-col items-center text-center gap-6 pt-4">
         
          <h1
            id="hero-title"
            className="m-0 font-medium text-ink leading-[1.02] max-w-[980px] tracking-[-0.035em]"
            style={{ fontSize: 'clamp(48px, 7vw, 84px)' }}
          >
            Build a smarter business,<br className="hidden md:inline" /> not a busier one.
          </h1>
          <p className="m-0 max-w-[690px] text-[18px] md:text-[20px] leading-[1.5] text-sub-text">
            Intelligent AI agents, business automation and custom software that work together to simplify operations and help your business grow.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-ink text-white px-[30px] py-[15px] min-h-[52px] font-medium transition-colors hover:bg-primary"
            >
              Discover your AI opportunities
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-full border border-ink bg-white text-ink px-[30px] py-[15px] min-h-[52px] font-medium transition-colors hover:text-primary hover:border-primary"
            >
              See AI in action
            </a>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative min-h-[365px] md:min-h-[420px] bg-[#bfd8ff] rounded-[28px] overflow-hidden flex flex-col items-center justify-center px-6 py-10 gap-7">
          <svg
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
            viewBox="0 0 1100 420"
            preserveAspectRatio="xMidYMid slice"
          >
            <path d="M640 0H1100V300C980 250 940 90 820 70S690 60 640 0Z" fill="#E4E9F0" />
            <path d="M0 230C150 210 200 20 370 30S520 190 690 170S900 120 980 250S1060 390 1100 380V420H0Z" fill="#5B97FA" />
            <path d="M90 420C120 300 260 250 390 300S590 120 750 150S900 300 870 420Z" fill="#1E6BF0" />
            <path d="M0 340C130 280 260 420 420 360S600 290 720 420H0Z" fill="#8FBBFF" />
          </svg>

          <div
            className="relative flex items-center justify-center w-full max-w-[780px] gap-0"
            aria-label="AI connects email, customer relationships and business data to sales, support and operations"
          >
            <div className="flex flex-col gap-3.5 flex-1 max-w-[153px]">
              {[
                { icon: 'mail', label: 'Email' },
                { icon: 'contacts', label: 'CRM' },
                { icon: 'chat', label: 'Messages' },
              ].map((node) => (
                <div
                  key={node.label}
                  className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 min-h-[46px] sm:min-h-[54px] rounded-[10px] sm:rounded-[14px] px-2 sm:px-3.5 py-2 sm:py-3 text-[11px] sm:text-[14px] font-semibold bg-white shadow-[0_14px_26px_#12367120]"
                >
                  <Icon name={node.icon} size={20} className="text-primary bg-[#e9f1ff] p-2 sm:p-2.5 rounded-[8px] sm:rounded-[10px] w-10 h-10 sm:w-10 sm:h-10 shrink-0" />
                  <span>{node.label}</span>
                </div>
              ))}
            </div>

            <div className="h-[104px] sm:h-[132px] flex-[0.36] min-w-[10px] sm:min-w-[24px] max-w-[85px] flex flex-col justify-between relative">
              <span className="w-full h-[2px] bg-white/60 hero-connection-line rotate-[24deg] origin-left" />
              <span className="w-full h-[2px] bg-white/60 hero-connection-line" />
              <span className="w-full h-[2px] bg-white/60 hero-connection-line -rotate-[24deg] origin-left" />
            </div>

            <div className="flex-1 max-w-[270px] min-w-[108px] sm:min-w-[200px] flex flex-col items-center text-center gap-2 sm:gap-[13px] bg-white rounded-[13px] sm:rounded-[20px] px-2 sm:px-4 py-4 sm:py-6 shadow-[0_20px_50px_rgba(9,40,100,0.22)] z-10">
              <span className="w-9 h-9 sm:w-12 sm:h-12 grid place-items-center bg-primary text-white rounded-[11px] sm:rounded-[15px] text-[25px] sm:text-[32px] leading-none">
                ✦
              </span>
              <strong className="text-[16px] sm:text-[24px] tracking-[-0.03em] text-ink">
                Our AI Solution
              </strong>
              <span className="text-[10px] sm:text-[12px] text-sub-text leading-[1.2]">
                Understand · Coordinate · Act
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[12px] font-semibold text-primary bg-[#e9f1ff] px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full">
                <i className="h-1.5 w-1.5 rounded-full bg-primary inline-block" />
                Connected
              </span>
            </div>

            <div className="h-[104px] sm:h-[132px] flex-[0.36] min-w-[10px] sm:min-w-[24px] max-w-[85px] flex flex-col justify-between relative">
              <span className="w-full h-[2px] bg-white/60 hero-connection-line -rotate-[24deg] origin-right" />
              <span className="w-full h-[2px] bg-white/60 hero-connection-line" />
              <span className="w-full h-[2px] bg-white/60 hero-connection-line rotate-[24deg] origin-right" />
            </div>

            <div className="flex flex-col gap-3.5 flex-1 max-w-[153px]">
              {[
                { icon: 'target', label: 'Sales' },
                { icon: 'support_agent', label: 'Support' },
                { icon: 'monitoring', label: 'Operations' },
              ].map((node) => (
                <div
                  key={node.label}
                  className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 min-h-[46px] sm:min-h-[54px] rounded-[10px] sm:rounded-[14px] px-2 sm:px-3.5 py-2 sm:py-3 text-[11px] sm:text-[14px] font-semibold bg-white shadow-[0_14px_26px_#12367120]"
                >
                  <Icon name={node.icon} size={28} className="text-primary bg-[#e9f1ff] p-2 sm:p-2.5 rounded-[8px] sm:rounded-[10px] w-9 h-9 sm:w-11 sm:h-11 shrink-0" />
                  <span>{node.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative bg-ink text-white px-[22px] py-[11px] rounded-full text-[12px] sm:text-[14px] text-center">
            Connected tools. Intelligent automation. Human control.
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="text-center flex flex-col items-center gap-[22px]" id="why-ai">
       
        <h2
          className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em] max-w-[900px]"
          style={{ fontSize: 'clamp(34px, 4.4vw, 46px)' }}
        >
          We don&apos;t just help businesses <span className="text-editorial-muted">use AI.</span>
          <br className="hidden md:inline" /> We help businesses operate with AI.
        </h2>
        <p className="m-0 max-w-[780px] text-[16px] md:text-[18px] leading-[1.6] text-sub-text">
          Today&apos;s AI tools are useful. But your team shouldn&apos;t have to copy information, write prompts, and execute the same tasks by hand every day. We integrate AI into the workflows your business already depends on.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left w-full mt-3.5">
          {[
            { icon: 'repeat', title: 'Repetitive tasks', desc: 'Valuable time spent doing work that could run automatically.' },
            { icon: 'hub', title: 'Disconnected tools', desc: 'Information scattered across emails, spreadsheets and apps.' },
            { icon: 'hourglass_empty', title: 'Missed opportunities', desc: 'Delayed responses, forgotten follow-ups and lost leads.' },
            { icon: 'trending_up', title: 'Scaling challenges', desc: 'More customers create more manual work for your team.' },
          ].map((card) => (
            <article key={card.title} className="bg-surface rounded-[18px] p-[23px] flex flex-col gap-3">
              <Icon name={card.icon} className="text-primary text-[29px]" />
              <h3 className="m-0 text-[20px] font-semibold text-ink">{card.title}</h3>
              <p className="m-0 text-[15px] leading-[1.48] text-sub-text">{card.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Comparison */}
      <AIWorkflowComparison Icon={Icon} />

      {/* Interactive Demo */}
      <section id="demo">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            
            <h2
              className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
            >
              Imagine your business<br className="hidden md:inline" /> working like this.
            </h2>
          </div>
          <p className="m-0 max-w-[420px] text-sub-text">
            A customer sends a message. Instead of waiting for someone to handle every step, a connected system starts working. Try this illustrative example.
          </p>
        </div>

        <div className="rounded-[26px] border border-border-subtle overflow-hidden bg-[#f5f7fa]">
          <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-border-subtle gap-4">
            <div className="font-semibold flex items-center gap-2.5 text-ink">
              <span className="w-[9px] h-[9px] rounded-full bg-primary inline-block" />
              Customer inquiry workflow
            </div>
            <button
              type="button"
              onClick={runDemo}
              disabled={demoState === 'running'}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-white px-[25px] py-[13px] min-h-[46px] text-[15px] font-medium transition-colors hover:bg-primary disabled:opacity-65 disabled:cursor-wait cursor-pointer"
            >
              <Icon name={demoState === 'running' ? 'hourglass_top' : demoState === 'done' ? 'replay' : 'play_arrow'} className="text-[20px]" />
              {demoState === 'running' ? 'Running' : demoState === 'done' ? 'Run again' : 'Run simulation'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.25fr] p-4 md:p-7 gap-4 md:gap-[26px]">
            <div className="rounded-[18px] bg-white p-5 md:p-[22px] flex flex-col gap-4 min-w-0">
              <span className="uppercase text-[12px] tracking-[0.04em] font-semibold text-muted-text">
                Incoming message
              </span>
              <div className="flex gap-2.5 items-start p-[15px] rounded-[14px] bg-[#e7efff]">
                <Icon name="person" className="text-primary text-[22px]" />
                <p className="m-0 text-ink text-[16px] leading-[1.45]">
                  Hi! I&apos;m interested in your services. Can we discuss pricing?
                </p>
              </div>
              <div
                className={`flex gap-2.5 items-start p-[15px] rounded-[14px] bg-[#eef2f6] transition-opacity duration-300 ${
                  demoState === 'done' ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
              >
                <Icon name="auto_awesome" className="text-primary text-[22px]" />
                <p className="m-0 text-ink text-[16px] leading-[1.45]">
                  Absolutely! Let&apos;s arrange a consultation with our team.
                </p>
              </div>
              <p className="m-0 text-[13px] mt-auto text-muted-text">
                This is an interactive simulation, not a live customer conversation.
              </p>
            </div>

            <div className="flex flex-col gap-2.5" aria-label="Workflow steps">
              {DEMO_STEPS.map((step, idx) => {
                const isActive = demoState === 'running' && activeStep === idx;
                const isDone = (demoState === 'running' && activeStep > idx) || demoState === 'done';
                const statusLabel = isActive
                  ? 'Working'
                  : isDone
                  ? 'Done'
                  : demoState === 'running'
                  ? 'Queued'
                  : 'Ready';

                return (
                  <div
                    key={step.title}
                    className={`rounded-[14px] p-3 flex items-center gap-2.5 min-h-[72px] border transition-all duration-200 ${
                      isActive
                        ? 'border-primary bg-[#f1f6ff] translate-x-[3px]'
                        : 'border-border-subtle bg-white'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined p-2.5 rounded-[11px] text-[22px] ${
                        isActive || isDone ? 'bg-[#e4eeff] text-primary' : 'bg-[#eff2f6] text-[#727a85]'
                      }`}
                    >
                      {step.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <strong className="block text-[15px] text-ink">{step.title}</strong>
                      <small className="block text-sub-text text-[13px] leading-[1.3] mt-1">
                        {step.desc}
                      </small>
                    </div>
                    <span
                      className={`text-[12px] rounded-full px-[9px] py-[5px] whitespace-nowrap ${
                        isActive
                          ? 'bg-primary text-white'
                          : isDone
                          ? 'bg-[#e7f0ff] text-primary'
                          : 'bg-surface text-[#73777f]'
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`flex items-center gap-[13px] px-6 py-[17px] border-t ${
              demoState === 'done'
                ? 'bg-[#e7f0ff] border-[#c5d9ff]'
                : 'bg-white border-border-subtle'
            }`}
            aria-live="polite"
          >
            <Icon name={demoState === 'running' ? 'autorenew' : demoState === 'done' ? 'check_circle' : 'info'} className="text-[26px] text-primary" />
            <div>
              <strong className="block text-[15px] font-semibold text-ink">
                {demoState === 'running'
                  ? 'Workflow running'
                  : demoState === 'done'
                  ? 'Customer inquiry processed'
                  : 'Ready to run'}
              </strong>
              <p className="m-0 text-[14px] text-sub-text">
                {demoState === 'running'
                  ? 'Agents are processing the example inquiry.'
                  : demoState === 'done'
                  ? 'Lead captured · Consultation offered · Team notified'
                  : 'See how different agents and tools can work together.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mt-5">
          <p className="m-0 max-w-[550px] text-sub-text">
            Your team stays informed and in control, without manually performing every step.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-ink bg-white text-ink px-[30px] py-[15px] min-h-[52px] font-medium transition-colors hover:text-primary hover:border-primary"
          >
            Explore your opportunities
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services">
        <div className="text-center flex flex-col items-center gap-3 mb-8">
          <h2
            className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
          >
            Everything you need to become<br className="hidden md:inline" /> an AI-powered business.
          </h2>
          <p className="m-0 max-w-[620px] text-sub-text">
            From identifying automation opportunities to building complete software products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[23px]">
          {/* Service 1 */}
          <article className="border border-border-subtle rounded-[24px] overflow-hidden flex flex-col">
            <div
              className="h-[175px] flex items-center justify-center bg-[#bfd8ff] relative overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.66), transparent 70%), radial-gradient(rgba(23,99,229,0.12) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 18px 18px',
              }}
            >
              <div className="grid place-items-center min-w-[58px] h-[58px] bg-white text-primary rounded-[13px] shadow-[0_10px_25px_#12367118]">
                <Icon name="mail" className="text-[27px]" />
              </div>
              <div className="h-[2px] w-[37px] bg-[#1763e55a]" />
              <div className="grid place-items-center min-w-[81px] h-[78px] bg-ink text-white rounded-[13px] shadow-[0_10px_25px_#12367118] text-[34px]">
                <span>✦</span>
              </div>
              <div className="h-[2px] w-[37px] bg-[#1763e55a]" />
              <div className="grid place-items-center min-w-[58px] h-[58px] bg-white text-primary rounded-[13px] shadow-[0_10px_25px_#12367118]">
                <Icon name="check_circle" className="text-[27px]" />
              </div>
            </div>
            <div className="flex flex-col p-[25px] flex-1 gap-[13px]">
              <h3 className="m-0 text-[25px] font-semibold text-ink">AI agents &amp; multi-agent systems</h3>
              <p className="m-0 text-[16px] text-sub-text">
                Specialized digital assistants that understand your business and collaborate across workflows.
              </p>
              <ul className="m-0 p-0 list-none flex flex-col gap-[7px] text-sub-text text-[15px]">
                <li><span className="text-primary font-bold mr-2.5">✓</span>Customer support and lead qualification</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>Internal knowledge assistants</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>Research and reporting agents</li>
              </ul>
              <button
                type="button"
                onClick={() => handleServiceSelect('Custom AI agents')}
                className="text-primary font-semibold text-[15px] text-left hover:underline mt-auto pt-1.5 cursor-pointer"
              >
                Explore AI agents
              </button>
            </div>
          </article>

          {/* Service 2 */}
          <article className="border border-border-subtle rounded-[24px] overflow-hidden flex flex-col">
            <div
              className="h-[175px] flex items-center justify-center bg-[#ccece3] relative overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.66), transparent 70%), radial-gradient(rgba(23,99,229,0.12) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 18px 18px',
              }}
            >
              <div className="grid place-items-center min-w-[58px] h-[58px] bg-white text-primary rounded-[13px] shadow-[0_10px_25px_#12367118]">
                <Icon name="bolt" className="text-[27px]" />
              </div>
              <div className="h-[2px] w-[37px] bg-[#1763e55a]" />
              <div className="grid place-items-center min-w-[81px] h-[78px] bg-ink text-white rounded-[13px] shadow-[0_10px_25px_#12367118]">
                <Icon name="account_tree" className="text-[34px]" />
              </div>
              <div className="h-[2px] w-[37px] bg-[#1763e55a]" />
              <div className="grid place-items-center min-w-[58px] h-[58px] bg-white text-primary rounded-[13px] shadow-[0_10px_25px_#12367118]">
                <Icon name="notifications_active" className="text-[27px]" />
              </div>
            </div>
            <div className="flex flex-col p-[25px] flex-1 gap-[13px]">
              <h3 className="m-0 text-[25px] font-semibold text-ink">Business process automation</h3>
              <p className="m-0 text-[16px] text-sub-text">
                Connect existing tools, eliminate repetitive work and make routine processes run reliably.
              </p>
              <ul className="m-0 p-0 list-none flex flex-col gap-[7px] text-sub-text text-[15px]">
                <li><span className="text-primary font-bold mr-2.5">✓</span>Email, WhatsApp and follow-ups</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>CRM and document processing</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>API and third-party integrations</li>
              </ul>
              <button
                type="button"
                onClick={() => handleServiceSelect('Automate repetitive tasks')}
                className="text-primary font-semibold text-[15px] text-left hover:underline mt-auto pt-1.5 cursor-pointer"
              >
                Explore automation
              </button>
            </div>
          </article>

          {/* Service 3 */}
          <article className="border border-border-subtle rounded-[24px] overflow-hidden flex flex-col">
            <div
              className="h-[175px] flex items-center justify-center bg-[#e4dcff] relative overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.66), transparent 70%), radial-gradient(rgba(23,99,229,0.12) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 18px 18px',
              }}
            >
              <div className="w-[65%] max-w-[265px] h-[115px] grid grid-cols-[36px_1fr] bg-white border border-[#f0f1f4] rounded-[13px] shadow-[0_10px_30px_#12367120] overflow-hidden">
                <aside className="bg-ink flex flex-col gap-3 px-[9px] py-3.5">
                  <i className="h-1.5 bg-[#a7c6ff] rounded-lg" />
                  <i className="h-1.5 bg-[#a7c6ff] rounded-lg" />
                  <i className="h-1.5 bg-[#a7c6ff] rounded-lg" />
                </aside>
                <div className="flex flex-col gap-[7px] p-[13px]">
                  <div className="h-[9px] flex gap-1.5">
                    <span className="w-[36%] bg-[#e5ebf4] rounded-md" />
                    <span className="w-[36%] bg-[#e5ebf4] rounded-md" />
                  </div>
                  <div className="flex items-end gap-2 h-[58px]">
                    <i className="flex-1 bg-[#83aff6] rounded-t-[4px] h-[44%]" />
                    <i className="flex-1 bg-[#83aff6] rounded-t-[4px] h-[64%]" />
                    <i className="flex-1 bg-[#83aff6] rounded-t-[4px] h-[50%]" />
                    <i className="flex-1 bg-[#83aff6] rounded-t-[4px] h-[82%]" />
                    <i className="flex-1 bg-primary rounded-t-[4px] h-[94%]" />
                  </div>
                  <div className="h-[9px] flex gap-1.5">
                    <span className="w-[36%] bg-[#e5ebf4] rounded-md" />
                    <span className="w-[36%] bg-[#e5ebf4] rounded-md" />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col p-[25px] flex-1 gap-[13px]">
              <h3 className="m-0 text-[25px] font-semibold text-ink">Custom dashboards &amp; internal tools</h3>
              <p className="m-0 text-[16px] text-sub-text">
                A central place for the team to monitor, manage and control automated operations.
              </p>
              <ul className="m-0 p-0 list-none flex flex-col gap-[7px] text-sub-text text-[15px]">
                <li><span className="text-primary font-bold mr-2.5">✓</span>Automation monitoring and analytics</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>Client and employee portals</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>Custom databases and reporting</li>
              </ul>
              <button
                type="button"
                onClick={() => handleServiceSelect('Custom dashboard or internal tool')}
                className="text-primary font-semibold text-[15px] text-left hover:underline mt-auto pt-1.5 cursor-pointer"
              >
                Explore internal tools
              </button>
            </div>
          </article>

          {/* Service 4 */}
          <article className="border border-border-subtle rounded-[24px] overflow-hidden flex flex-col">
            <div
              className="h-[175px] flex items-center justify-center bg-[#ffe4d4] relative overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.66), transparent 70%), radial-gradient(rgba(23,99,229,0.12) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 18px 18px',
              }}
            >
              <div className="flex flex-col bg-white w-[210px] h-[106px] rounded-[13px] shadow-[0_10px_30px_#12367120]">
                <div className="flex gap-1 border-b border-border-subtle p-2.5">
                  <i className="h-1.5 w-1.5 rounded-full bg-[#acb7c8]" />
                  <i className="h-1.5 w-1.5 rounded-full bg-[#acb7c8]" />
                  <i className="h-1.5 w-1.5 rounded-full bg-[#acb7c8]" />
                </div>
                <div className="flex items-center flex-1 p-3.5 gap-[15px]">
                  <Icon name="web" className="text-[34px] text-primary" />
                  <div className="flex flex-col gap-1.5 flex-1">
                    <i className="h-2 rounded-[5px] bg-[#dce7f9]" />
                    <i className="h-2 rounded-[5px] bg-[#dce7f9] w-[75%]" />
                    <i className="h-2 rounded-[5px] bg-[#dce7f9]" />
                  </div>
                </div>
              </div>
              <div className="grid place-items-center bg-ink text-white rounded-[12px] w-[57px] h-[103px] -ml-[15px] mt-[21px] shadow-[0_10px_30px_#12367120]">
                <Icon name="smartphone" className="text-[34px] text-[#8fbbff]" />
              </div>
            </div>
            <div className="flex flex-col p-[25px] flex-1 gap-[13px]">
              <h3 className="m-0 text-[25px] font-semibold text-ink">MVP &amp; AI product development</h3>
              <p className="m-0 text-[16px] text-sub-text">
                Turn an idea into a functional software product that you can launch, validate and improve.
              </p>
              <ul className="m-0 p-0 list-none flex flex-col gap-[7px] text-sub-text text-[15px]">
                <li><span className="text-primary font-bold mr-2.5">✓</span>SaaS and AI-powered web applications</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>Mobile apps and proof of concepts</li>
                <li><span className="text-primary font-bold mr-2.5">✓</span>Custom backend development</li>
              </ul>
              <button
                type="button"
                onClick={() => handleServiceSelect('Build a software product')}
                className="text-primary font-semibold text-[15px] text-left hover:underline mt-auto pt-1.5 cursor-pointer"
              >
                Explore MVP development
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Applications */}
      <section id="applications">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <h2
            className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
          >
            Where can AI make a<br className="hidden md:inline" /> difference in your business?
          </h2>
          <p className="m-0 max-w-[420px] text-sub-text">
            You don&apos;t need to transform everything overnight. Start where automation can deliver meaningful value.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: 'headset_mic', title: 'Customer support', desc: 'Answer common questions, route inquiries and provide faster assistance.' },
            { icon: 'target', title: 'Sales & leads', desc: 'Capture, qualify and follow up with potential customers.' },
            { icon: 'campaign', title: 'Marketing', desc: 'Streamline content research, creation, scheduling and reporting.' },
            { icon: 'settings', title: 'Business operations', desc: 'Connect applications and reduce manual administration.' },
            { icon: 'description', title: 'Document management', desc: 'Extract, organize, summarize and retrieve business knowledge.' },
            { icon: 'bar_chart', title: 'Data & analytics', desc: 'Generate reports and turn scattered information into useful insights.' },
          ].map((item) => (
            <article key={item.title} className="bg-surface p-[25px] rounded-[18px] flex flex-col gap-3">
              <Icon name={item.icon} className="text-primary text-[31px]" />
              <h3 className="m-0 text-[21px] font-semibold text-ink">{item.title}</h3>
              <p className="m-0 text-[15px] text-sub-text">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ROI Calculator 
      <section id="calculator">
        <div className="text-center flex flex-col items-center gap-3 mb-8">
          <h2
            className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
          >
            How much time could your<br className="hidden md:inline" /> business get back?
          </h2>
          <p className="m-0 max-w-[620px] text-sub-text">
            Estimate the potential value of automating repetitive tasks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[25px] rounded-[25px] bg-[#f4f6fa] border border-border-subtle p-4 md:p-6">
          <form className="flex flex-col gap-3.5 py-3.5 px-2" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="employees" className="flex items-center justify-between gap-3.5 text-[15px] font-semibold text-ink">
              Employees performing repetitive work
              <output className="text-[14px] text-primary bg-[#e2ecff] rounded-[7px] px-[9px] py-1 whitespace-nowrap">
                {employees}
              </output>
            </label>
            <input
              id="employees"
              type="range"
              min="1"
              max="50"
              step="1"
              value={employees}
              onChange={(e) => setEmployees(Number(e.target.value))}
              className="w-full accent-primary mb-2.5 cursor-pointer"
            />

            <label htmlFor="hours" className="flex items-center justify-between gap-3.5 text-[15px] font-semibold text-ink">
              Hours per employee each day
              <output className="text-[14px] text-primary bg-[#e2ecff] rounded-[7px] px-[9px] py-1 whitespace-nowrap">
                {hours} hrs
              </output>
            </label>
            <input
              id="hours"
              type="range"
              min="0.5"
              max="8"
              step="0.5"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full accent-primary mb-2.5 cursor-pointer"
            />

            <label htmlFor="rate" className="flex items-center justify-between gap-3.5 text-[15px] font-semibold text-ink">
              Average hourly employee cost (USD)
            </label>
            <div className="flex items-center gap-2 border border-border-subtle bg-white rounded-[11px] px-[13px] py-2.5 mb-2">
              <span className="text-muted-text">$</span>
              <input
                id="rate"
                type="number"
                min="0"
                max="5000"
                step="1"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="border-0 bg-transparent w-full min-w-0 outline-none text-ink"
              />
            </div>

            <label htmlFor="reduction" className="flex items-center justify-between gap-3.5 text-[15px] font-semibold text-ink">
              Estimated time reduction
              <output className="text-[14px] text-primary bg-[#e2ecff] rounded-[7px] px-[9px] py-1 whitespace-nowrap">
                {reduction}%
              </output>
            </label>
            <input
              id="reduction"
              type="range"
              min="10"
              max="90"
              step="5"
              value={reduction}
              onChange={(e) => setReduction(Number(e.target.value))}
              className="w-full accent-primary mb-2.5 cursor-pointer"
            />
          </form>

          <div className="bg-[#dce9ff] rounded-[18px] p-[26px] flex flex-col gap-[17px]" aria-live="polite">
            <div className="flex flex-col gap-0.5">
              <span className="text-[15px] text-sub-text">Potential time recovered per month</span>
              <strong
                className="font-medium tracking-[-0.04em] leading-[1.03] text-ink tabular-nums"
                style={{ fontSize: 'clamp(36px, 4.5vw, 54px)' }}
              >
                {fmt.format(savedHours)} hrs
              </strong>
            </div>
            <div className="h-[1px] bg-[#adc5ef]" />
            <div className="flex flex-col gap-0.5">
              <span className="text-[15px] text-sub-text">Equivalent monthly labor value</span>
              <strong
                className="font-medium tracking-[-0.04em] leading-[1.03] text-ink tabular-nums"
                style={{ fontSize: 'clamp(36px, 4.5vw, 54px)' }}
              >
                ${fmt.format(savedValue)}
              </strong>
            </div>
            <div className="h-[1px] bg-[#adc5ef]" />
            <div className="flex flex-col gap-0.5">
              <span className="text-[15px] text-sub-text">Annual time recovered</span>
              <strong className="text-[30px] font-medium tracking-[-0.04em] leading-[1.03] text-ink tabular-nums">
                {fmt.format(annualHours)} hrs
              </strong>
            </div>
            <a
              href="#contact"
              className="mt-auto inline-flex items-center justify-center rounded-full bg-ink text-white px-[30px] py-[15px] min-h-[52px] font-medium transition-colors hover:bg-primary text-center"
            >
              Discuss your automation potential
            </a>
          </div>
        </div>
        <p className="text-[13px] text-muted-text mt-3.5 leading-[1.5]">
          Illustrative estimate based on 22 working days per month. Actual results depend on workflow suitability, implementation cost and adoption. Recovered time does not necessarily mean reduced payroll.
        </p>
      </section> */}

      {/* Automation Lab / Explore the projects */}
      <WorkSection Icon={Icon} />

      {/* Tech Stack */}
      <section className="flex flex-col items-center gap-7 text-center">
        <div>
          <h2
            className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em] mb-[11px]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
          >
            Built around the tools you use.
          </h2>
          <p className="m-0 text-sub-text">
            Connect compatible systems without replacing what already works.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-[25px] py-[23px] px-4 border-y border-border-subtle w-full">
          {[
            'OpenAI',
            'Claude',
            'Gemini',
            'n8n',
            'WhatsApp',
            'Google',
            'Slack',
            'Notion',
            'HubSpot',
            'Supabase',
            'React',
            'Node.js',
          ].map((tech) => (
            <span
              key={tech}
              className="text-[20px] font-semibold tracking-[-0.025em] whitespace-nowrap text-[#525861] hover:text-primary transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
        <p className="m-0 text-[13px] text-muted-text">
          Examples of technologies available for integration, not official partnerships.
        </p>
      </section>

      {/* Process */}
      <ProcessRoadmap Icon={Icon} />

      {/* Why Section */}
      <section>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <h2
            className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
          >
            AI should solve problems,<br className="hidden md:inline" /> not create new ones.
          </h2>
          <p className="m-0 max-w-[420px] text-sub-text">
            Successful implementation starts with your business objectives, not the latest model or the most complicated system.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: 'flag', title: 'Business-first', desc: 'Focus on operational challenges before recommending technology.' },
            { icon: 'tune', title: 'Built for you', desc: 'Designed for your workflows, tools and requirements.' },
            { icon: 'receipt_long', title: 'Transparent costs', desc: 'Understand development, hosting, AI usage and maintenance upfront.' },
            { icon: 'shield', title: 'Privacy & control', desc: 'Consider access, data protection and human oversight from day one.' },
            { icon: 'description', title: 'Ownership & flexibility', desc: 'Clear ownership terms, documented workflows and deployment options.' },
            { icon: 'moving', title: 'Designed to grow', desc: 'Start focused and expand your capabilities as needs evolve.' },
          ].map((item) => (
            <article
              key={item.title}
              className="bg-white border border-border-subtle p-[25px] rounded-[18px] flex flex-col gap-3"
            >
              <Icon name={item.icon} className="text-primary text-[31px]" />
              <h3 className="m-0 text-[21px] font-semibold text-ink">{item.title}</h3>
              <p className="m-0 text-[15px] text-sub-text">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* About Us / Founder */}
      <FounderSection photoUrl={profilePic} />

      {/* FAQ */}
      <section id="faq" className="grid grid-cols-1 md:grid-cols-[0.9fr_1.4fr] gap-6 md:gap-[50px]">
        <div>
          <h2
            className="m-0 font-medium text-ink leading-[1.12] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(34px, 4.2vw, 44px)' }}
          >
            Frequently asked<br className="hidden md:inline" /> questions.
          </h2>
          <p className="mt-3 mb-0 text-sub-text">
            Everything you need to know before getting started.
          </p>
        </div>
        <div className="border-t border-border-subtle">
          {[
            {
              q: 'Do I need technical knowledge to use your solutions?',
              a: 'No. We design solutions around the way your team works, with appropriate dashboards, documentation and training.',
            },
            {
              q: 'Do I need to change my existing software?',
              a: 'Not necessarily. We can connect many applications, provided they offer suitable APIs or integrations.',
            },
            {
              q: 'Can I start with just one automation?',
              a: 'Absolutely. We recommend starting with a focused, valuable workflow, then expanding when it proves useful.',
            },
            {
              q: 'How much does an AI automation project cost?',
              a: 'Pricing depends on complexity, integrations and usage. We provide a clear estimate of implementation and expected ongoing costs before work begins.',
            },
            {
              q: 'Are there any monthly charges?',
              a: 'Depending on the solution, ongoing costs may include hosting, AI model usage, third-party services and optional maintenance. These are explained in your proposal.',
            },
            {
              q: "Can AI work with my company's own data?",
              a: 'Yes. We can design systems using authorized business documents, databases and internal knowledge, with appropriate access controls and deployment options.',
            },
            {
              q: 'Will AI replace my employees?',
              a: 'Our focus is reducing repetitive work and helping your team become more productive while maintaining human oversight where it matters.',
            },
            {
              q: 'Can you build an AI-powered application or MVP?',
              a: 'Yes. We also develop custom software and MVPs for businesses looking to launch new products.',
            },
          ].map((faq) => (
            <details key={faq.q} className="group border-b border-border-subtle py-[17px]">
              <summary className="list-none cursor-pointer text-[17px] font-semibold flex gap-[18px] items-center justify-between text-ink">
                {faq.q}
                <span className="text-[22px] text-sub-text font-normal leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 mb-0 pr-6 text-[16px] leading-[1.6] text-sub-text">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="rounded-[28px] bg-ink p-7 md:p-12 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-7 md:gap-[45px] text-white items-center"
      >
        <div className="flex flex-col gap-6">
          <h2
            className="m-0 font-medium leading-[1.1] tracking-[-0.025em] text-white"
            style={{ fontSize: 'clamp(33px, 4.2vw, 48px)' }}
          >
            Your next competitive advantage could start with one conversation.
          </h2>
          <p className="m-0 text-[#bfc2c8] text-[18px] leading-[1.5]">
            Tell us about your business and the processes you wish were easier. We&apos;ll help you explore what&apos;s possible with AI and decide where to start.
          </p>
          <a
            href="https://wa.me/918780572995"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[9px] font-semibold self-start text-white hover:text-[#8fbbff] transition-colors"
          >
            <Icon name="chat" className="" /> Chat directly on WhatsApp
          </a>
          <small className="text-[13px] text-[#bfc2c8]">
            No technical knowledge required. No obligation to start a project.
          </small>
        </div>

        <form className="flex flex-col gap-3" onSubmit={handleContactSubmit}>
          <label className="flex flex-col text-[#d8dadd] text-[14px] font-medium gap-[5px]">
            Name
            <input
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              value={contactForm.name}
              onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
              className="bg-white/[0.04] border border-white/[0.21] rounded-[10px] text-white px-3 py-2.5 w-full text-[16px] placeholder:text-[#a6a9af]"
            />
          </label>
          <label className="flex flex-col text-[#d8dadd] text-[14px] font-medium gap-[5px]">
            Work email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              required
              value={contactForm.email}
              onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
              className="bg-white/[0.04] border border-white/[0.21] rounded-[10px] text-white px-3 py-2.5 w-full text-[16px] placeholder:text-[#a6a9af]"
            />
          </label>
          <label className="flex flex-col text-[#d8dadd] text-[14px] font-medium gap-[5px]">
            Company
            <input
              name="company"
              autoComplete="organization"
              placeholder="Company name"
              value={contactForm.company}
              onChange={(e) => setContactForm((p) => ({ ...p, company: e.target.value }))}
              className="bg-white/[0.04] border border-white/[0.21] rounded-[10px] text-white px-3 py-2.5 w-full text-[16px] placeholder:text-[#a6a9af]"
            />
          </label>
          <label className="flex flex-col text-[#d8dadd] text-[14px] font-medium gap-[5px]">
            What would you like to improve?
            <select
              name="service"
              required
              value={contactForm.service}
              onChange={(e) => setContactForm((p) => ({ ...p, service: e.target.value }))}
              className="bg-white/[0.04] border border-white/[0.21] rounded-[10px] text-white px-3 py-2.5 w-full text-[16px]"
            >
              <option value="" className="text-ink bg-white">Select an opportunity</option>
              <option className="text-ink bg-white">Automate repetitive tasks</option>
              <option className="text-ink bg-white">Custom AI agents</option>
              <option className="text-ink bg-white">Improve customer support</option>
              <option className="text-ink bg-white">Custom dashboard or internal tool</option>
              <option className="text-ink bg-white">Build a software product</option>
              <option className="text-ink bg-white">Explore AI opportunities</option>
              <option className="text-ink bg-white">Something else</option>
            </select>
          </label>
          <label className="flex flex-col text-[#d8dadd] text-[14px] font-medium gap-[5px]">
            Tell us about your business
            <textarea
              name="message"
              rows={3}
              placeholder="What challenges are you currently facing?"
              required
              value={contactForm.message}
              onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
              className="bg-white/[0.04] border border-white/[0.21] rounded-[10px] text-white px-3 py-2.5 w-full text-[16px] placeholder:text-[#a6a9af] resize-y"
            />
          </label>
          <button
            type="submit"
            className="mt-1.5 inline-flex items-center justify-center rounded-full bg-white text-ink font-semibold px-[30px] py-[15px] min-h-[52px] transition-colors hover:bg-[#bfd8ff] cursor-pointer"
          >
            Continue on WhatsApp
          </button>
          <p className="m-0 text-[12px] leading-[1.4] text-[#bfc2c8]">
            Opens WhatsApp with your inquiry ready to send. Nothing is submitted automatically.
          </p>
        </form>
      </section>
    </main>
  );
};

export default Home;
