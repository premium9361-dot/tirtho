import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Database,
  Edit3,
  Globe,
  HelpCircle,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import type { SiteContactConfig } from '../../config/contact';
import type { FaqItem } from '../../data/faqs';
import type { PlatformConfig, PlatformProblem } from '../../data/platforms';
import {
  deleteFaqItem,
  deletePlatformService,
  saveContactSettings,
  seedDefaultCatalogToFirestore,
  upsertFaqItem,
  upsertPlatformService,
  type ManagedFaqItem,
} from '../../services/catalogService';
import { PlatformBrandIcon } from '../icons/PlatformIcons';

const ICON_OPTIONS = [
  { value: 'instagram', label: 'Instagram (Glossy)' },
  { value: 'facebook', label: 'Facebook (Glossy)' },
  { value: 'tiktok', label: 'TikTok (Glossy)' },
  { value: 'youtube', label: 'YouTube (Glossy)' },
  { value: 'snapchat', label: 'Snapchat (Glossy)' },
  { value: 'custom', label: 'Custom Sparkle Badge' },
];

interface ServicesManagerProps {
  platforms: PlatformConfig[];
  fromBackend: boolean;
  onMutated: () => Promise<void>;
}

export function ServicesManagerPanel({
  platforms,
  fromBackend,
  onMutated,
}: ServicesManagerProps) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [expandedId, setExpandedId] = useState<string | null>(platforms[0]?.id ?? null);
  const [editingPlatform, setEditingPlatform] = useState<PlatformConfig | null>(null);
  const [isNewPlatform, setIsNewPlatform] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Problem editing state
  const [editingProblem, setEditingProblem] = useState<{
    platformId: string;
    problem: PlatformProblem;
    isNew: boolean;
  } | null>(null);

  const runAction = async (fn: () => Promise<void>, successMessage: string) => {
    setBusy(true);
    setNotice(null);
    setError(null);
    try {
      await fn();
      await onMutated();
      setNotice(successMessage);
    } catch {
      setError('Backend update failed. Check administrator Firestore permissions.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedDefaults = () =>
    void runAction(
      () => seedDefaultCatalogToFirestore(),
      'All default services, problem options, FAQs, and contact links synced to Firestore.'
    );

  const handleToggleActive = (p: PlatformConfig) =>
    void runAction(
      () => upsertPlatformService({ ...p, active: !p.active }),
      `${p.name} marked ${!p.active ? 'Active' : 'Hidden'}.`
    );

  const handleReorderPlatform = (index: number, direction: -1 | 1) => {
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= platforms.length) return;
    const current = platforms[index];
    const target = platforms[swapIndex];
    void runAction(async () => {
      await Promise.all([
        upsertPlatformService({ ...current, sortOrder: swapIndex }),
        upsertPlatformService({ ...target, sortOrder: index }),
      ]);
    }, `Moved ${current.name}.`);
  };

  const handleSavePlatformForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPlatform) return;
    if (!editingPlatform.name.trim()) {
      setError('Service name is required.');
      return;
    }
    const slug =
      editingPlatform.id.trim() ||
      editingPlatform.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    void runAction(
      () =>
        upsertPlatformService({
          ...editingPlatform,
          id: slug || `service-${Date.now()}`,
        }),
      isNewPlatform ? `Added ${editingPlatform.name}.` : `Saved ${editingPlatform.name}.`
    ).then(() => {
      setEditingPlatform(null);
      setIsNewPlatform(false);
    });
  };

  const handleSaveProblem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProblem) return;
    const parent = platforms.find((p) => p.id === editingProblem.platformId);
    if (!parent) return;

    const { problem, isNew } = editingProblem;
    if (!problem.title.trim()) {
      setError('Problem option title is required.');
      return;
    }

    const updatedProblems = isNew
      ? [...parent.problems, { ...problem, id: problem.id || `prob-${Date.now()}` }]
      : parent.problems.map((item) => (item.id === problem.id ? problem : item));

    void runAction(
      () => upsertPlatformService({ ...parent, problems: updatedProblems }),
      isNew ? `Added "${problem.title}" option.` : `Updated "${problem.title}".`
    ).then(() => setEditingProblem(null));
  };

  const handleDeleteProblem = (platform: PlatformConfig, problemId: string) => {
    const updatedProblems = platform.problems.filter((item) => item.id !== problemId);
    void runAction(
      () => upsertPlatformService({ ...platform, problems: updatedProblems }),
      'Removed problem option.'
    );
  };

  const handleMoveProblem = (platform: PlatformConfig, idx: number, dir: -1 | 1) => {
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= platform.problems.length) return;
    const next = [...platform.problems];
    const temp = next[idx];
    next[idx] = next[swapIdx];
    next[swapIdx] = temp;
    void runAction(
      () => upsertPlatformService({ ...platform, problems: next }),
      'Reordered problem options.'
    );
  };

  return (
    <div className="mt-6 space-y-6">
      {/* Sync / Add Controls */}
      <div className="vt-panel rounded-2xl p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-white flex items-center gap-2">
            <Database className="w-4 h-4 text-[#287BFF]" />
            <span>Platform Services &amp; Problem Options</span>
          </p>
          <p className="mt-1 text-xs text-[#A5A5A5]">
            {fromBackend
              ? 'Live catalog active from Firestore backend.'
              : 'Using built-in catalog defaults. Click "Sync Defaults to Backend" once to store editable records in Firestore.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={handleSeedDefaults}
            className="vt-btn-outline-glow inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050505] px-4 py-2 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
          >
            {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5 text-[#287BFF]" />}
            <span>Sync Defaults to Backend</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setIsNewPlatform(true);
              setEditingPlatform({
                id: '',
                name: '',
                tagline: '',
                description: '',
                accentColor: '#145BFF',
                glowRgba: 'rgba(20, 91, 255, 0.25)',
                helpScope: '',
                iconKey: 'custom',
                sortOrder: platforms.length,
                active: true,
                problems: [],
              });
            }}
            className="vt-btn-glow inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#287BFF] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Service</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {error}
        </div>
      )}

      {/* Platform List */}
      <div className="space-y-4">
        {platforms.map((platform, idx) => {
          const expanded = expandedId === platform.id;
          return (
            <div key={platform.id} className="vt-panel rounded-2xl p-5 md:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#050505] p-1.5">
                    <PlatformBrandIcon
                      platformId={platform.iconKey || platform.id}
                      className="w-9 h-9"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{platform.name}</h3>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          platform.active
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                            : 'bg-white/10 text-[#A5A5A5] border border-white/15'
                        }`}
                      >
                        {platform.active ? 'Active' : 'Hidden'}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#A5A5A5]">
                        Order #{idx + 1} · {platform.problems.length} options
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#287BFF]">{platform.tagline}</p>
                    <p className="mt-1 text-xs text-[#A5A5A5] max-w-2xl">{platform.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={busy || idx === 0}
                    onClick={() => handleReorderPlatform(idx, -1)}
                    aria-label={`Move ${platform.name} up`}
                    className="rounded-lg border border-white/15 p-2 text-xs text-white hover:border-[#287BFF] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={busy || idx === platforms.length - 1}
                    onClick={() => handleReorderPlatform(idx, 1)}
                    aria-label={`Move ${platform.name} down`}
                    className="rounded-lg border border-white/15 p-2 text-xs text-white hover:border-[#287BFF] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => handleToggleActive(platform)}
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:border-[#287BFF] cursor-pointer"
                  >
                    {platform.active ? 'Hide' : 'Show'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewPlatform(false);
                      setEditingPlatform({ ...platform });
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:border-[#287BFF] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#287BFF]" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : platform.id)}
                    className="rounded-lg border border-[#287BFF]/45 bg-[#145BFF]/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#145BFF]/30 cursor-pointer"
                  >
                    {expanded ? 'Hide Options' : `Manage Options (${platform.problems.length})`}
                  </button>

                  {confirmDeleteId === platform.id ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        void runAction(
                          () => deletePlatformService(platform.id),
                          `Deleted ${platform.name}.`
                        );
                        setConfirmDeleteId(null);
                      }}
                      className="rounded-lg border border-rose-500/60 bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-200 cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(platform.id)}
                      aria-label={`Delete ${platform.name}`}
                      className="rounded-lg border border-white/15 p-2 text-rose-400 hover:border-rose-500/50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Expanded Problem Options CRUD */}
              {expanded && (
                <div className="mt-5 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]">
                      {platform.name} Problem Categories
                    </h4>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProblem({
                          platformId: platform.id,
                          isNew: true,
                          problem: {
                            id: `${platform.id}-prob-${Date.now()}`,
                            title: '',
                            summary: '',
                            preparationTip: '',
                          },
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#145BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#287BFF] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Option</span>
                    </button>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {platform.problems.map((prob, pIdx) => (
                      <div
                        key={prob.id}
                        className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#050505]/90 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white">{prob.title}</p>
                          <p className="mt-0.5 text-xs text-[#A5A5A5]">{prob.summary}</p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            disabled={busy || pIdx === 0}
                            onClick={() => handleMoveProblem(platform, pIdx, -1)}
                            aria-label="Move option up"
                            className="rounded border border-white/15 p-1.5 text-white hover:border-[#287BFF] disabled:opacity-35 cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={busy || pIdx === platform.problems.length - 1}
                            onClick={() => handleMoveProblem(platform, pIdx, 1)}
                            aria-label="Move option down"
                            className="rounded border border-white/15 p-1.5 text-white hover:border-[#287BFF] disabled:opacity-35 cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProblem({
                                platformId: platform.id,
                                isNew: false,
                                problem: { ...prob },
                              })
                            }
                            aria-label={`Edit ${prob.title}`}
                            className="rounded border border-white/15 p-1.5 text-[#287BFF] hover:border-[#287BFF] cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleDeleteProblem(platform, prob.id)}
                            aria-label={`Delete ${prob.title}`}
                            className="rounded border border-white/15 p-1.5 text-rose-400 hover:border-rose-500/50 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add / Edit Platform Modal */}
      {editingPlatform && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <form
            onSubmit={handleSavePlatformForm}
            className="vt-panel w-full max-w-lg rounded-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">
                {isNewPlatform ? 'Add New Platform / Service' : `Edit ${editingPlatform.name}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingPlatform(null)}
                className="rounded-full border border-white/15 p-1.5 text-[#A5A5A5] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-white">Service Name *</label>
                <input
                  type="text"
                  required
                  value={editingPlatform.name}
                  onChange={(e) =>
                    setEditingPlatform({ ...editingPlatform, name: e.target.value })
                  }
                  placeholder="e.g. Threads or X"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-white">Icon Style</label>
                <select
                  value={editingPlatform.iconKey}
                  onChange={(e) =>
                    setEditingPlatform({ ...editingPlatform, iconKey: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
                >
                  {ICON_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Tagline</label>
              <input
                type="text"
                value={editingPlatform.tagline}
                onChange={(e) =>
                  setEditingPlatform({ ...editingPlatform, tagline: e.target.value })
                }
                placeholder="Short subtitle"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Card Description</label>
              <textarea
                rows={2}
                value={editingPlatform.description}
                onChange={(e) =>
                  setEditingPlatform({ ...editingPlatform, description: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Help Scope Summary</label>
              <textarea
                rows={2}
                value={editingPlatform.helpScope}
                onChange={(e) =>
                  setEditingPlatform({ ...editingPlatform, helpScope: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingPlatform(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#145BFF] px-5 py-2 text-xs font-semibold text-white hover:bg-[#287BFF] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{busy ? 'Saving...' : 'Save Service'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add / Edit Problem Option Modal */}
      {editingProblem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <form
            onSubmit={handleSaveProblem}
            className="vt-panel w-full max-w-md rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingProblem.isNew ? 'Add Problem Option' : 'Edit Problem Option'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingProblem(null)}
                className="rounded-full border border-white/15 p-1.5 text-[#A5A5A5] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Title *</label>
              <input
                type="text"
                required
                value={editingProblem.problem.title}
                onChange={(e) =>
                  setEditingProblem({
                    ...editingProblem,
                    problem: { ...editingProblem.problem, title: e.target.value },
                  })
                }
                placeholder="e.g. Instagram Account Suspended"
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Summary</label>
              <textarea
                rows={2}
                value={editingProblem.problem.summary}
                onChange={(e) =>
                  setEditingProblem({
                    ...editingProblem,
                    problem: { ...editingProblem.problem, summary: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Preparation Tip</label>
              <textarea
                rows={2}
                value={editingProblem.problem.preparationTip}
                onChange={(e) =>
                  setEditingProblem({
                    ...editingProblem,
                    problem: { ...editingProblem.problem, preparationTip: e.target.value },
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingProblem(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#145BFF] px-5 py-2 text-xs font-semibold text-white hover:bg-[#287BFF] cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{busy ? 'Saving...' : 'Save Option'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

interface FaqsAndContactProps {
  faqs: ManagedFaqItem[];
  contact: SiteContactConfig;
  onMutated: () => Promise<void>;
}

export function FaqsAndContactPanel({ faqs, contact, onMutated }: FaqsAndContactProps) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [editingFaq, setEditingFaq] = useState<ManagedFaqItem | null>(null);
  const [isNewFaq, setIsNewFaq] = useState(false);

  const [contactForm, setContactForm] = useState<SiteContactConfig>(contact);
  useEffect(() => {
    setContactForm(contact);
  }, [contact]);

  const runAction = async (fn: () => Promise<void>, successMessage: string) => {
    setBusy(true);
    setNotice(null);
    setError(null);
    try {
      await fn();
      await onMutated();
      setNotice(successMessage);
    } catch {
      setError('Update failed. Check administrator Firestore permissions.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq || !editingFaq.question.trim() || !editingFaq.answer.trim()) {
      setError('Both question and answer are required.');
      return;
    }
    void runAction(
      () =>
        upsertFaqItem({
          ...editingFaq,
          id: editingFaq.id || `faq-${Date.now()}`,
        }),
      isNewFaq ? 'Added FAQ item.' : 'Updated FAQ item.'
    ).then(() => {
      setEditingFaq(null);
      setIsNewFaq(false);
    });
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    void runAction(
      () => saveContactSettings(contactForm),
      'Contact & social links updated across site.'
    );
  };

  return (
    <div className="mt-6 space-y-8">
      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
          {error}
        </div>
      )}

      {/* FAQ CRUD Section */}
      <div className="vt-panel rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-[#287BFF]" />
            <div>
              <h3 className="text-base font-bold text-white">Frequently Asked Questions</h3>
              <p className="text-xs text-[#A5A5A5]">
                Add, edit, or delete public FAQs displayed on Home &amp; FAQ pages.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsNewFaq(true);
              setEditingFaq({
                id: `faq-${Date.now()}`,
                question: '',
                answer: '',
                category: 'Service',
                sortOrder: faqs.length,
              });
            }}
            className="vt-btn-glow inline-flex items-center gap-1.5 rounded-full bg-[#145BFF] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add FAQ</span>
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {faqs.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#050505]/90 p-4 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold text-[#287BFF]">{item.category}</span>
                <p className="mt-0.5 text-sm font-bold text-white">{item.question}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5]">{item.answer}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setIsNewFaq(false);
                    setEditingFaq({ ...item });
                  }}
                  aria-label="Edit FAQ"
                  className="rounded-lg border border-white/15 p-2 text-[#287BFF] hover:border-[#287BFF] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    void runAction(() => deleteFaqItem(item.id), 'Deleted FAQ item.')
                  }
                  aria-label="Delete FAQ"
                  className="rounded-lg border border-white/15 p-2 text-rose-400 hover:border-rose-500/50 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Social URLs Manager */}
      <form onSubmit={handleSaveContact} className="vt-panel rounded-2xl p-6 space-y-5">
        <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
          <Globe className="w-5 h-5 text-[#22C55E]" />
          <div>
            <h3 className="text-base font-bold text-white">Live Contact &amp; Social Links</h3>
            <p className="text-xs text-[#A5A5A5]">
              Control WhatsApp, Phone, and Social links used across Header, Footer, and Contact cards.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-white">WhatsApp Number</label>
            <input
              type="text"
              value={contactForm.WHATSAPP_NUMBER}
              onChange={(e) =>
                setContactForm({ ...contactForm, WHATSAPP_NUMBER: e.target.value })
              }
              placeholder="+8801..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">Phone Number</label>
            <input
              type="text"
              value={contactForm.PHONE_NUMBER}
              onChange={(e) =>
                setContactForm({ ...contactForm, PHONE_NUMBER: e.target.value })
              }
              placeholder="+8801..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">Instagram URL</label>
            <input
              type="url"
              value={contactForm.INSTAGRAM_URL}
              onChange={(e) =>
                setContactForm({ ...contactForm, INSTAGRAM_URL: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">Facebook URL</label>
            <input
              type="text"
              value={contactForm.FACEBOOK_URL}
              onChange={(e) =>
                setContactForm({ ...contactForm, FACEBOOK_URL: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">TikTok URL</label>
            <input
              type="text"
              value={contactForm.TIKTOK_URL}
              onChange={(e) =>
                setContactForm({ ...contactForm, TIKTOK_URL: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">YouTube URL</label>
            <input
              type="text"
              value={contactForm.YOUTUBE_URL}
              onChange={(e) =>
                setContactForm({ ...contactForm, YOUTUBE_URL: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white">Snapchat URL</label>
            <input
              type="text"
              value={contactForm.SNAPCHAT_URL}
              onChange={(e) =>
                setContactForm({ ...contactForm, SNAPCHAT_URL: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={busy}
            className="vt-btn-glow inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{busy ? 'Saving...' : 'Save Contact Links'}</span>
          </button>
        </div>
      </form>

      {/* Edit / Add FAQ Modal */}
      {editingFaq && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <form onSubmit={handleSaveFaq} className="vt-panel w-full max-w-lg rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">
                {isNewFaq ? 'Add FAQ' : 'Edit FAQ'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingFaq(null)}
                className="rounded-full border border-white/15 p-1.5 text-[#A5A5A5] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Category</label>
              <select
                value={editingFaq.category}
                onChange={(e) =>
                  setEditingFaq({ ...editingFaq, category: e.target.value as FaqItem['category'] })
                }
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              >
                <option value="Service">Service</option>
                <option value="Process">Process</option>
                <option value="Security">Security</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Question *</label>
              <input
                type="text"
                required
                value={editingFaq.question}
                onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white">Answer *</label>
              <textarea
                rows={4}
                required
                value={editingFaq.answer}
                onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingFaq(null)}
                className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#145BFF] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{busy ? 'Saving...' : 'Save FAQ'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
