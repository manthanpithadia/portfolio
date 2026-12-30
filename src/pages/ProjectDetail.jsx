import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { EXPLORE_PROJECTS, getProjectBySlug } from '../data/exploreProjects';
import ProjectArtwork from './ProjectArtwork';

const ProjectDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const stateProject = location.state?.project || null;

  const [project, setProject] = useState(
    () => stateProject || EXPLORE_PROJECTS.find((p) => p.id === id) || null
  );
  const [loading, setLoading] = useState(!project);

  useEffect(() => {
    let cancelled = false;
    if (stateProject && (stateProject.slug === id || stateProject.id === id)) {
      setProject(stateProject);
      setLoading(false);
      return;
    }

    setLoading(true);
    getProjectBySlug(id).then((found) => {
      if (!cancelled) {
        setProject(found);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [id, stateProject]);

  if (loading) {
    return (
      <main className="mx-auto max-w-[1120px] px-6 pt-12 pb-20">
        <div className="bg-surface rounded-[24px] p-12 text-center text-sub-text">
          Loading project...
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="mx-auto max-w-[1120px] px-6 pt-12 pb-20">
        <Link
          to="/#work"
          className="inline-flex items-center gap-2 text-sub-text text-[15px] py-1.5 mb-8 hover:text-primary transition-colors"
        >
          ‹ All projects
        </Link>
        <div className="bg-surface rounded-[24px] p-12 text-center">
          <h1 className="m-0 text-[32px] font-medium text-ink mb-3">Project not found</h1>
          <p className="m-0 text-sub-text mb-6">
            The project you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/#work"
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white hover:bg-primary transition-colors"
          >
            Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1120px] px-6 pt-10">
      <Link
        to="/#work"
        className="inline-flex items-center gap-2 text-sub-text text-[15px] py-1.5 mb-8 hover:text-primary transition-colors"
      >
        ‹ All projects
      </Link>

      {/* Detail Header */}
      <div className="mb-9">
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          <span className="text-[13px] bg-[#e6efff] text-[#1255c8] rounded-[6px] px-2.5 py-1 font-medium leading-[1.3]">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-[7px] text-[14px] text-sub-text">
            <span
              className={`h-2 w-2 rounded-full ${
                project.status === 'Concept' ? 'bg-[#8b9199]' : 'bg-primary'
              }`}
            />
            {project.status}
          </span>
        </div>

        <h1
          className="m-0 font-medium text-ink leading-[1.04] tracking-[-0.035em] mb-4"
          style={{ fontSize: 'clamp(38px, 5vw, 64px)' }}
        >
          {project.title}
        </h1>
        <p className="m-0 text-[19px] text-sub-text max-w-[700px] leading-[1.5]">
          {project.description}
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_335px] gap-[34px] items-start">
        {/* Left Main Content */}
        <div className="min-w-0">
          {/* Workflow Visual / Demo Video Placeholder */}
          <div className="rounded-[24px] overflow-hidden relative isolate">
            <ProjectArtwork project={project} />
            <div className="absolute bottom-[22px] left-1/2 -translate-x-1/2 bg-white px-5 py-2.5 rounded-full shadow-[0_6px_22px_#0001] text-[14px] text-muted-text whitespace-nowrap">
              Demo video coming soon
            </div>
          </div>

          {/* Content Blocks */}
          <section className="mt-9 pb-[30px] border-b border-border-subtle">
            <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
              What problems it solves
            </h2>
            <ul className="m-0 p-0 list-none grid gap-3">
              {project.problems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sub-text">
                  <span className="grid place-items-center bg-[#e9f1ff] text-primary w-[23px] h-[23px] rounded-full shrink-0 text-[13px] font-bold mt-0.5">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9 pb-[30px] border-b border-border-subtle">
            <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
              What you get
            </h2>
            <ul className="m-0 p-0 list-none grid gap-3">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sub-text">
                  <span className="grid place-items-center bg-[#e9f1ff] text-primary w-[23px] h-[23px] rounded-full shrink-0 text-[13px] font-bold mt-0.5">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-9 pb-[30px] border-b border-border-subtle">
            <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
              How the workflow works
            </h2>
            <p className="m-0 text-sub-text text-[16px]">
              {project.flow.join('  →  ')}
            </p>
          </section>

          <section className="mt-9 pb-[30px] border-b border-border-subtle">
            <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
              What I learned
            </h2>
            <p className="m-0 text-sub-text text-[16px] leading-[1.6]">
              {project.learning}
            </p>
          </section>

          <section className="mt-9 pb-[30px] border-b border-border-subtle">
            <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
              Tools &amp; integrations
            </h2>
            <div className="flex flex-wrap gap-[9px]">
              {project.stack.map((tool) => (
                <span
                  key={tool}
                  className="text-[13px] bg-surface rounded-[6px] px-[9px] py-[5px] leading-[1.3] text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="flex flex-col gap-[15px] lg:sticky lg:top-24">
          <section className="border border-border-subtle rounded-[24px] p-[26px]">
            <h2 className="m-0 text-[23px] font-semibold tracking-[-0.025em] text-ink">
              Estimated pricing
            </h2>
            <p className="mt-5 mb-0 text-[14px] text-muted-text">One-time setup</p>
            <p className="mt-2 mb-0 text-[33px] font-medium tracking-[-0.035em] leading-[1.1] text-ink">
              {project.setup}
            </p>
            <p className="mt-5 mb-0 text-[14px] text-muted-text">Monthly service</p>
            <p className="mt-2 mb-0 text-[33px] font-medium tracking-[-0.035em] leading-[1.1] text-ink">
              {project.monthly}
            </p>
            <p className="mt-4 mb-0 text-[14px] text-muted-text">
              {project.pricingNote}
            </p>
            <hr className="border-0 border-t border-border-subtle my-[21px]" />
            <div className="grid gap-[13px]">
              <div className="flex justify-between gap-3 text-[14px]">
                <span className="text-muted-text">Dashboard</span>
                <b className="font-medium text-ink text-right">{project.dashboard}</b>
              </div>
              <div className="flex justify-between gap-3 text-[14px]">
                <span className="text-muted-text">Database management</span>
                <b className="font-medium text-ink text-right">{project.database}</b>
              </div>
            </div>
          </section>

          <section className="bg-surface p-6 rounded-[24px]">
            <h3 className="m-0 mb-3 text-[20px] font-semibold text-ink">
              Additional client costs
            </h3>
            <ul className="m-0 p-0 list-none grid gap-3">
              {project.extras.map((extra) => (
                <li key={extra} className="flex items-start gap-3 text-[14px] text-sub-text">
                  <span className="grid place-items-center bg-white text-ink w-[23px] h-[23px] rounded-full shrink-0 text-[13px] font-bold mt-0.5">
                    +
                  </span>
                  <span>{extra}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </main>
  );
};

export default ProjectDetail;
