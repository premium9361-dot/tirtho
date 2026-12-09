import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Globe,
  Layers,
  Loader2,
  LogOut,
  MessageCircle,
  PhoneCall,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppHref } from '../config/contact';
import { useAuth } from '../context/AuthContext';
import { useCatalog } from '../context/CatalogContext';
import type { PlatformConfig } from '../data/platforms';
import {
  fetchAllFaqsForAdmin,
  fetchAllPlatformsForAdmin,
  type ManagedFaqItem,
} from '../services/catalogService';
import {
  deleteCallbackRequestAdmin,
  deleteSupportRequestAdmin,
  fetchCallbackRequestsForAdmin,
  fetchSupportRequestsForAdmin,
  updateCallbackRequestAdmin,
  updateSupportRequestAdmin,
} from '../services/supportService';
import {
  CALLBACK_REQUEST_STATUSES,
  computeAdminStats,
  filterSupportRequests,
  SUPPORT_REQUEST_STATUSES,
  type CallbackRequestRecord,
  type CallbackRequestStatus,
  type SupportRequestRecord,
  type SupportRequestStatus,
} from '../utils/supportLogic';
import {
  FaqsAndContactPanel,
  ServicesManagerPanel,
} from '../components/admin/CatalogManagerPanels';
import { SeoHead } from '../components/ui/SeoHead';

function statusTone(status: string): string {
  switch (status) {
    case 'New':
      return 'text-[#287BFF] border-[#287BFF]/45 bg-[#145BFF]/15';
    case 'Under Review':
    case 'In Progress':
      return 'text-amber-300 border-amber-500/40 bg-amber-500/10';
    case 'Contacted':
      return 'text-sky-300 border-sky-500/40 bg-sky-500/10';
    case 'Resolved':
      return 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10';
    default:
      return 'text-[#A5A5A5] border-white/15 bg-white/5';
  }
}

export function AdminDashboardPage() {
  const { user, authReady, isAdmin, checkingAdmin, authError, signInWithGoogle, logout } =
    useAuth();
  const { platforms: publicPlatforms, faqs: publicFaqs, contact, fromBackend, refreshCatalog } =
    useCatalog();

  const [activeTab, setActiveTab] = useState<'support' | 'callbacks' | 'services' | 'settings'>(
    'support'
  );
  const [requests, setRequests] = useState<SupportRequestRecord[]>([]);
  const [callbacks, setCallbacks] = useState<CallbackRequestRecord[]>([]);
  const [adminPlatforms, setAdminPlatforms] = useState<PlatformConfig[]>([]);
  const [adminFaqs, setAdminFaqs] = useState<ManagedFaqItem[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');

  // Selected Detail Drawer
  const [selectedRequest, setSelectedRequest] = useState<SupportRequestRecord | null>(null);
  const [editStatus, setEditStatus] = useState<SupportRequestStatus>('New');
  const [editNotes, setEditNotes] = useState('');
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [confirmDeleteRequest, setConfirmDeleteRequest] = useState(false);

  // Selected Callback Drawer
  const [selectedCallback, setSelectedCallback] = useState<CallbackRequestRecord | null>(null);
  const [editCbStatus, setEditCbStatus] = useState<CallbackRequestStatus>('New');
  const [editCbNotes, setEditCbNotes] = useState('');
  const [confirmDeleteCallback, setConfirmDeleteCallback] = useState(false);

  const loadDashboardData = useCallback(async () => {
    if (!authReady || !user || !isAdmin) return;
    setLoadingData(true);
    setLoadError(null);
    try {
      const [supportList, callbackList, managedPlatList, managedFaqList] = await Promise.all([
        fetchSupportRequestsForAdmin(),
        fetchCallbackRequestsForAdmin(),
        fetchAllPlatformsForAdmin().catch(() => []),
        fetchAllFaqsForAdmin().catch(() => []),
      ]);
      setRequests(supportList);
      setCallbacks(callbackList);
      setAdminPlatforms(managedPlatList.length > 0 ? managedPlatList : publicPlatforms);
      setAdminFaqs(managedFaqList.length > 0 ? managedFaqList : publicFaqs);
    } catch {
      setLoadError('Unable to load support records. Verify administrator permissions.');
    } finally {
      setLoadingData(false);
    }
  }, [authReady, user, isAdmin, publicPlatforms, publicFaqs]);

  useEffect(() => {
    void loadDashboardData();
  }, [loadDashboardData]);

  const handleCatalogMutated = useCallback(async () => {
    await refreshCatalog();
    const [managedPlatList, managedFaqList] = await Promise.all([
      fetchAllPlatformsForAdmin().catch(() => []),
      fetchAllFaqsForAdmin().catch(() => []),
    ]);
    if (managedPlatList.length > 0) setAdminPlatforms(managedPlatList);
    if (managedFaqList.length > 0) setAdminFaqs(managedFaqList);
  }, [refreshCatalog]);

  const stats = useMemo(() => computeAdminStats(requests), [requests]);

  const activePlatforms = adminPlatforms.length > 0 ? adminPlatforms : publicPlatforms;
  const activeFaqs = adminFaqs.length > 0 ? adminFaqs : publicFaqs;

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    for (const req of requests) {
      if (platformFilter === 'All' || req.platform === platformFilter) {
        set.add(req.problemCategory);
      }
    }
    return ['All', ...Array.from(set).sort()];
  }, [requests, platformFilter]);

  const filteredRequests = useMemo(
    () =>
      filterSupportRequests(requests, {
        search,
        platform: platformFilter,
        category: categoryFilter,
        status: statusFilter,
        dateFilter,
      }),
    [requests, search, platformFilter, categoryFilter, statusFilter, dateFilter]
  );

  const openRequestDetail = (req: SupportRequestRecord) => {
    setSelectedCallback(null);
    setConfirmDeleteCallback(false);
    setSelectedRequest(req);
    setEditStatus(req.status);
    setEditNotes(req.internalNotes);
    setSaveNotice(null);
    setConfirmDeleteRequest(false);
  };

  const openCallbackDetail = (cb: CallbackRequestRecord) => {
    setSelectedRequest(null);
    setConfirmDeleteRequest(false);
    setSelectedCallback(cb);
    setEditCbStatus(cb.status);
    setEditCbNotes(cb.internalNotes);
    setSaveNotice(null);
    setConfirmDeleteCallback(false);
  };

  const handleSaveRequestUpdate = async () => {
    if (!selectedRequest) return;
    setSavingUpdate(true);
    setSaveNotice(null);
    try {
      await updateSupportRequestAdmin(selectedRequest.requestId, {
        status: editStatus,
        internalNotes: editNotes,
      });
      setRequests((prev) =>
        prev.map((item) =>
          item.requestId === selectedRequest.requestId
            ? { ...item, status: editStatus, internalNotes: editNotes, updatedAt: new Date() }
            : item
        )
      );
      setSelectedRequest((prev) =>
        prev
          ? { ...prev, status: editStatus, internalNotes: editNotes, updatedAt: new Date() }
          : null
      );
      setSaveNotice('Changes saved to Firestore.');
    } catch {
      setSaveNotice('Failed to update request.');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleDeleteRequest = async () => {
    if (!selectedRequest) return;
    setSavingUpdate(true);
    try {
      await deleteSupportRequestAdmin(selectedRequest.requestId);
      setRequests((prev) => prev.filter((item) => item.requestId !== selectedRequest.requestId));
      setSelectedRequest(null);
      setConfirmDeleteRequest(false);
    } catch {
      setSaveNotice('Failed to delete request.');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleSaveCallbackUpdate = async () => {
    if (!selectedCallback) return;
    setSavingUpdate(true);
    setSaveNotice(null);
    try {
      await updateCallbackRequestAdmin(selectedCallback.callbackId, {
        status: editCbStatus,
        internalNotes: editCbNotes,
      });
      setCallbacks((prev) =>
        prev.map((item) =>
          item.callbackId === selectedCallback.callbackId
            ? { ...item, status: editCbStatus, internalNotes: editCbNotes, updatedAt: new Date() }
            : item
        )
      );
      setSelectedCallback((prev) =>
        prev
          ? { ...prev, status: editCbStatus, internalNotes: editCbNotes, updatedAt: new Date() }
          : null
      );
      setSaveNotice('Callback updated.');
    } catch {
      setSaveNotice('Failed to update callback.');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleDeleteCallback = async () => {
    if (!selectedCallback) return;
    setSavingUpdate(true);
    try {
      await deleteCallbackRequestAdmin(selectedCallback.callbackId);
      setCallbacks((prev) => prev.filter((item) => item.callbackId !== selectedCallback.callbackId));
      setSelectedCallback(null);
      setConfirmDeleteCallback(false);
    } catch {
      setSaveNotice('Failed to delete callback.');
    } finally {
      setSavingUpdate(false);
    }
  };

  // Loading Auth Gate
  if (!authReady || checkingAdmin) {
    return (
      <>
        <SeoHead
          title="Administrator Console — Versee Tirtho"
          description="Protected Versee Tirtho support request management console."
        />
        <div className="relative z-10 flex min-h-[70vh] items-center justify-center px-5">
          <div className="flex items-center gap-3 text-sm text-[#A5A5A5]">
            <Loader2 className="w-5 h-5 animate-spin text-[#287BFF]" />
            <span>Verifying administrator session...</span>
          </div>
        </div>
      </>
    );
  }

  // Unauthenticated Login Gate
  if (!user) {
    return (
      <>
        <SeoHead
          title="Admin Sign In — Versee Tirtho"
          description="Secure administrator sign-in for Versee Tirtho."
        />
        <div className="relative z-10 flex min-h-[75vh] items-center justify-center px-5 py-16">
          <div className="vt-slash-header max-w-md w-full rounded-2xl p-8 text-center shadow-[0_0_50px_rgba(20,91,255,0.16)]">
            <div className="relative z-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#287BFF]/40 bg-[#145BFF]/15 text-[#287BFF]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h1 className="mt-5 text-2xl font-extrabold text-white">Administrator Access</h1>
              <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
                This workspace is restricted to authorized Versee Tirtho administrators. Sign in
                with an authorized Google account to manage requests, services, FAQs, and links.
              </p>

              {authError && (
                <p role="alert" className="mt-4 text-xs text-rose-400">
                  {authError}
                </p>
              )}

              <button
                type="button"
                onClick={signInWithGoogle}
                className="vt-btn-glow mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#145BFF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#287BFF] cursor-pointer"
              >
                <span>Sign In With Google</span>
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Authenticated but NOT authorized Admin
  if (!isAdmin) {
    return (
      <>
        <SeoHead
          title="Access Denied — Versee Tirtho Admin"
          description="Restricted administrator portal."
        />
        <div className="relative z-10 flex min-h-[75vh] items-center justify-center px-5 py-16">
          <div className="max-w-md w-full rounded-2xl border border-rose-500/35 bg-[#101014] p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h1 className="mt-5 text-2xl font-extrabold text-white">Access Not Authorized</h1>
            <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">
              Signed in as <span className="text-white font-medium">{user.email}</span>, which does
              not have administrator privileges in Firestore security rules.
            </p>
            <button
              type="button"
              onClick={logout}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-white hover:border-white/40 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Admin Dashboard — Versee Tirtho"
        description="Support request and platform service management dashboard for Versee Tirtho administrators."
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-10 md:px-10">
        {/* Top Admin Header */}
        <div className="vt-slash-header rounded-2xl p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#287BFF] uppercase">
              Protected Operations Console
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">
              Admin Control Center
            </h1>
            <p className="mt-1 text-xs text-[#A5A5A5]">
              Signed in as <span className="text-white">{user.email}</span>
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboardData()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/85 px-4 py-2 text-xs font-semibold text-white hover:border-[#287BFF] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050505]/85 px-4 py-2 text-xs font-semibold text-[#A5A5A5] hover:text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Overview KPI Row */}
        <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="vt-panel rounded-2xl p-5">
            <p className="text-xs font-medium text-[#A5A5A5]">Total Support Requests</p>
            <p className="font-mono-tabular mt-2 text-3xl font-extrabold text-white">
              {stats.total}
            </p>
          </div>
          <div className="vt-panel rounded-2xl p-5">
            <p className="text-xs font-medium text-[#A5A5A5]">New Requests</p>
            <p className="font-mono-tabular mt-2 text-3xl font-extrabold text-[#287BFF]">
              {stats.newCount}
            </p>
          </div>
          <div className="vt-panel rounded-2xl p-5">
            <p className="text-xs font-medium text-[#A5A5A5]">Pending Requests</p>
            <p className="font-mono-tabular mt-2 text-3xl font-extrabold text-amber-300">
              {stats.pendingCount}
            </p>
          </div>
          <div className="vt-panel rounded-2xl p-5">
            <p className="text-xs font-medium text-[#A5A5A5]">Resolved / Closed</p>
            <p className="font-mono-tabular mt-2 text-3xl font-extrabold text-emerald-300">
              {stats.resolvedCount}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#101014] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('support')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'support' ? 'bg-[#145BFF] text-white' : 'text-[#A5A5A5] hover:text-white'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Support Requests ({requests.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('callbacks')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'callbacks'
                  ? 'bg-[#145BFF] text-white'
                  : 'text-[#A5A5A5] hover:text-white'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Callback Requests ({callbacks.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('services')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'services'
                  ? 'bg-[#145BFF] text-white'
                  : 'text-[#A5A5A5] hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Services &amp; Options ({activePlatforms.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#145BFF] text-white'
                  : 'text-[#A5A5A5] hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>FAQs &amp; Contact</span>
            </button>
          </div>
        </div>

        {loadError && (
          <div className="mt-6 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            {loadError}
          </div>
        )}

        {activeTab === 'support' && (
          <>
            {/* Search & Filters */}
            <div className="vt-panel mt-5 grid grid-cols-1 gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative lg:col-span-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A5A5A5]" />
                <input
                  type="search"
                  aria-label="Search requests"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID, name, WhatsApp number, country, or keyword..."
                  className="w-full rounded-xl border border-white/15 bg-[#050505] pl-9 pr-3 py-2 text-xs text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by platform"
                value={platformFilter}
                onChange={(e) => {
                  setPlatformFilter(e.target.value);
                  setCategoryFilter('All');
                }}
                className="rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#287BFF] focus:outline-none"
              >
                <option value="All">All Platforms</option>
                {activePlatforms.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by problem category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-xl border border-white/15 bg-[#050505] px-3 py-2 text-xs text-white focus:border-[#287BFF] focus:outline-none"
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'All' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-1/2 rounded-xl border border-white/15 bg-[#050505] px-2.5 py-2 text-xs text-white focus:border-[#287BFF] focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  {SUPPORT_REQUEST_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  aria-label="Filter by submission date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-1/2 rounded-xl border border-white/15 bg-[#050505] px-2.5 py-2 text-xs text-white focus:border-[#287BFF] focus:outline-none"
                />
              </div>
            </div>

            {/* Requests Table */}
            <div className="vt-panel mt-5 overflow-hidden rounded-2xl">
              {loadingData ? (
                <div className="p-10 text-center text-sm text-[#A5A5A5]">
                  Loading support requests...
                </div>
              ) : filteredRequests.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-base font-semibold text-white">No Support Requests Found</p>
                  <p className="mt-1 text-xs text-[#A5A5A5]">
                    {requests.length === 0
                      ? 'Customer submissions from the Support Request form will appear here.'
                      : 'Try clearing or adjusting your active search and filters.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-white/10 bg-[#050505]/70 text-[#A5A5A5]">
                      <tr>
                        <th className="px-4 py-3.5 font-semibold">Ref ID</th>
                        <th className="px-4 py-3.5 font-semibold">Customer &amp; WhatsApp</th>
                        <th className="px-4 py-3.5 font-semibold">Platform</th>
                        <th className="px-4 py-3.5 font-semibold">Problem Category</th>
                        <th className="px-4 py-3.5 font-semibold">Contact Via</th>
                        <th className="px-4 py-3.5 font-semibold">Submitted</th>
                        <th className="px-4 py-3.5 font-semibold">Status</th>
                        <th className="px-4 py-3.5 font-semibold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {filteredRequests.map((req) => (
                        <tr
                          key={req.requestId}
                          className="hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="px-4 py-3.5 font-mono-tabular font-semibold text-[#287BFF] whitespace-nowrap">
                            {req.requestId}
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="font-semibold text-white">{req.fullName}</p>
                            <p className="text-[11px] text-[#A5A5A5]">
                              {req.contactNumber} · {req.country}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 font-medium text-white whitespace-nowrap">
                            {req.platform}
                          </td>
                          <td className="px-4 py-3.5 text-[#A5A5A5] max-w-[220px] truncate">
                            {req.problemCategory}
                          </td>
                          <td className="px-4 py-3.5 text-[#A5A5A5] whitespace-nowrap">
                            {req.preferredContactMethod}
                          </td>
                          <td className="px-4 py-3.5 font-mono-tabular text-[#A5A5A5] whitespace-nowrap">
                            {req.createdAt.toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <span
                              className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusTone(
                                req.status
                              )}`}
                            >
                              {req.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openRequestDetail(req)}
                              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#287BFF] hover:text-[#287BFF] transition-colors cursor-pointer"
                            >
                              Inspect
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === 'callbacks' && (
          <div className="vt-panel mt-5 overflow-hidden rounded-2xl">
            {callbacks.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-base font-semibold text-white">No Callback Requests Yet</p>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  Requests submitted via the Contact page callback form will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/10 bg-[#050505]/70 text-[#A5A5A5]">
                    <tr>
                      <th className="px-4 py-3.5 font-semibold">Callback ID</th>
                      <th className="px-4 py-3.5 font-semibold">Name</th>
                      <th className="px-4 py-3.5 font-semibold">WhatsApp / Number</th>
                      <th className="px-4 py-3.5 font-semibold">Preferred Time</th>
                      <th className="px-4 py-3.5 font-semibold">Status</th>
                      <th className="px-4 py-3.5 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {callbacks.map((cb) => (
                      <tr key={cb.callbackId} className="hover:bg-white/[0.03]">
                        <td className="px-4 py-3.5 font-mono-tabular font-semibold text-[#287BFF]">
                          {cb.callbackId}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-white">{cb.name}</td>
                        <td className="px-4 py-3.5 font-mono-tabular text-[#A5A5A5]">
                          {cb.contactNumber}
                        </td>
                        <td className="px-4 py-3.5 text-[#A5A5A5]">{cb.preferredTime}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${statusTone(
                              cb.status
                            )}`}
                          >
                            {cb.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => openCallbackDetail(cb)}
                            className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:border-[#287BFF] cursor-pointer"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'services' && (
          <ServicesManagerPanel
            platforms={activePlatforms}
            fromBackend={fromBackend}
            onMutated={handleCatalogMutated}
          />
        )}

        {activeTab === 'settings' && (
          <FaqsAndContactPanel
            faqs={activeFaqs}
            contact={contact}
            onMutated={handleCatalogMutated}
          />
        )}

        {/* Detail Drawer Modal for Support Request */}
        {selectedRequest && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Details for ${selectedRequest.requestId}`}
            className="fixed inset-0 z-50 flex justify-end bg-black/75"
          >
            <div className="h-full w-full max-w-xl overflow-y-auto border-l border-white/15 bg-[#0B0B10] p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#287BFF]">
                    {selectedRequest.requestId}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-white">
                    {selectedRequest.fullName}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#A5A5A5]">
                    {selectedRequest.platform} · {selectedRequest.problemCategory}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRequest(null)}
                  aria-label="Close detail panel"
                  className="rounded-full border border-white/15 p-2 text-[#A5A5A5] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#101014] p-4 sm:grid-cols-2 text-xs">
                  <div>
                    <span className="text-[#A5A5A5]">WhatsApp Number:</span>
                    <div className="mt-0.5 flex items-center gap-2">
                      <p className="font-mono-tabular font-semibold text-white">
                        {selectedRequest.contactNumber}
                      </p>
                      {buildWhatsAppHref(selectedRequest.contactNumber) && (
                        <a
                          href={buildWhatsAppHref(selectedRequest.contactNumber) ?? '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded bg-[#25D366]/15 px-2 py-0.5 text-[11px] font-semibold text-[#25D366] hover:bg-[#25D366]/25"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>Chat</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="text-[#A5A5A5]">Country:</span>
                    <p className="mt-0.5 font-medium text-white">{selectedRequest.country}</p>
                  </div>
                  <div>
                    <span className="text-[#A5A5A5]">Preferred Contact Method:</span>
                    <p className="mt-0.5 font-semibold text-[#287BFF]">
                      {selectedRequest.preferredContactMethod}
                    </p>
                  </div>
                  {selectedRequest.email && (
                    <div>
                      <span className="text-[#A5A5A5]">Legacy Email:</span>
                      <p className="mt-0.5 font-medium text-white">{selectedRequest.email}</p>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]">
                    Problem Description
                  </h3>
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#101014] p-4 text-sm leading-relaxed text-white whitespace-pre-wrap">
                    {selectedRequest.problemDescription}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-status-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]"
                  >
                    Request Status
                  </label>
                  <select
                    id="admin-status-select"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as SupportRequestStatus)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#101014] px-4 py-2.5 text-sm text-white focus:border-[#287BFF] focus:outline-none"
                  >
                    {SUPPORT_REQUEST_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="admin-internal-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]"
                  >
                    Private Internal Notes
                  </label>
                  <textarea
                    id="admin-internal-notes"
                    rows={4}
                    maxLength={4000}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Add private review notes (only visible to administrators)..."
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#101014] px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/60 focus:border-[#287BFF] focus:outline-none"
                  />
                </div>

                {saveNotice && (
                  <p className="flex items-center gap-2 text-xs text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{saveNotice}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  {confirmDeleteRequest ? (
                    <button
                      type="button"
                      disabled={savingUpdate}
                      onClick={() => void handleDeleteRequest()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/60 bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-200 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Confirm Delete</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteRequest(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-rose-400 hover:border-rose-500/50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedRequest(null)}
                      className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      disabled={savingUpdate}
                      onClick={() => void handleSaveRequestUpdate()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#145BFF] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#287BFF] disabled:opacity-60 cursor-pointer"
                    >
                      {savingUpdate ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Detail Drawer Modal for Callback Request */}
        {selectedCallback && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Details for ${selectedCallback.callbackId}`}
            className="fixed inset-0 z-50 flex justify-end bg-black/75"
          >
            <div className="h-full w-full max-w-lg overflow-y-auto border-l border-white/15 bg-[#0B0B10] p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#287BFF]">
                    {selectedCallback.callbackId}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-white">{selectedCallback.name}</h2>
                  <p className="mt-0.5 text-xs text-[#A5A5A5]">
                    Preferred time: {selectedCallback.preferredTime}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCallback(null)}
                  aria-label="Close callback panel"
                  className="rounded-full border border-white/15 p-2 text-[#A5A5A5] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="rounded-xl border border-white/10 bg-[#101014] p-4 text-xs">
                  <span className="text-[#A5A5A5]">WhatsApp / Contact Number:</span>
                  <div className="mt-0.5 flex items-center gap-2">
                    <p className="font-mono-tabular font-semibold text-white">
                      {selectedCallback.contactNumber}
                    </p>
                    {buildWhatsAppHref(selectedCallback.contactNumber) && (
                      <a
                        href={buildWhatsAppHref(selectedCallback.contactNumber) ?? '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-[#25D366]/15 px-2 py-0.5 text-[11px] font-semibold text-[#25D366]"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>Chat</span>
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]">
                    Short Message
                  </h3>
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#101014] p-4 text-sm text-white">
                    {selectedCallback.shortMessage}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cb-status-select"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]"
                  >
                    Callback Status
                  </label>
                  <select
                    id="cb-status-select"
                    value={editCbStatus}
                    onChange={(e) => setEditCbStatus(e.target.value as CallbackRequestStatus)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#101014] px-4 py-2.5 text-sm text-white"
                  >
                    {CALLBACK_REQUEST_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cb-internal-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#A5A5A5]"
                  >
                    Private Internal Notes
                  </label>
                  <textarea
                    id="cb-internal-notes"
                    rows={4}
                    maxLength={2000}
                    value={editCbNotes}
                    onChange={(e) => setEditCbNotes(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#101014] px-4 py-3 text-sm text-white"
                  />
                </div>

                {saveNotice && (
                  <p className="flex items-center gap-2 text-xs text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{saveNotice}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  {confirmDeleteCallback ? (
                    <button
                      type="button"
                      disabled={savingUpdate}
                      onClick={() => void handleDeleteCallback()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/60 bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-200 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Confirm Delete</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteCallback(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-rose-400 hover:border-rose-500/50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedCallback(null)}
                      className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      disabled={savingUpdate}
                      onClick={() => void handleSaveCallbackUpdate()}
                      className="rounded-full bg-[#145BFF] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#287BFF] disabled:opacity-60 cursor-pointer"
                    >
                      {savingUpdate ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
