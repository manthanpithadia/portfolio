import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProjectArtwork from "./ProjectArtwork";
import { fetchPublishedProjects } from "../data/exploreProjects";

// Replace the entire existing WorkSection component with this file.
// Keep WorkSection.jsx, ProjectArtwork.jsx and work-graphics.png in the same folder.
const PROJECTS = [
  {
    slug: "whatsapp-business",
    title: "WhatsApp Business Automation",
    category: "Customer support",
    status: "Concept",
    description:
      "Receive WhatsApp enquiries, answer common questions and collect lead details through an automated workflow.",
    tags: ["WhatsApp", "AI agent", "Automation"],
    illustration: "whatsapp",
  },
  {
    slug: "forms-to-sheets",
    title: "Smart Lead Capture",
    category: "Sales & leads",
    status: "Learning project",
    description:
      "Capture form submissions, validate enquiries and organize lead details in a structured Google Sheet.",
    tags: ["Forms", "Data capture", "Sheets"],
    illustration: "leads",
  },
  {
    slug: "daily-news",
    title: "Daily AI News Digest",
    category: "Content",
    status: "Learning project",
    description:
      "Collect technology news, summarize relevant articles and deliver a concise digest to Telegram.",
    tags: ["News", "AI summarization", "Telegram"],
    illustration: "news",
  },
  {
    slug: "audio-transcription",
    title: "Audio to Text Assistant",
    category: "AI assistants",
    status: "Learning project",
    description:
      "Explore automatically converting audio messages into clean, readable text.",
    tags: ["Audio", "Transcription", "AI"],
    illustration: "audio",
  },
  {
    slug: "events-discovery",
    title: "Community Event Discovery",
    category: "Data & reporting",
    status: "Learning project",
    description:
      "Explore discovering relevant community events and organizing them into an easy-to-browse list.",
    tags: ["Events", "Event data", "Automation"],
    illustration: "events",
  },
  {
    slug: "telegram-receiver",
    title: "Telegram Bot Receiver",
    category: "AI assistants",
    status: "Learning project",
    description:
      "Receive incoming Telegram messages and route them to workflows for further processing.",
    tags: ["Telegram", "Task automation", "Webhook"],
    illustration: "telegram",
  },
];

const CATEGORIES = [
  "All projects",
  "Customer support",
  "Sales & leads",
  "Content",
  "AI assistants",
  "Data & reporting",
];

function LabIcon({ Icon, name, size = 20, className = "" }) {
  if (Icon) return <Icon name={name} size={size} className={className} />;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {name === "search" ? <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}

export default function WorkSection({
  Icon,
  projects: initialProjects = PROJECTS,
  projectBase = "/projects",
}) {
  const [projects, setProjects] = useState(initialProjects);
  const [category, setCategory] = useState("All projects");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchPublishedProjects().then((data) => {
      if (!cancelled && Array.isArray(data) && data.length > 0) {
        setProjects(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter(project => {
      const matchingCategory = category === "All projects" || project.category === category;
      const text = [project.title, project.description, project.category, project.status, ...(project.tags || [])]
        .join(" ").toLowerCase();
      return matchingCategory && (!query || text.includes(query));
    });
  }, [category, search, projects]);

  return (
    <section id="work" className="wl-section" aria-labelledby="work-section-title">
      {/* Section heading */}
      <div className="wl-heading">
        <div>
          <h2 id="work-section-title">See AI in action.</h2>
          <p>Explore practical AI agents and automation workflows built around real business problems.</p>
        </div>
        <span className="wl-count" aria-live="polite">
          {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {/* Filters and search */}
      <div className="wl-toolbar">
        <div className="wl-filters" role="group" aria-label="Filter projects">
          {CATEGORIES.map(item => (
            <button type="button" key={item} aria-pressed={category === item}
              className={"wl-filter" + (category === item ? " is-active" : "")}
              onClick={() => setCategory(item)}>
              {item}
            </button>
          ))}
        </div>
        <label className="wl-search">
          <LabIcon Icon={Icon} name="search" size={20} className="wl-search-icon" />
          <input type="search" value={search} onChange={event => setSearch(event.target.value)}
            aria-label="Search projects" placeholder="Search projects" />
        </label>
      </div>

      {/* Project portfolio */}
      <div className="wl-grid">
        {filteredProjects.map(project => {
          const targetUrl = project.href || `${projectBase.replace(/\/$/, "")}/${project.slug}`;
          return (
            <Link
              key={project.slug}
              to={targetUrl}
              state={{ project }}
              className="wl-project"
              aria-label={`View project: ${project.title}`}
            >
              {project.infographicHtml ? (
                <div className="w-full aspect-[2/1] rounded-[22px] overflow-hidden bg-white relative isolate">
                  <iframe
                    srcDoc={`<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;}</style>${project.infographicHtml}`}
                    title={`${project.title} preview`}
                    sandbox="allow-scripts"
                    scrolling="no"
                    className="mp-project-artwork-sprite w-full h-full border-0 pointer-events-none block"
                  />
                </div>
              ) : project.thumbnailUrl ? (
                <div className="w-full aspect-[2/1] rounded-[22px] overflow-hidden bg-surface relative isolate">
                  <img
                    src={project.thumbnailUrl}
                    alt={project.thumbnailAlt || project.title}
                    className="mp-project-artwork-sprite w-full h-full object-cover"
                  />
                </div>
              ) : (
                <ProjectArtwork project={project} />
              )}
              <div className="wl-project-information">
                <span className="wl-status"><i />{project.status}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="wl-project-bottom">
                  <div className="wl-tags">
                    {(project.tags || []).map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <div className="wl-empty">
          <p>No projects match your search.</p>
          <button type="button" onClick={() => { setCategory("All projects"); setSearch(""); }}>
            Clear filters
          </button>
        </div>
      )}

      <style>{`
        /* Theme matches your existing Figtree-based site. */
        .wl-section{--wl-ink:#0b0c0e;--wl-blue:#1763e5;--wl-sub:#54585f;--wl-border:#e3e5e8;width:100%;color:var(--wl-ink);font-family:inherit;box-sizing:border-box}
        .wl-section *{box-sizing:border-box}
        .wl-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:18px;margin-bottom:26px}
        .wl-heading h2{margin:0;font-size:clamp(32px,4vw,56px);line-height:1.05;letter-spacing:-.035em;font-weight:700}
        .wl-heading p{margin:10px 0 0;color:var(--wl-sub);font-size:16px;line-height:1.5}
        .wl-count{white-space:nowrap;font-size:14px;color:var(--wl-sub)}
        .wl-toolbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:24px}
        .wl-filters{flex:1;display:flex;gap:8px;flex-wrap:wrap}
        .wl-filter{border:1px solid transparent;border-radius:999px;background:#f3f4f5;color:var(--wl-ink);font:inherit;font-size:13px;font-weight:500;padding:9px 13px;line-height:1.3;cursor:pointer;transition:background .2s,color .2s;white-space:nowrap}
        .wl-filter:hover{background:#e8f0ff}
        .wl-filter.is-active{background:#0b0c0e;color:#fff}
        .wl-search{display:flex;align-items:center;gap:8px;border:1px solid var(--wl-border);border-radius:999px;padding:10px 13px;min-width:180px;max-width:225px}
        .wl-search:focus-within{border-color:var(--wl-blue)}
        .wl-search-icon{color:#7d838b;flex-shrink:0}
        .wl-search input{border:none;outline:none;width:100%;background:transparent;min-width:0;font:inherit;font-size:14px;color:var(--wl-ink)}
        .wl-search input::placeholder{color:#858a91}
        .wl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px 20px}
        .wl-project{display:flex;flex-direction:column;min-width:0;gap:12px;color:inherit;text-decoration:none}
        .wl-project:focus-visible,.wl-filter:focus-visible,.wl-empty button:focus-visible{outline:2px solid var(--wl-blue);outline-offset:5px;border-radius:8px}
        .wl-project-information{padding:0 3px;display:flex;flex-direction:column;flex:1;gap:8px}
        .wl-status{display:flex;align-items:center;gap:7px;color:var(--wl-sub);font-size:13px}
        .wl-status i{width:7px;height:7px;background:#8b9199;border-radius:50%}
        .wl-project h3{margin:0;font-size:22px;font-weight:700;letter-spacing:-.02em;line-height:1.2;transition:color .2s}
        .wl-project:hover h3{color:var(--wl-blue)}
        .wl-project p{margin:0;font-size:15px;color:var(--wl-sub);line-height:1.5}
        .wl-project-bottom{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
        .wl-tags{display:flex;gap:6px;flex-wrap:wrap}
        .wl-tags span{background:#f2f3f5;font-size:12px;padding:5px 8px;border-radius:999px;line-height:1.3}
        .wl-view-link{display:flex;align-items:center;gap:4px;white-space:nowrap;color:var(--wl-blue);font-size:14px;font-weight:600}
        .wl-project:hover .wl-view-link{text-decoration:underline}
        .wl-empty{text-align:center;border-radius:18px;background:#f3f4f5;padding:35px 20px}
        .wl-empty p{margin:0 0 10px;color:var(--wl-sub)}
        .wl-empty button{background:none;border:none;color:var(--wl-blue);font:inherit;font-weight:600;cursor:pointer}

        /* Original artwork is rendered from the approved image. */
        .mp-project-artwork-sprite{transition:transform .38s ease}
        .wl-project:hover .mp-project-artwork-sprite{transform:scale(1.035)}
        @media(max-width:900px){.wl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.wl-heading{align-items:start}.wl-filters{flex-basis:100%}.wl-search{max-width:none;width:100%}.wl-project h3{font-size:20px}}
        @media(max-width:580px){.wl-grid{grid-template-columns:1fr;gap:26px}.wl-heading{flex-direction:column;gap:9px}.wl-heading h2{font-size:34px}.wl-heading p{font-size:15px}.wl-toolbar{gap:14px}.wl-filters{gap:6px}.wl-filter{font-size:12px;padding:9px 11px}.wl-project h3{font-size:22px}.wl-project-bottom{gap:9px}.wl-count{font-size:13px}}
        @media(prefers-reduced-motion:reduce){.wl-section *,.wl-section *::before,.wl-section *::after{animation:none!important;transition:none!important}}
      `}</style>
    </section>
  );
}
