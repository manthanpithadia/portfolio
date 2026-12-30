import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import ProjectArtwork from './ProjectArtwork';

const CATEGORIES = [
  'Customer support',
  'Sales & leads',
  'Content',
  'AI assistants',
  'Data & reporting',
  'Operations',
];

const STAGES = [
  { value: 'concept', label: 'Concept' },
  { value: 'learning_project', label: 'Learning project' },
  { value: 'tested_prototype', label: 'Tested prototype' },
  { value: 'client_case_study', label: 'Client case study' },
];

const STATUSES = ['draft', 'published', 'archived'];

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: 'AI assistants',
  stage: 'learning_project',
  status: 'draft',
  featured: false,
  short_description: '',
  tags: '',
  thumbnail_path: '',
  thumbnail_alt: '',
  video_url: '',
  infographic_html: '',
  setup_cost: 'Quote pending',
  monthly_fee: 'Quote pending',
  client_subscription_costs: '',
  final_deliverables: '',
  overview: '',
  lessons_learned: '',
  business_problems: '',
  benefits: '',
};

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function toLines(arr) {
  return Array.isArray(arr) ? arr.join('\n') : '';
}

function fromLines(str) {
  return String(str || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB

async function compressImageUnder2MB(file) {
  if (file.size <= MAX_IMAGE_BYTES) return file;

  const bitmap = await createImageBitmap(file);
  const maxWidth = 1600;
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(bitmap, 0, 0, width, height);

  const qualities = [0.85, 0.75, 0.65, 0.55, 0.45, 0.35];
  for (const q of qualities) {
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, 'image/webp', q)
    );
    if (blob && blob.size <= MAX_IMAGE_BYTES) {
      return new File([blob], file.name.replace(/\.[^.]+$/, '.webp'), {
        type: 'image/webp',
      });
    }
  }

  const fallbackBlob = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', 0.4)
  );
  return new File([fallbackBlob], file.name.replace(/\.[^.]+$/, '.jpg'), {
    type: 'image/jpeg',
  });
}

export default function Admin() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [projects, setProjects] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [pendingFile, setPendingFile] = useState(null);
  const [pendingPreviewUrl, setPendingPreviewUrl] = useState('');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data?.session || null);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const loadProjects = async () => {
    if (!supabase) return;
    setLoadingProjects(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else {
      setProjects(data || []);
    }
    setLoadingProjects(false);
  };

  useEffect(() => {
    if (session) {
      loadProjects();
    }
  }, [session]);

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError(error.message);
    }
    setSigningIn(false);
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setProjects([]);
    setShowForm(false);
    setEditingId(null);
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setPendingFile(null);
    setPendingPreviewUrl('');
    setFeedback({ type: '', text: '' });
    setShowForm(true);
  };

  const openEditForm = (proj) => {
    setEditingId(proj.id);
    setPendingFile(null);
    setPendingPreviewUrl('');
    setForm({
      title: proj.title || '',
      slug: proj.slug || '',
      category: proj.category || 'AI assistants',
      stage: proj.stage || 'learning_project',
      status: proj.status || 'draft',
      featured: Boolean(proj.featured),
      short_description: proj.short_description || '',
      tags: Array.isArray(proj.tags) ? proj.tags.join(', ') : '',
      thumbnail_path: proj.thumbnail_path || '',
      thumbnail_alt: proj.thumbnail_alt || '',
      video_url: proj.video_url || '',
      infographic_html: proj.infographic_html || '',
      setup_cost: proj.setup_cost || 'Quote pending',
      monthly_fee: proj.monthly_fee || 'Quote pending',
      client_subscription_costs: toLines(proj.client_subscription_costs),
      final_deliverables: toLines(proj.final_deliverables),
      overview: proj.overview || '',
      lessons_learned: proj.lessons_learned || '',
      business_problems: toLines(proj.business_problems),
      benefits: toLines(proj.benefits),
    });
    setFeedback({ type: '', text: '' });
    setShowForm(true);
  };

  const handleThumbnailSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPendingFile(file);
    setPendingPreviewUrl(URL.createObjectURL(file));
    setFeedback({ type: 'success', text: 'Image selected. Click Save to upload and apply.' });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    setFeedback({ type: '', text: '' });

    let nextThumbnailPath = form.thumbnail_path.trim() || null;

    if (pendingFile) {
      const fileToUpload = await compressImageUnder2MB(pendingFile);
      const ext = fileToUpload.name.split('.').pop();
      const fileName = `${Date.now()}-${slugify(form.slug || form.title || 'project')}.${ext}`;

      // 1) Upload new image
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('project-media')
        .upload(fileName, fileToUpload, { upsert: true });

      if (uploadError) {
        setFeedback({ type: 'error', text: `Upload failed: ${uploadError.message}` });
        setSaving(false);
        return;
      }

      // 2) Delete old image from Supabase Storage if DB already has one
      const existingProject = editingId ? projects.find((p) => p.id === editingId) : null;
      const oldPath = existingProject?.thumbnail_path;
      if (oldPath && oldPath !== uploadData.path) {
        await supabase.storage.from('project-media').remove([oldPath]);
      }

      // 3) Store new path to save into DB
      nextThumbnailPath = uploadData.path;
    }

    const payload = {
      title: form.title.trim(),
      slug: slugify(form.slug || form.title),
      category: form.category,
      stage: form.stage,
      status: form.status,
      featured: form.featured,
      short_description: form.short_description.trim(),
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      thumbnail_path: nextThumbnailPath,
      thumbnail_alt: form.thumbnail_alt.trim() || null,
      video_url: form.video_url.trim() || null,
      infographic_html: form.infographic_html.trim() || null,
      setup_cost: form.setup_cost.trim() || 'Quote pending',
      monthly_fee: form.monthly_fee.trim() || 'Quote pending',
      client_subscription_costs: fromLines(form.client_subscription_costs),
      final_deliverables: fromLines(form.final_deliverables),
      overview: form.overview.trim(),
      lessons_learned: form.lessons_learned.trim(),
      business_problems: fromLines(form.business_problems),
      benefits: fromLines(form.benefits),
    };

    const { error } = editingId
      ? await supabase.from('projects').update(payload).eq('id', editingId)
      : await supabase.from('projects').insert(payload);

    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else {
      setFeedback({
        type: 'success',
        text: editingId ? 'Project updated.' : 'Project created.',
      });
      setShowForm(false);
      setEditingId(null);
      setPendingFile(null);
      setPendingPreviewUrl('');
      await loadProjects();
    }
    setSaving(false);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = async () => {
    if (!supabase || selectedIds.length === 0) return;
    if (!window.confirm(`Delete ${selectedIds.length} selected project(s) and their thumbnails?`)) return;

    const toDelete = projects.filter((p) => selectedIds.includes(p.id));
    const paths = toDelete.map((p) => p.thumbnail_path).filter(Boolean);
    if (paths.length > 0) {
      await supabase.storage.from('project-media').remove(paths);
    }

    const { error } = await supabase.from('projects').delete().in('id', selectedIds);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else {
      setFeedback({ type: 'success', text: `Deleted ${selectedIds.length} project(s).` });
      setSelectedIds([]);
      setSelectMode(false);
      await loadProjects();
    }
  };

  const filteredProjects = projects.filter(
    (p) => statusFilter === 'all' || p.status === statusFilter
  );

  if (!supabase) {
    return (
      <main className="mx-auto max-w-[1120px] px-6 py-16">
        <div className="rounded-[24px] bg-surface p-8 text-center">
          <h1 className="m-0 text-[28px] font-medium text-ink">Supabase not configured</h1>
          <p className="mt-2 text-sub-text">
            Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to <code>.env.local</code>.
          </p>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="mx-auto max-w-[1120px] px-6 py-16">
        <div className="rounded-[24px] bg-surface p-8 text-center text-sub-text">
          Checking session...
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="mx-auto max-w-[460px] px-6 py-16">
        <div className="rounded-[24px] border border-border-subtle bg-white p-8 shadow-[0_12px_32px_rgba(15,23,42,0.06)]">
          <span className="inline-flex items-center bg-[#e8f0ff] text-primary px-3 py-1 rounded-full text-[12px] font-semibold mb-4">
            Protected Area
          </span>
          <h1 className="m-0 text-[28px] font-medium tracking-[-0.025em] text-ink">
            Admin Sign In
          </h1>
          <p className="mt-2 mb-6 text-[15px] text-sub-text">
            Sign in with your Supabase admin account to manage portfolio projects.
          </p>

          <form onSubmit={handleSignIn} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 text-[14px] font-medium text-ink">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="rounded-[12px] border border-border-subtle px-3.5 py-2.5 text-[15px] outline-none focus:border-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[14px] font-medium text-ink">
              Password
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="rounded-[12px] border border-border-subtle px-3.5 py-2.5 text-[15px] outline-none focus:border-primary"
              />
            </label>

            {authError && (
              <p className="m-0 text-[13px] text-red-600 bg-red-50 rounded-[10px] px-3 py-2">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="mt-2 rounded-full bg-ink text-white py-3.5 px-6 text-[15px] font-medium hover:bg-primary transition-colors disabled:opacity-60 cursor-pointer"
            >
              {signingIn ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1120px] px-6 py-10 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <span className="inline-flex items-center bg-[#e8f0ff] text-primary px-3 py-1 rounded-full text-[12px] font-semibold mb-2">
            Portfolio CMS
          </span>
          <h1 className="m-0 text-[32px] md:text-[40px] font-medium tracking-[-0.025em] text-ink">
            Manage Projects
          </h1>
          <p className="mt-1 mb-0 text-[14px] text-sub-text">
            Signed in as <strong className="text-ink">{session.user.email}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="rounded-full border border-border-subtle px-5 py-2.5 text-[14px] font-medium text-ink hover:border-primary hover:text-primary transition-colors"
          >
            View site
          </Link>
          <button
            type="button"
            onClick={openNewForm}
            className="rounded-full bg-ink text-white px-5 py-2.5 text-[14px] font-medium hover:bg-primary transition-colors cursor-pointer"
          >
            + New project
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-full bg-surface text-sub-text px-5 py-2.5 text-[14px] font-medium hover:text-ink transition-colors cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>

      {feedback.text && (
        <div
          className={`rounded-[14px] px-4 py-3 text-[14px] ${
            feedback.type === 'error'
              ? 'bg-red-50 text-red-700 border border-red-200'
              : 'bg-[#e8f0ff] text-primary border border-[#c9daf7]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Create / Edit Slide-Over Drawer */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
          onClick={() => setShowForm(false)}
        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[680px] bg-white h-full flex flex-col shadow-2xl"
          >
            {/* Sticky Drawer Header */}
            <div className="px-6 py-5 border-b border-border-subtle flex items-center justify-between gap-4 bg-white">
              <div>
                <h2 className="m-0 text-[22px] font-semibold text-ink">
                  {editingId ? 'Edit project' : 'New project'}
                </h2>
                <p className="m-0 text-[13px] text-sub-text mt-0.5">
                  {editingId ? `Updating /projects/${form.slug}` : 'Add a new automation to your portfolio'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close editor"
                className="w-9 h-9 rounded-full bg-surface text-ink flex items-center justify-center text-[20px] hover:bg-border-subtle cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6">
              {/* Section 1: Basics */}
              <div className="rounded-[18px] bg-surface/60 border border-border-subtle p-5 flex flex-col gap-4">
                <h3 className="m-0 text-[14px] uppercase tracking-wider font-semibold text-muted-text">
                  1. Basics
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    Title *
                    <input
                      required
                      value={form.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setForm((p) => ({
                          ...p,
                          title,
                          slug: editingId ? p.slug : slugify(title),
                        }));
                      }}
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    URL Slug *
                    <input
                      required
                      value={form.slug}
                      onChange={(e) => setForm((p) => ({ ...p, slug: slugify(e.target.value) }))}
                      placeholder="whatsapp-business"
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-mono font-normal outline-none focus:border-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    Category
                    <select
                      value={form.category}
                      onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    Stage
                    <select
                      value={form.stage}
                      onChange={(e) => setForm((p) => ({ ...p, stage: e.target.value }))}
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    >
                      {STAGES.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Status Pills + Featured */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold text-ink mr-1">Status:</span>
                    {STATUSES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, status: st }))}
                        className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold capitalize transition-colors cursor-pointer ${
                          form.status === st
                            ? 'bg-ink text-white'
                            : 'bg-white border border-border-subtle text-sub-text hover:border-primary'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <label className="flex items-center gap-2 text-[13px] font-semibold text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                      className="w-4 h-4 accent-primary"
                    />
                    ★ Featured
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                  Short description
                  <textarea
                    rows={2}
                    value={form.short_description}
                    onChange={(e) => setForm((p) => ({ ...p, short_description: e.target.value }))}
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                  Tags (comma-separated)
                  <input
                    value={form.tags}
                    onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))}
                    placeholder="n8n, WhatsApp, AI agent"
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                  />
                </label>
              </div>

              {/* Section 2: Media */}
              <div className="rounded-[18px] bg-surface/60 border border-border-subtle p-5 flex flex-col gap-4">
                <h3 className="m-0 text-[14px] uppercase tracking-wider font-semibold text-muted-text">
                  2. Media
                </h3>

                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-semibold text-ink">Thumbnail image</span>
                  <div className="flex flex-wrap items-center gap-4">
                    {(pendingPreviewUrl || form.thumbnail_path) && (
                      <img
                        src={
                          pendingPreviewUrl ||
                          supabase.storage
                            .from('project-media')
                            .getPublicUrl(form.thumbnail_path).data?.publicUrl
                        }
                        alt="Thumbnail preview"
                        className="w-24 h-14 rounded-[10px] object-cover border border-border-subtle bg-white"
                      />
                    )}
                    <label className="inline-flex items-center gap-2 rounded-full bg-white border border-border-subtle px-4 py-2 text-[13px] font-medium text-ink hover:border-primary cursor-pointer">
                      <span>{pendingFile ? 'Change image' : 'Select image'}</span>
                      <input
                        type="file"
                        accept="image/webp,image/png,image/jpeg"
                        onChange={handleThumbnailSelect}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={async () => {
                        const name = form.title.trim() || 'this project';
                        const desc = form.short_description.trim() || 'an automated workflow';
                        const prompt = `Review the attached reference infographic images and create a new, clean, modern workflow infographic thumbnail for "${name}" (${desc}).\n\nDesign & Style Rules:\n- Match the exact Light AI Agency visual style: soft pastel background (#BFD8FF blue, #CCECE3 mint, #E4DCFF lavender, or #FFE4D4 peach) with subtle dot-grid texture and soft white radial glow.\n- Crisp white floating UI cards (#FFFFFF) with soft drop shadows, rounded corners (14px-18px), #0B0C0E dark ink text, and #1763E5 primary blue accent icons/connectors.\n- Clean, minimal 3-step left-to-right flow (Input -> AI / n8n Hub -> Output) with generous padding around the edges so nothing is clipped.\n\nDimensions & Aspect Ratio:\n- Aspect ratio: 2:1 (landscape)\n- Recommended resolution: 1200 x 600 px (or 1600 x 800 px), PNG or WebP.`;
                        await navigator.clipboard.writeText(prompt);
                        setFeedback({ type: 'success', text: 'Thumbnail prompt copied to clipboard!' });
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0ff] px-4 py-2 text-[13px] font-semibold text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                    >
                      Copy thumbnail prompt
                    </button>
                    {form.thumbnail_path && (
                      <span className="text-[12px] font-mono text-sub-text truncate max-w-[260px]">
                        {form.thumbnail_path}
                      </span>
                    )}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                  Demo Video URL (YouTube or MP4)
                  <input
                    type="url"
                    value={form.video_url}
                    onChange={(e) => setForm((p) => ({ ...p, video_url: e.target.value }))}
                    placeholder="https://youtube.com/watch?v=..."
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                  />
                </label>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-ink">
                      Infographic HTML / SVG Code (optional)
                    </span>
                    <label className="inline-flex items-center gap-1.5 rounded-full bg-white border border-border-subtle px-3 py-1 text-[12px] font-medium text-ink hover:border-primary cursor-pointer">
                      <span>Upload .html / .svg</span>
                      <input
                        type="file"
                        accept=".html,.htm,.svg,text/html,image/svg+xml"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const text = await file.text();
                          setForm((p) => ({ ...p, infographic_html: text }));
                          setFeedback({ type: 'success', text: 'Infographic code loaded. Click Save to publish.' });
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <textarea
                    rows={4}
                    value={form.infographic_html}
                    onChange={(e) => setForm((p) => ({ ...p, infographic_html: e.target.value }))}
                    placeholder={'<!doctype html><html><body style="margin:0;display:grid;place-items:center;font-family:sans-serif;background:#eef4ff"><h2>Your Infographic</h2></body></html>'}
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[13px] font-mono font-normal outline-none focus:border-primary"
                  />
                  {form.infographic_html.trim() && (
                    <div className="mt-2 rounded-[14px] border border-border-subtle overflow-hidden bg-white">
                      <div className="px-3 py-1.5 bg-surface border-b border-border-subtle text-[11px] font-semibold uppercase tracking-wider text-muted-text">
                        Live Infographic Preview
                      </div>
                      <iframe
                        srcDoc={form.infographic_html}
                        title="Infographic preview"
                        sandbox="allow-scripts"
                        className="w-full aspect-[16/10] border-0 block bg-white"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Section 3: Pricing & Delivery */}
              <div className="rounded-[18px] bg-surface/60 border border-border-subtle p-5 flex flex-col gap-4">
                <h3 className="m-0 text-[14px] uppercase tracking-wider font-semibold text-muted-text">
                  3. Pricing &amp; Delivery
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    One-time setup cost
                    <input
                      value={form.setup_cost}
                      onChange={(e) => setForm((p) => ({ ...p, setup_cost: e.target.value }))}
                      placeholder="e.g. $499 or Quote pending"
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    Monthly maintenance fee
                    <input
                      value={form.monthly_fee}
                      onChange={(e) => setForm((p) => ({ ...p, monthly_fee: e.target.value }))}
                      placeholder="e.g. $99/mo or Quote pending"
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    Final delivery includes (one per line)
                    <textarea
                      rows={3}
                      value={form.final_deliverables}
                      onChange={(e) => setForm((p) => ({ ...p, final_deliverables: e.target.value }))}
                      placeholder="Your own automation workflow&#10;Custom dashboard & monitoring"
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                    Client subscription costs (one per line)
                    <textarea
                      rows={3}
                      value={form.client_subscription_costs}
                      onChange={(e) => setForm((p) => ({ ...p, client_subscription_costs: e.target.value }))}
                      placeholder="WhatsApp Business API usage&#10;OpenAI API credits"
                      className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                    />
                  </label>
                </div>
              </div>

              {/* Section 4: Product Details */}
              <div className="rounded-[18px] bg-surface/60 border border-border-subtle p-5 flex flex-col gap-4">
                <h3 className="m-0 text-[14px] uppercase tracking-wider font-semibold text-muted-text">
                  4. Product Details
                </h3>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                  Business problems solved (one per line)
                  <textarea
                    rows={3}
                    value={form.business_problems}
                    onChange={(e) => setForm((p) => ({ ...p, business_problems: e.target.value }))}
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                  What&apos;s included / Benefits (one per line)
                  <textarea
                    rows={3}
                    value={form.benefits}
                    onChange={(e) => setForm((p) => ({ ...p, benefits: e.target.value }))}
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-ink">
                  What you get out of it / Overview
                  <textarea
                    rows={3}
                    value={form.lessons_learned}
                    onChange={(e) => setForm((p) => ({ ...p, lessons_learned: e.target.value }))}
                    className="rounded-[10px] border border-border-subtle bg-white px-3.5 py-2.5 text-[14px] font-normal outline-none focus:border-primary"
                  />
                </label>
              </div>
            </div>

            {/* Sticky Drawer Footer */}
            <div className="px-6 py-4 border-t border-border-subtle bg-white flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-full border border-border-subtle px-6 py-2.5 text-[14px] font-medium text-ink cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-full bg-primary text-white px-7 py-2.5 text-[14px] font-medium hover:bg-ink transition-colors disabled:opacity-60 cursor-pointer"
              >
                {saving ? 'Saving...' : editingId ? 'Save changes' : 'Create project'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter Chips + Select CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'published', label: 'Published' },
            { value: 'draft', label: 'Draft' },
            { value: 'archived', label: 'Archived' },
          ].map((chip) => (
            <button
              key={chip.value}
              type="button"
              onClick={() => setStatusFilter(chip.value)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                statusFilter === chip.value
                  ? 'bg-ink text-white'
                  : 'bg-surface text-ink hover:bg-[#e8f0ff]'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {selectMode && selectedIds.length > 0 && (
            <button
              type="button"
              onClick={handleBulkDelete}
              aria-label="Delete selected projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-red-600 text-white px-4 py-2 text-[13px] font-semibold hover:bg-red-700 transition-colors cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
              <span>Delete ({selectedIds.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setSelectMode((prev) => !prev);
              setSelectedIds([]);
            }}
            className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
              selectMode
                ? 'bg-primary text-white'
                : 'border border-border-subtle bg-white text-ink hover:border-primary'
            }`}
          >
            {selectMode ? 'Cancel select' : 'Select'}
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div>
        {loadingProjects ? (
          <div className="rounded-[20px] bg-surface p-8 text-center text-sub-text">
            Loading projects from Supabase...
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-[20px] bg-surface p-8 text-center text-sub-text">
            No projects found. Click <strong>+ New project</strong> to add one.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
            {filteredProjects.map((proj) => {
              const thumbUrl = proj.thumbnail_path
                ? supabase.storage.from('project-media').getPublicUrl(proj.thumbnail_path).data?.publicUrl
                : null;
              const isSelected = selectedIds.includes(proj.id);

              return (
                <article
                  key={proj.id}
                  onClick={() => (selectMode ? toggleSelect(proj.id) : openEditForm(proj))}
                  className="group min-w-0 flex flex-col gap-3 cursor-pointer"
                >
                  {/* 2:1 Thumbnail / Infographic / Artwork */}
                  <div
                    className={`w-full aspect-[2/1] rounded-[22px] overflow-hidden bg-surface relative isolate transition-all ${
                      isSelected ? 'ring-3 ring-primary ring-offset-2' : ''
                    }`}
                  >
                    {proj.infographic_html ? (
                      <iframe
                        srcDoc={`<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;}</style>${proj.infographic_html}`}
                        title={`${proj.title} preview`}
                        sandbox="allow-scripts"
                        scrolling="no"
                        className="w-full h-full border-0 pointer-events-none block bg-white transition-transform duration-300 group-hover:scale-[1.035]"
                      />
                    ) : thumbUrl ? (
                      <img
                        src={thumbUrl}
                        alt={proj.thumbnail_alt || proj.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <ProjectArtwork project={proj} className="transition-transform duration-300 group-hover:scale-[1.035]" />
                    )}

                    {selectMode && (
                      <div
                        className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold border-2 ${
                          isSelected
                            ? 'bg-primary border-primary text-white'
                            : 'bg-white/90 border-border-subtle text-transparent'
                        }`}
                      >
                        ✓
                      </div>
                    )}
                  </div>

                  {/* Card Body: Status + Title + Description only */}
                  <div className="px-[3px] flex flex-col flex-1 gap-1.5">
                    <span className="flex items-center gap-[7px] text-[13px] capitalize text-sub-text">
                      <i
                        className={`w-[7px] h-[7px] rounded-full inline-block ${
                          proj.status === 'published'
                            ? 'bg-[#16a34a]'
                            : proj.status === 'archived'
                            ? 'bg-[#8b9199]'
                            : 'bg-primary'
                        }`}
                      />
                      {proj.status}
                    </span>
                    <h3 className="m-0 text-[22px] font-bold tracking-[-0.02em] leading-[1.2] text-ink group-hover:text-primary transition-colors">
                      {proj.title}
                    </h3>
                    {proj.short_description && (
                      <p className="m-0 text-[15px] text-sub-text leading-[1.5] line-clamp-2">
                        {proj.short_description}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
