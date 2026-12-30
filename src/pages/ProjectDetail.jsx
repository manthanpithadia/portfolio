import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { EXPLORE_PROJECTS, getProjectBySlug } from '../data/exploreProjects';
import ProjectArtwork from './ProjectArtwork';

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    let id = '';
    if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(u.hostname)) {
      id = u.searchParams.get('v') || u.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1] || '';
    } else if (u.hostname === 'youtu.be') {
      id = u.pathname.slice(1);
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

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

  const youtubeEmbed = getYouTubeEmbedUrl(project.videoUrl);
  const whatsappUrl = `https://wa.me/918780572995?text=${encodeURIComponent(
    `Hi Manthan! I'm interested in "${project.title}". Can we discuss setup and pricing?`
  )}`;

  return (
    <main className="mx-auto max-w-[1120px] px-6 pt-10 pb-16">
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
        <p className="m-0 text-[19px] text-sub-text max-w-[720px] leading-[1.5]">
          {project.description}
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-[34px] items-start">
        {/* Left Main Content */}
        <div className="min-w-0">
          {/* Media Showcase: Video -> Infographic HTML -> Uploaded Thumbnail -> Fallback Artwork */}
          <div className="rounded-[24px] overflow-hidden relative isolate bg-surface border border-border-subtle">
            {youtubeEmbed ? (
              <div className="aspect-video w-full">
                <iframe
                  src={youtubeEmbed}
                  title={project.title}
                  className="w-full h-full border-0"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            ) : project.videoUrl ? (
              <video
                src={project.videoUrl}
                controls
                playsInline
                className="w-full aspect-video object-cover bg-ink"
              />
            ) : project.infographicHtml ? (
              <iframe
                srcDoc={project.infographicHtml}
                title={`${project.title} infographic`}
                sandbox="allow-scripts"
                className="w-full aspect-[16/10] border-0 bg-white block"
              />
            ) : project.thumbnailUrl ? (
              <img
                src={project.thumbnailUrl}
                alt={project.thumbnailAlt || project.title}
                className="w-full aspect-[16/10] object-cover"
              />
            ) : (
              <ProjectArtwork project={project} />
            )}
          </div>

          {/* What problems it solves */}
          {project.problems?.length > 0 && (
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
          )}

          {/* What you get / What's included */}
          {project.deliverables?.length > 0 && (
            <section className="mt-9 pb-[30px] border-b border-border-subtle">
              <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
                What&apos;s included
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
          )}

          {/* Outcomes / Overview */}
          {project.learning && (
            <section className="mt-9 pb-[30px] border-b border-border-subtle">
              <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
                What you get out of it
              </h2>
              <p className="m-0 text-sub-text text-[16px] leading-[1.65] whitespace-pre-line">
                {project.learning}
              </p>
            </section>
          )}

          {/* Tools & integrations */}
          {(project.stack?.length > 0 || project.tags?.length > 0) && (
            <section className="mt-9 pb-[30px] border-b border-border-subtle">
              <h2 className="m-0 mb-3.5 text-[27px] font-medium tracking-[-0.02em] leading-[1.2] text-ink">
                Tools &amp; integrations
              </h2>
              <div className="flex flex-wrap gap-[9px]">
                {(project.stack?.length ? project.stack : project.tags).map((tool) => (
                  <span
                    key={tool}
                    className="text-[13px] bg-surface rounded-[6px] px-[10px] py-[6px] leading-[1.3] text-ink"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Pricing & CTA Sidebar */}
        <aside className="flex flex-col gap-[15px] lg:sticky lg:top-24">
          <section className="border border-border-subtle rounded-[24px] p-[26px] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            <h2 className="m-0 text-[23px] font-semibold tracking-[-0.025em] text-ink">
              Pricing &amp; setup <span className="text-[14px] font-medium text-muted-text">(USD)</span>
            </h2>

            <p className="mt-5 mb-0 text-[13px] uppercase tracking-wider font-semibold text-muted-text">
              One-time setup cost
            </p>
            <p className="mt-1.5 mb-0 text-[32px] font-medium tracking-[-0.035em] leading-[1.1] text-ink">
              {project.setup || 'Quote pending'}
            </p>

            <p className="mt-5 mb-0 text-[13px] uppercase tracking-wider font-semibold text-muted-text">
              Monthly maintenance fee
            </p>
            <p className="mt-1.5 mb-0 text-[32px] font-medium tracking-[-0.035em] leading-[1.1] text-ink">
              {project.monthly || 'Quote pending'}
            </p>

            <p className="mt-4 mb-0 text-[14px] text-muted-text leading-relaxed">
              {project.pricingNote || 'Indicative pricing in USD. Final costs depend on your workflow volume and integrations.'}
            </p>

            <hr className="border-0 border-t border-border-subtle my-[21px]" />

            <div className="mb-6">
              <p className="m-0 mb-3 text-[13px] uppercase tracking-wider font-semibold text-muted-text">
                Final delivery includes
              </p>
              <ul className="m-0 p-0 list-none grid gap-2.5">
                {(project.finalDeliverables?.length
                  ? project.finalDeliverables
                  : [
                      'Your own automation workflow',
                      'Custom dashboard & monitoring',
                      'Database & data storage setup',
                      'Full code & account ownership',
                      'Setup guide & team handover',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-sub-text">
                    <span className="grid place-items-center bg-[#e9f1ff] text-primary w-5 h-5 rounded-full shrink-0 text-[11px] font-bold mt-0.5">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center rounded-full bg-ink text-white py-3.5 px-6 text-[15px] font-medium hover:bg-primary transition-colors"
            >
              Get this automation
            </a>
          </section>

          <section className="bg-surface p-6 rounded-[24px]">
            <h3 className="m-0 mb-3 text-[19px] font-semibold text-ink">
              Client subscription costs
            </h3>
            {project.extras?.length > 0 ? (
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
            ) : (
              <p className="m-0 text-[14px] text-sub-text">
                Third-party API, AI usage, or hosting fees paid directly by the client based on usage.
              </p>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
};

export default ProjectDetail;
