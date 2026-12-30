import React from "react";
import graphics from "./work-graphics.png";

// The PNG is the ORIGINAL approved mockup, not newly generated icons.
// Each card displays only the coordinates of its own illustration.
const SOURCE_WIDTH = 1536;
const SOURCE_HEIGHT = 1024;
const ASSET_URL = typeof graphics === "string" ? graphics : graphics.src;

const ARTWORK = {
  whatsapp: { x: 58, y: 210, w: 459, h: 237, alt: "WhatsApp enquiry flows through an AI agent and receives an automatic reply", keys: ["whatsapp", "whatsapp-business", "whatsapp-business-automation"] },
  leads: { x: 540, y: 210, w: 454, h: 239, alt: "A submitted lead form is converted into a structured spreadsheet", keys: ["leads", "forms-to-sheets", "smart-lead-capture", "lead-capture"] },
  news: { x: 1018, y: 210, w: 463, h: 240, alt: "News sources are summarized by AI into a Telegram digest", keys: ["news", "daily-news", "daily-ai-news-digest"] },
  audio: { x: 52, y: 631, w: 465, h: 226, alt: "An audio recording is converted into a written transcript", keys: ["audio", "audio-transcription", "audio-to-text-assistant"] },
  events: { x: 540, y: 630, w: 454, h: 229, alt: "A calendar workflow discovers two nearby events", keys: ["events", "events-discovery", "community-event-discovery"] },
  telegram: { x: 1018, y: 630, w: 469, h: 230, alt: "A Telegram message automatically creates a task and saves a spreadsheet entry", keys: ["telegram", "telegram-receiver", "telegram-bot-receiver"] },
};

function normalize(value) {
  return String(value || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function getArtwork({ project, slug, title, illustration }) {
  const keys = [illustration, slug, title, project?.illustration, project?.slug, project?.title, project?.name, project?.id]
    .map(normalize)
    .filter(Boolean);
  return Object.values(ARTWORK).find(art => art.keys.some(key => keys.includes(key)));
}

export default function ProjectArtwork({ project, slug, title, illustration, className = "" }) {
  const art = getArtwork({ project, slug, title, illustration });
  if (!art) {
    return (
      <div className={className} style={{ aspectRatio: "2 / 1", display: "grid", placeItems: "center", background: "#f2f4f7", borderRadius: 22, color: "#64748b" }}>
        Project preview coming soon
      </div>
    );
  }

  return (
    <div
      className={`mp-project-artwork ${className}`}
      role="img"
      aria-label={art.alt}
      style={{
        width: "100%",
        aspectRatio: "2 / 1",
        position: "relative",
        overflow: "hidden",
        borderRadius: 22,
        backgroundColor: "#fff",
        isolation: "isolate",
      }}
    >
      <div
        className="mp-project-artwork-sprite"
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("${ASSET_URL}")`,
          backgroundRepeat: "no-repeat",
          backgroundSize: `${(SOURCE_WIDTH / art.w) * 100}% ${(SOURCE_HEIGHT / art.h) * 100}%`,
          backgroundPosition: `${(art.x / (SOURCE_WIDTH - art.w)) * 100}% ${(art.y / (SOURCE_HEIGHT - art.h)) * 100}%`,
        }}
      />
    </div>
  );
}
