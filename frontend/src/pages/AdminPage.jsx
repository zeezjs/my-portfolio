import { useEffect, useState } from 'react';
import { BookOpen, FileText, Inbox, Layers, RefreshCw, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdminBuildEditor } from '../components/admin/AdminBuildEditor';
import { AdminGraphicsEditor } from '../components/admin/AdminGraphicsEditor';
import { AdminWritingEditor } from '../components/admin/AdminWritingEditor';
import { AdminDocumentsEditor } from '../components/admin/AdminDocumentsEditor';
import { usePortfolioContext } from '../context/PortfolioContext';

function AdminLogin() {
  const { loginAdmin, authLoading, authError } = usePortfolioContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    await loginAdmin(email, password);
  };

  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <div className="bg-[#262B2F] border hairline-border p-6 sm:p-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#E2A03F]">
          ADMIN ACCESS
        </p>
        <h1 className="font-display font-semibold text-2xl text-[#F7F2E7] mt-1 mb-6">
          Sign in to manage content
        </h1>
        {authError && (
          <p role="alert" className="mb-4 p-3 border border-[#E2A03F] font-mono text-[10px] text-[#E2A03F]">
            {authError}
          </p>
        )}
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2">
              Email
            </span>
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full px-3 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] focus:outline-none focus:border-[#1A9C74]"
            />
          </label>
          <label className="block">
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A8AC] mb-2">
              Password
            </span>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full px-3 py-2.5 bg-[#1C2023] border hairline-border text-[14px] text-[#F7F2E7] focus:outline-none focus:border-[#1A9C74]"
            />
          </label>
          <button
            type="submit"
            disabled={authLoading}
            className="w-full font-mono text-[11px] font-semibold uppercase tracking-[0.08em] py-3 bg-[#E2A03F] text-[#1C2023] hover:bg-[#eab055] disabled:opacity-50"
          >
            {authLoading ? 'Verifying…' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}

function InquiriesInbox() {
  const {
    inquiries,
    inquiriesLoading,
    loadInquiries,
    updateInquiry,
    deleteInquiry,
  } = usePortfolioContext();

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  return (
    <section className="space-y-3">
      {inquiriesLoading && (
        <p className="font-mono text-[10px] uppercase text-[#A3A8AC]" role="status">
          Loading inquiries…
        </p>
      )}
      {!inquiriesLoading && inquiries.length === 0 && (
        <p className="p-5 bg-[#202529] border hairline-border text-[14px] text-[#A3A8AC]">
          No inquiries have been received.
        </p>
      )}
      {inquiries.map((inquiry) => (
        <article key={inquiry.id} className="p-5 bg-[#262B2F] border hairline-border">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h2 className="font-display font-semibold text-lg text-[#F7F2E7]">
                  {inquiry.name}
                </h2>
                <span className="font-mono text-[9px] uppercase px-2 py-1 bg-[#202529] text-[#5CE0B3]">
                  {inquiry.status}
                </span>
                <time className="font-mono text-[10px] text-[#A3A8AC]">
                  {new Date(inquiry.created_at).toLocaleString()}
                </time>
              </div>
              <a href={`mailto:${inquiry.email}`} className="font-mono text-[12px] text-[#1A9C74] hover:text-[#5CE0B3]">
                {inquiry.email}
              </a>
              <p className="mt-4 whitespace-pre-wrap text-[14px] leading-[1.65] text-[#A3A8AC]">
                {inquiry.message}
              </p>
              {Array.isArray(inquiry.focus) && inquiry.focus.length > 0 && (
                <p className="mt-3 font-mono text-[10px] text-[#A3A8AC]">
                  FOCUS: {inquiry.focus.join(' · ')}
                </p>
              )}
              {inquiry.timeline && (
                <p className="mt-1 font-mono text-[10px] text-[#A3A8AC]">TIMELINE: {inquiry.timeline}</p>
              )}
              {inquiry.reference_url && (
                <a href={inquiry.reference_url} target="_blank" rel="noreferrer" className="mt-2 block break-all font-mono text-[10px] text-[#A3A8AC] hover:text-[#F7F2E7]">
                  {inquiry.reference_url}
                </a>
              )}
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              {inquiry.status !== 'read' && (
                <button type="button" onClick={() => updateInquiry(inquiry.id, 'read')} className="font-mono text-[9px] uppercase px-2.5 py-2 border hairline-border text-[#F7F2E7]">
                  Mark read
                </button>
              )}
              {inquiry.status !== 'archived' && (
                <button type="button" onClick={() => updateInquiry(inquiry.id, 'archived')} className="font-mono text-[9px] uppercase px-2.5 py-2 border hairline-border text-[#A3A8AC]">
                  Archive
                </button>
              )}
              <button type="button" onClick={() => deleteInquiry(inquiry.id)} className="font-mono text-[9px] uppercase px-2.5 py-2 border border-[#E2A03F]/60 text-[#E2A03F]">
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function AdminPage() {
  const {
    builds,
    graphics,
    writing,
    documents,
    cmsTab,
    setCmsTab,
    apiError,
    isLoading,
    refreshData,
    adminAuthenticated,
    authLoading,
    authError,
    verifyAdmin,
    logoutAdmin,
  } = usePortfolioContext();

  useEffect(() => {
    verifyAdmin();
  }, [verifyAdmin]);

  if (authLoading && !adminAuthenticated) {
    return (
      <div className="max-w-5xl mx-auto px-5 py-16 font-mono text-[11px] uppercase text-[#A3A8AC]" role="status">
        Verifying admin session…
      </div>
    );
  }

  if (!adminAuthenticated) {
    return (
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        <AdminLogin />
      </div>
    );
  }

  const tabs = [
    { id: 'builds', label: 'BUILDS', count: builds.length, icon: Terminal },
    { id: 'graphics', label: 'GRAPHICS', count: graphics.length, icon: Layers },
    { id: 'writing', label: 'SUBSTACK', count: writing.length, icon: BookOpen },
    { id: 'documents', label: 'DOCUMENTS', count: documents.length, icon: FileText },
    { id: 'inquiries', label: 'INQUIRIES', icon: Inbox },
  ];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b hairline-border">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#E2A03F]">
            SECURE CMS · SUPABASE
          </p>
          <h1 className="font-display font-semibold text-3xl text-[#F7F2E7] mt-1">
            Manage portfolio content
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A8AC] hover:text-[#F7F2E7]">
            ← Portfolio
          </Link>
          <button type="button" onClick={logoutAdmin} className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 border hairline-border text-[#E2A03F]">
            Log out
          </button>
        </div>
      </div>

      {authError && (
        <p role="alert" className="mt-5 p-3 border border-[#E2A03F] font-mono text-[10px] text-[#E2A03F]">
          {authError}
        </p>
      )}
      {apiError && (
        <p role="alert" className="mt-5 p-3 border border-[#E2A03F] font-mono text-[10px] text-[#E2A03F]">
          {apiError}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6">
        <div className="flex flex-wrap border hairline-border">
          {tabs.map(({ id, label, count, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setCmsTab(id)}
              className={`px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] flex items-center justify-center gap-2 ${
                cmsTab === id ? 'bg-[#262B2F] text-[#F7F2E7]' : 'text-[#A3A8AC] hover:text-[#F7F2E7]'
              } ${id !== 'builds' ? 'border-l hairline-border' : ''}`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}{count === undefined ? '' : ` (${count})`}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => refreshData()}
          disabled={isLoading}
          className="font-mono text-[10px] uppercase tracking-[0.08em] px-3 py-2 border hairline-border text-[#A3A8AC] hover:text-[#F7F2E7] disabled:opacity-50 inline-flex items-center gap-2"
        >
          <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh data
        </button>
      </div>

      {cmsTab === 'builds' && <AdminBuildEditor />}
      {cmsTab === 'graphics' && <AdminGraphicsEditor />}
      {cmsTab === 'writing' && <AdminWritingEditor />}
      {cmsTab === 'documents' && <AdminDocumentsEditor />}
      {cmsTab === 'inquiries' && <InquiriesInbox />}
    </div>
  );
}
