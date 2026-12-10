import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Edit3,
  Eye,
  Inbox,
  Lock,
  RotateCcw,
  Save,
  Sparkles,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { fetchSubmissionsFromDb } from '../utils/cmsStore';
import { TW } from '../utils/tw';

const EXTRA_ROUTES = [
  { id: 'apply', label: 'Apply Now (Admissions Form)', subTitle: null },
  { id: 'campus-tour', label: 'Campus Tour Booking', subTitle: null },
  { id: 'location-map', label: 'Live Campus Location Map', subTitle: null },
  { id: 'fee-structure', label: 'Top Bar — Fee Structure', subTitle: null },
  { id: 'erp', label: 'Top Bar — ERP Portal', subTitle: null },
  { id: 'naac', label: 'Top Bar — NAAC Portal', subTitle: null },
  { id: 'nirf', label: 'Top Bar — NIRF Portal', subTitle: null },
];

export default function AdminStudio({
  cmsMode,
  activePage,
  editNavLinks,
  onToggleEditNavLinks,
  changeCount,
  dbStatus,
  onNavigate,
  onSwitchMode,
  onSaveAndExit,
  onExitWithoutSave,
  onResetAll,
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showSubmissions, setShowSubmissions] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [loadingSubs, setLoadingSubs] = useState(false);

  const pageOptions = useMemo(() => {
    const groups = [];
    NAV_ITEMS.forEach((item) => {
      if (item.id === 'home') {
        groups.push({
          group: 'Main Pages',
          options: [{ value: 'home||', label: 'Home Page' }],
        });
        return;
      }

      const opts = [{ value: `${item.id}||`, label: `${item.label} (Landing)` }];
      if (item.subItems) {
        item.subItems.forEach((sub) => {
          opts.push({
            value: `${item.id}||${sub.label}`,
            label: `${item.label} → ${sub.label}`,
          });
          if (sub.children) {
            sub.children.forEach((child) => {
              opts.push({
                value: `${item.id}||${child}`,
                label: `${item.label} → ${sub.label} → ${child}`,
              });
            });
          }
        });
      }
      groups.push({ group: item.label, options: opts });
    });

    groups.push({
      group: 'Utility & Action Pages',
      options: EXTRA_ROUTES.map((r) => ({
        value: `${r.id}||`,
        label: r.label,
      })),
    });

    return groups;
  }, []);

  const currentSelectValue = `${activePage.id}||${activePage.subTitle || ''}`;

  const handleSelectChange = (e) => {
    const [secId, sub] = e.target.value.split('||');
    onNavigate(secId, sub || null);
  };

  const handleOpenSubmissions = async () => {
    setShowSubmissions(true);
    setLoadingSubs(true);
    const data = await fetchSubmissionsFromDb();
    setSubmissions(data?.submissions || []);
    setLoadingSubs(false);
  };

  const adminBtnBase =
    'inline-flex items-center justify-center gap-1.5 h-[33px] px-3 rounded-[7px] border text-[12px] font-bold transition-all duration-150';
  const adminBtnGhost = `${adminBtnBase} border-sage-300/45 bg-white/8 text-white hover:bg-white/18`;
  const adminBtnSave = `${adminBtnBase} bg-[#2f7d4d] border-emerald-200 text-white hover:bg-[#25643d]`;

  if (cmsMode === 'admin-view') {
    return (
      <div
        className="admin-bar sticky top-0 z-[1200] bg-sage-800 text-white border-b-2 border-sage-300 shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
        role="region"
        aria-label="Admin Preview Mode"
      >
        <div
          className={`${TW.container} flex items-center justify-between flex-wrap gap-2.5 px-5 py-2.5 max-[900px]:px-3.5`}
        >
          <div className="flex items-center flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-[5px] rounded-[7px] bg-sage-100 text-ink-900 border border-sage-300 text-[11px] font-extrabold tracking-[0.06em]">
              <Eye size={13} />
              <span>VIEW MODE (PREVIEW)</span>
            </span>
            <span className="text-[12.5px] text-sage-50">
              Showing exactly how visitors will see your website. Click <strong>Save</strong> to
              publish to {dbStatus?.connected ? 'NeonDB' : 'browser'} and open the normal URL.
            </span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              className={adminBtnGhost}
              onClick={() => onSwitchMode('admin-edit')}
            >
              <Edit3 size={14} />
              <span>Back to Edit</span>
            </button>
            <button type="button" className={adminBtnSave} onClick={onSaveAndExit}>
              <Save size={14} />
              <span>Save</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        className="admin-bar sticky top-0 z-[1200] bg-sage-900 text-white border-b-2 border-sage-300 shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
        role="region"
        aria-label="Website Admin Editor"
      >
        <div
          className={`${TW.container} flex items-center justify-between flex-wrap gap-2.5 px-5 py-2.5 max-[900px]:px-3.5`}
        >
          <div className="flex items-center flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-[5px] rounded-[7px] bg-sage-700 border border-sage-300 text-white text-[11px] font-extrabold tracking-[0.06em]">
              <Lock size={12} />
              <span>ADMIN PANEL</span>
            </span>

            <span
              className={`inline-flex items-center gap-[5px] px-2.5 py-[5px] rounded-full text-[11px] font-extrabold border ${
                dbStatus?.connected
                  ? 'bg-green-800 border-green-300 text-emerald-50'
                  : 'bg-amber-900 border-amber-300 text-amber-100'
              }`}
              title={
                dbStatus?.connected
                  ? 'Connected to Neon Postgres'
                  : dbStatus?.reason || 'Set DATABASE_URL in backend/.env to enable NeonDB'
              }
            >
              <Database size={12} />
              <span>{dbStatus?.connected ? 'NeonDB Connected' : 'NeonDB: Set .env'}</span>
            </span>

            <div>
              <label htmlFor="admin-page-select" className="sr-only">
                Select Page to Edit
              </label>
              <select
                id="admin-page-select"
                className="h-[33px] px-2.5 rounded-[7px] border border-sage-300 bg-sage-50 text-ink-900 font-inherit text-[12.5px] font-semibold max-w-[280px] max-[900px]:max-w-full cursor-pointer"
                value={currentSelectValue}
                onChange={handleSelectChange}
              >
                {pageOptions.map((grp) => (
                  <optgroup key={grp.group} label={grp.group}>
                    {grp.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <button
              type="button"
              className={
                editNavLinks
                  ? `${adminBtnBase} bg-sage-100 text-ink-900 border-sage-100 hover:bg-white`
                  : adminBtnGhost
              }
              onClick={onToggleEditNavLinks}
              title="Toggle between using the top navbar to switch pages vs clicking navbar labels to rename them"
            >
              <Sparkles size={13} />
              <span>{editNavLinks ? 'Navbar: Text Edit ON' : 'Navbar: Browse Pages'}</span>
            </button>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <span className="inline-flex items-center gap-[5px] px-2.5 py-[5px] rounded-full bg-sage-50/12 border border-sage-300/40 text-[11.5px] font-bold text-sage-100">
              <CheckCircle2 size={13} />
              <span>
                {changeCount} {changeCount === 1 ? 'edit' : 'edits'}
              </span>
            </span>

            <button
              type="button"
              className={adminBtnGhost}
              onClick={handleOpenSubmissions}
              title="View Apply Now & Grievance submissions stored in NeonDB"
            >
              <Inbox size={14} />
              <span>Submissions</span>
            </button>

            <button
              type="button"
              className={`${adminBtnBase} bg-sage-100 border-sage-300 text-ink-900 hover:bg-white`}
              onClick={() => onSwitchMode('admin-view')}
            >
              <Eye size={14} />
              <span>View</span>
            </button>

            <button type="button" className={adminBtnSave} onClick={onSaveAndExit}>
              <Save size={14} />
              <span>Save</span>
            </button>

            {confirmReset ? (
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  className={`${adminBtnBase} bg-red-700 border-red-200 text-white`}
                  onClick={() => {
                    setConfirmReset(false);
                    onResetAll();
                  }}
                >
                  <span>Confirm Reset</span>
                </button>
                <button
                  type="button"
                  className={adminBtnGhost}
                  onClick={() => setConfirmReset(false)}
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={adminBtnGhost}
                onClick={() => setConfirmReset(true)}
                title="Reset all text, photo, and PDF overrides back to defaults"
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              className={adminBtnGhost}
              onClick={onExitWithoutSave}
              title="Exit Admin mode without publishing staged edits"
            >
              <X size={14} />
              <span>Exit</span>
            </button>
          </div>
        </div>

        <div className="bg-black/22 border-t border-sage-300/20">
          <div className={`${TW.container} px-5 py-[5px] text-[11.5px] text-sage-100`}>
            <span>
              Click any text or photo on any page to edit/upload, upload PDFs on any document card,
              then click <strong>View</strong> and <strong>Save</strong> to publish{' '}
              {dbStatus?.connected ? 'to NeonDB' : ''} and return to the normal website.
            </span>
          </div>
        </div>
      </div>

      {showSubmissions && (
        <div
          className="admin-modal-backdrop fixed inset-0 z-[1400] bg-slate-900/65 backdrop-blur-[3px] flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Form Submissions"
        >
          <div className="w-full max-w-[720px] max-h-[82vh] bg-white border border-sage-300 rounded-2xl overflow-hidden flex flex-col shadow-[0_24px_48px_rgba(0,0,0,0.28)]">
            <div className="flex items-center justify-between px-5 py-4 bg-sage-700 text-white">
              <h3 className="m-0 flex items-center gap-2 text-[15px] font-bold">
                <Inbox size={16} />
                <span>Database Form Submissions (Apply Now &amp; Grievance Cell)</span>
              </h3>
              <button
                type="button"
                className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-md bg-white/14 text-white"
                onClick={() => setShowSubmissions(false)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5 overflow-y-auto">
              {!dbStatus?.connected ? (
                <p className="m-0 text-[14px] text-ink-700 leading-[1.6]">
                  NeonDB is not connected yet. Paste your Neon connection string into{' '}
                  <code>DATABASE_URL</code> inside <code>backend/.env</code> and restart the backend
                  server.
                </p>
              ) : loadingSubs ? (
                <p className="m-0 text-[14px] text-ink-700 leading-[1.6]">
                  Loading records from NeonDB...
                </p>
              ) : submissions.length === 0 ? (
                <p className="m-0 text-[14px] text-ink-700 leading-[1.6]">
                  No form submissions recorded in NeonDB yet.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {submissions.map((item) => (
                    <div
                      key={item.id}
                      className="border border-sage-300 border-l-4 border-l-sage-700 rounded-[10px] px-3.5 py-3 bg-sage-50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={TW.stepBadge}>{item.form_type}</span>
                        <span className="text-[11.5px] text-sage-700 font-semibold">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                      </div>
                      <pre className="m-0 text-[12px] leading-[1.5] text-ink-900 whitespace-pre-wrap break-words">
                        {JSON.stringify(item.payload, null, 2)}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
