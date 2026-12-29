import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EXPLORE_PROJECTS, THEME_COLORS } from '../data/exploreProjects';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.08, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }
  })
};

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All projects');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(
    () => [
      'All projects',
      ...Array.from(new Set(EXPLORE_PROJECTS.map((p) => p.category))),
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
        [p.title, p.category, p.description, p.status, ...p.stack]
          .join(' ')
          .toLowerCase()
          .includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const services = [
    {
      title: 'AI agents',
      desc: 'Assistants that answer questions, automate workflows, and capture leads.',
    },
    {
      title: 'Automation',
      desc: 'Connect your tools, harden security, and remove repetitive manual work.',
    },
    {
      title: 'MVP development',
      desc: 'Web and mobile products, designed and built with 100% code ownership.',
    },
  ];

  const processSteps = [
    { num: '01', title: 'Discovery', desc: 'Agree the users, goals and scope.' },
    { num: '02', title: 'Blueprint', desc: 'Plan the stack and data.' },
    { num: '03', title: 'Foundation', desc: 'Set up staging and delivery.' },
    { num: '04', title: 'Build', desc: 'Ship features every week.' },
    { num: '05', title: 'Hardening', desc: 'Test security and performance.' },
    { num: '06', title: 'Launch', desc: 'Hand over and go live.', isFinal: true },
  ];

  return (
    <main className="mx-auto max-w-[1120px] px-6 flex flex-col gap-[104px] pt-6">
      {/* Hero + Visual Card + Tech Strip */}
      <div className="flex flex-col gap-12">
        <header className="flex flex-col items-center text-center gap-6 pt-4">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 rounded-full bg-pill-bg px-4 py-2 text-[14px] text-ink"
          >
            <span className="h-2 w-2 rounded-full bg-ink"></span>
            <span>Open for new projects</span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="m-0 font-medium text-ink leading-[1.02] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(48px, 7vw, 84px)' }}
          >
            Launch your AI<br />product faster
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="m-0 text-[20px] text-sub-text max-w-2xl"
          >
            Automations that save time. MVPs that ship. Code you own.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-3 font-medium"
          >
            <a
              href="https://wa.me/+918780572995"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-9 py-4 text-white transition-colors hover:bg-primary"
            >
              Start a project
            </a>
            <a
              href="#work"
              className="rounded-full border border-ink px-9 py-[15px] text-ink transition-colors hover:border-primary hover:text-primary"
            >
              See our work
            </a>
          </motion.div>
        </header>

        {/* Hero Visual Card with Layered SVG Waves */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative rounded-[28px] overflow-hidden bg-[#BFD8FF] min-h-[420px] flex flex-col items-center justify-center gap-6 px-6 py-10"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 420"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full"
          >
            <path d="M640 0H1100V300C980 250 940 90 820 70S690 60 640 0Z" fill="#E4E9F0" />
            <path d="M0 230C150 210 200 20 370 30S520 190 690 170S900 120 980 250S1060 390 1100 380V420H0Z" fill="#5B97FA" />
            <path d="M90 420C120 300 260 250 390 300S590 120 750 150S900 300 870 420Z" fill="#1E6BF0" />
            <path d="M0 340C130 280 260 420 420 360S600 290 720 420H0Z" fill="#8FBBFF" />
          </svg>

          <div className="relative w-full max-w-[520px] bg-white rounded-[18px] p-[22px] flex flex-col gap-7 shadow-[0_20px_50px_rgba(9,40,100,0.22)]">
            <div className="text-[18px] text-ink">✦ Build an AI assistant for my business</div>
            <div className="flex justify-between items-center text-muted-text text-[14px]">
              <span>+ Add attachments</span>
              <a
                href="https://wa.me/+918780572995"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Start project"
                className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-[18px] hover:opacity-90 transition-opacity"
              >
                ↑
              </a>
            </div>
          </div>

          <div className="relative bg-ink text-white rounded-full px-5 py-2.5 text-[14px]">
            Tell us your idea and we’ll plan it with you
          </div>
        </motion.div>

        {/* Tech Stack Strip */}
        <div className="flex flex-col items-center gap-5">
          <div className="text-[14px] text-muted-text">Technology used in our work</div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-14 text-[21px] font-semibold text-ink">
            <span>React</span>
            <span>Node.js</span>
            <span>Android</span>
            <span>TensorFlow</span>
            <span>MongoDB</span>
            <span>WordPress</span>
          </div>
        </div>
      </div>

      {/* About Us / Editorial Statement */}
      <section id="about" className="text-center max-w-[780px] mx-auto flex flex-col items-center gap-6">
        <div className="text-[13px] bg-pill-bg rounded-[6px] px-3 py-1.5 font-medium text-ink">
          ■ ABOUT US
        </div>
        <p
          className="m-0 leading-[1.35] tracking-[-0.01em] text-ink"
          style={{ fontSize: 'clamp(28px, 3.6vw, 42px)' }}
        >
          We turn your idea into a working product,{' '}
          <span className="text-editorial-muted">without wasting your budget.</span>{' '}
          Led by Manthan Pithadia,{' '}
          <span className="text-editorial-muted">we keep every step</span>{' '}
          clear and every line of code yours.
        </p>
      </section>

      {/* What we do */}
      <section id="services" className="flex flex-col gap-8">
        <h2 className="m-0 text-center text-[36px] md:text-[44px] font-medium text-ink">
          What we do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((service) => (
            <div key={service.title} className="bg-surface rounded-[24px] p-8">
              <h3 className="m-0 mb-3 text-[24px] font-semibold text-ink">{service.title}</h3>
              <p className="m-0 leading-[1.6] text-sub-text">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explore the projects */}
      <section id="work" className="flex flex-col" aria-labelledby="project-list-title">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 id="project-list-title" className="m-0 text-[32px] md:text-[44px] font-medium leading-[1.1] tracking-[-0.025em] text-ink">
              Explore the projects
            </h2>
            <p className="mt-2.5 mb-0 text-muted-text">
              See the workflow, business value, deliverables and estimated costs.
            </p>
          </div>
          <span className="text-[14px] text-muted-text whitespace-nowrap">
            {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        {/* Toolbar: Filters + Search */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-[23px] mb-[26px] border-b border-border-subtle">
          <div className="flex gap-[7px] overflow-x-auto max-w-full py-0.5" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`whitespace-nowrap flex-none px-[15px] py-2 rounded-full text-[14px] transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-ink text-white'
                    : 'bg-surface text-sub-text hover:bg-[#e4e9f0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 rounded-full border border-border-subtle px-3.5 py-2 flex-[0_1_230px] max-w-full bg-white focus-within:border-primary">
            <svg className="w-3.5 h-3.5 text-muted-text shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="w-full min-w-0 border-0 outline-none bg-transparent text-[14px] text-ink placeholder:text-muted-text"
            />
          </label>
        </div>

        {/* Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="py-15 px-5 text-center bg-surface rounded-[24px]">
            <h3 className="text-[24px] font-semibold text-ink mb-2">No matching projects</h3>
            <p className="text-muted-text m-0">Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-[34px]">
            {visibleProjects.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.id}`}
                aria-label={`View ${proj.title}`}
                className="group w-full min-w-0 text-left flex flex-col gap-3 p-0"
              >
                {/* Card Art */}
                <div
                  className="w-full aspect-[16/10] relative isolate overflow-hidden rounded-[24px] grid place-items-center transition-shadow"
                  style={{
                    backgroundColor: THEME_COLORS[proj.theme] || '#e6efff',
                    backgroundImage:
                      'radial-gradient(circle at 10% 10%, rgba(255,255,255,0.59), transparent 65%), radial-gradient(rgba(73,130,195,0.15) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 17px 17px',
                  }}
                >
                  <div className="w-[87%] flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.045]">
                    {proj.flow.map((stepLabel, i) => (
                      <React.Fragment key={stepLabel}>
                        {i > 0 && <i className="h-[2px] flex-1 bg-[#1763e555] min-w-[7px] max-w-[26px]" />}
                        <div
                          className={`min-w-0 rounded-[12px] flex flex-col items-center justify-center gap-[7px] font-semibold text-center p-1.5 shadow-[0_12px_26px_#12367120] ${
                            i === 1
                              ? 'h-[83px] w-[34%] max-w-[140px] bg-ink text-white text-[10px]'
                              : 'h-[68px] w-[29%] max-w-[112px] bg-white text-ink text-[10px]'
                          }`}
                        >
                          <span
                            className={`grid place-items-center min-w-[27px] h-[27px] px-1 rounded-[8px] text-[16px] font-bold leading-none ${
                              i === 1 ? 'bg-primary text-white' : 'bg-[#e9f1ff] text-primary'
                            }`}
                          >
                            {i === 0 ? '↳' : i === 1 ? '✳' : '✓'}
                          </span>
                          <span className="truncate w-full">{stepLabel}</span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="absolute top-3 left-[13px] right-[13px] flex justify-between">
                    <span className="text-[11px] bg-white/90 rounded-[6px] px-[9px] py-[5px] leading-[1.3] text-ink">
                      {proj.category}
                    </span>
                    <span className="text-[11px] bg-white/90 rounded-[6px] px-[9px] py-[5px] leading-[1.3] text-ink">
                      Workflow
                    </span>
                  </div>
                  <div className="absolute bottom-[11px] left-[13px] text-[11px] font-medium text-sub-text tracking-[0.02em]">
                    n8n automation
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-col gap-2 px-[3px] flex-1 w-full">
                  <span className="inline-flex items-center gap-[7px] text-[14px] leading-[1.4] text-sub-text">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        proj.status === 'Concept' ? 'bg-[#8b9199]' : 'bg-primary'
                      }`}
                    />
                    {proj.status}
                  </span>
                  <h3 className="m-0 font-semibold text-[22px] leading-[1.2] tracking-[-0.02em] text-ink group-hover:text-primary transition-colors">
                    {proj.title}
                  </h3>
                  <p className="m-0 text-[15px] leading-[1.5] text-sub-text line-clamp-2">
                    {proj.description}
                  </p>
                  <div className="flex gap-[7px] flex-wrap mt-[3px]">
                    {proj.stack.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[13px] bg-surface rounded-[6px] px-[9px] py-[5px] leading-[1.3] text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-border-subtle pt-3 mt-auto text-[14px] w-full">
                    <strong className="font-medium text-ink">
                      {proj.setup === 'Not set' || proj.setup === 'Quote pending'
                        ? 'Pricing pending'
                        : `${proj.setup} setup`}
                    </strong>
                    <span className="text-primary text-[14px] font-medium">View project</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Process */}
      <section id="process" className="fa-roadmap flex flex-col gap-8" aria-labelledby="process-title">
        <h2 id="process-title" className="m-0 text-center text-[36px] md:text-[44px] font-medium text-ink">
          From idea to launch in <span className="whitespace-nowrap">6 weeks</span>
        </h2>
        <ol role="list">
          <li>
            <details>
              <summary>
                <svg aria-hidden="true" className="illustration" viewBox="0 0 76 64">
                  <path className="ghost" d="M8 20h8m-4-4v8M55 7v6m-3-3h6M8 48l2-2m8 9 2-4" />
                  <path className="mid" d="m45 39 5-5 17 14a4.8 4.8 0 0 1-6 7Z" />
                  <path className="solid" d="m46 40 4-5 5 4-5 6Z" />
                  <circle cx="34" cy="26" r="20" className="mid" />
                  <circle cx="32" cy="24" r="19" className="paper" />
                  <circle cx="32" cy="24" r="15" className="wash fine" />
                  <path className="paper" d="M32 13c1.4 7.1 3.1 9 10 11-7 1.4-8.5 3.3-10 10-1.8-7-3.1-8.2-10-10 7-2 8.6-3.9 10-11Z" />
                  <path className="fine" d="m57 44 6 5" />
                </svg>
                <span className="toggle" aria-hidden="true"></span>
                <span className="step"><span className="num">01</span>Discovery</span>
                <span className="description">Agree on the users, goals and scope.</span>
              </summary>
              <p><strong>A project brief.</strong> We identify who will use the product, the task they need to complete and what belongs in the first release.</p>
            </details>
          </li>
          <li>
            <details>
              <summary>
                <svg aria-hidden="true" className="illustration" viewBox="0 0 76 64">
                  <path className="ghost" d="M8 23v7m-3-3h6m55 16h7m-3-4v8M57 5l4 1" />
                  <path className="mid" d="M13 16Q11 7 20 7h41q8 1 6 11H25l-3 36H12Z" />
                  <path className="paper" d="M20 7h40q-5 0-5 7v39q0 5-5 5H12q6 0 6-7V14q0-5 2-7Z" />
                  <path className="mid" d="M10 47h35q-2 10 5 11H15q-7 0-5-11Z" />
                  <rect className="wash" x="30" y="14" width="13" height="9" rx="1.5" />
                  <path className="fine" d="M36.5 23v6m-9 5v-5h18v5" />
                  <rect className="mid" x="23" y="34" width="9" height="7" rx="1" />
                  <rect className="mid" x="41" y="34" width="9" height="7" rx="1" />
                  <path className="fine" d="M14 51h26" />
                </svg>
                <span className="toggle" aria-hidden="true"></span>
                <span className="step"><span className="num">02</span>Blueprint</span>
                <span className="description">Plan the stack and data.</span>
              </summary>
              <p><strong>A technical plan.</strong> We map the key screens, choose the tools and show how data moves between your product and the services it relies on.</p>
            </details>
          </li>
          <li>
            <details>
              <summary>
                <svg aria-hidden="true" className="illustration" viewBox="0 0 76 64">
                  <path className="ghost" d="M6 19h7m-3-3v6m53 23v7m-4-3h8M13 47v3m44-40 2-3" />
                  <path className="mid" d="m9 43 29-13 29 13v4L38 60 9 47Z" />
                  <path className="wash" d="m9 43 29-13 29 13-29 13Z" />
                  <path className="mid" d="m9 30 29-13 29 13v4L38 47 9 34Z" />
                  <path className="paper" d="m9 30 29-13 29 13-29 13Z" />
                  <path className="solid" d="M9 17 38 4l29 13v4L38 34 9 21Z" />
                  <path className="mid" d="M9 17 38 4l29 13-29 13Z" />
                  <path className="paper" d="m24 17 14-6 14 6-14 6Z" />
                  <path className="fine" d="M38 43v4m0 9v4" />
                </svg>
                <span className="toggle" aria-hidden="true"></span>
                <span className="step"><span className="num">03</span>Foundation</span>
                <span className="description">Set up staging and delivery.</span>
              </summary>
              <p><strong>A working preview.</strong> We connect the code repository, prepare a private test environment and set up automatic builds for each change.</p>
            </details>
          </li>
          <li>
            <details>
              <summary>
                <svg aria-hidden="true" className="illustration" viewBox="0 0 76 64">
                  <path className="ghost" d="M6 44h6m-3-3v6m53-39h9m-4-4v8M47 4v3" />
                  <rect className="mid" x="14" y="15" width="53" height="40" rx="5" />
                  <rect className="paper" x="9" y="10" width="53" height="40" rx="5" />
                  <path className="wash" d="M9 21v-6a5 5 0 0 1 5-5h43a5 5 0 0 1 5 5v6Z" />
                  <path d="M15 15.5h.5m5 0h.5m5 0h.5" strokeWidth="2.6" />
                  <path d="m27 30-7 5.5 7 5.5m17-11 7 5.5-7 5.5m-6-14-5 17" strokeWidth="2.4" />
                  <path className="fine" d="M23 58h25m4 0h3" />
                </svg>
                <span className="toggle" aria-hidden="true"></span>
                <span className="step"><span className="num">04</span>Build</span>
                <span className="description">Ship features every week.</span>
              </summary>
              <p><strong>Features you can try.</strong> We build the main user journey first. You try each weekly release and decide which changes matter most.</p>
            </details>
          </li>
          <li>
            <details>
              <summary>
                <svg aria-hidden="true" className="illustration" viewBox="0 0 76 64">
                  <path className="ghost" d="M11 9v7M7 12h8m46 30h8m-4-4v8m-53 0 4-2m47-23 4-2M20 54l2-3" />
                  <path className="mid" d="m34 6 6-2q12 8 24 10-1 34-23 44l-6 2Z" />
                  <path className="wash" d="M35 6q13 9 24 10-1 32-24 44Q12 48 11 16 23 14 35 6Z" />
                  <path className="paper" d="M35 12q10 7 18 8-1 23-18 33-17-10-18-33 9-2 18-8Z" />
                  <path d="m26 31 6 6 13-14" strokeWidth="3.4" />
                </svg>
                <span className="toggle" aria-hidden="true"></span>
                <span className="step"><span className="num">05</span>Hardening</span>
                <span className="description">Test security and performance.</span>
              </summary>
              <p><strong>A release checklist.</strong> We check permissions, slow connections and error recovery. We retest fixes and document any remaining risks before release.</p>
            </details>
          </li>
          <li>
            <details>
              <summary>
                <svg aria-hidden="true" className="illustration" viewBox="0 0 76 64">
                  <path className="ghost" d="M9 17h9m-4-4v8M29 4v7m-3-4h6M58 46v8m-4-4h8m-3-19 5-1M23 57l4-5" />
                  <path className="mid" d="M30 23Q15 20 8 35l15 1m23 4q2 15-14 19l1-14" />
                  <path className="wash" d="m20 34 7 8 7 5Q60 30 61 5 35 7 20 34Z" />
                  <path className="mid" d="M45 8q9 2 13 13l3-16-16 3Z" />
                  <path className="solid" d="m20 34-3 5 12 11 5-3Z" />
                  <circle className="paper" cx="42" cy="24" r="6.3" />
                  <path className="fine" d="M42 20q-3 .5-3.5 3.5" />
                  <path className="mid" d="M16 44q-6 1-9 13 12-2 15-8Z" />
                  <path d="M29 36 17 48" />
                </svg>
                <span className="toggle" aria-hidden="true"></span>
                <span className="step"><span className="num">06</span>Launch</span>
                <span className="description">Hand over and go live.</span>
              </summary>
              <p><strong>Your live product.</strong> We deploy the release, verify the main workflow and hand over the code, account access and operating guide.</p>
            </details>
          </li>
        </ol>
      </section>

      {/* Dark CTA Banner */}
      <section className="bg-ink text-white rounded-[28px] py-16 px-6 flex flex-col items-center text-center gap-6">
        <h2 className="m-0 text-[36px] md:text-[48px] font-medium leading-[1.1]">
          Have an idea? Let’s build it.
        </h2>
        <a
          href="https://wa.me/+918780572995"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-white text-ink px-9 py-4 font-semibold transition-colors hover:bg-primary hover:text-white"
        >
          Book a call
        </a>
      </section>
    </main>
  );
};

export default Home;
