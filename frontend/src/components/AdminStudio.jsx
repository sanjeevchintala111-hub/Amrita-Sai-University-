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

  if (cmsMode === 'admin-view') {
    return (
      <div className="admin-bar admin-bar--view" role="region" aria-label="Admin Preview Mode">
        <div className="container admin-bar__inner">
          <div className="admin-bar__left">
            <span className="admin-badge admin-badge--view">
              <Eye size={13} />
              <span>VIEW MODE (PREVIEW)</span>
            </span>
            <span className="admin-hint">
              Showing exactly how visitors will see your website. Click <strong>Save</strong> to
              publish to {dbStatus?.connected ? 'NeonDB' : 'browser'} and open the normal URL.
            </span>
          </div>

          <div className="admin-bar__actions">
            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={() => onSwitchMode('admin-edit')}
            >
              <Edit3 size={14} />
              <span>Back to Edit</span>
            </button>
            <button type="button" className="admin-btn admin-btn--save" onClick={onSaveAndExit}>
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
      <div className="admin-bar" role="region" aria-label="Website Admin Editor">
        <div className="container admin-bar__inner">
          <div className="admin-bar__left">
            <span className="admin-badge">
              <Lock size={12} />
              <span>ADMIN PANEL</span>
            </span>

            <span
              className={`admin-db-pill ${
                dbStatus?.connected ? 'admin-db-pill--ok' : 'admin-db-pill--warn'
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

            <div className="admin-page-picker">
              <label htmlFor="admin-page-select" className="sr-only">
                Select Page to Edit
              </label>
              <select
                id="admin-page-select"
                className="admin-select"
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
              className={`admin-btn admin-btn--toggle ${
                editNavLinks ? 'admin-btn--toggle-on' : ''
              }`}
              onClick={onToggleEditNavLinks}
              title="Toggle between using the top navbar to switch pages vs clicking navbar labels to rename them"
            >
              <Sparkles size={13} />
              <span>{editNavLinks ? 'Navbar: Text Edit ON' : 'Navbar: Browse Pages'}</span>
            </button>
          </div>

          <div className="admin-bar__actions">
            <span className="admin-count-pill">
              <CheckCircle2 size={13} />
              <span>
                {changeCount} {changeCount === 1 ? 'edit' : 'edits'}
              </span>
            </span>

            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={handleOpenSubmissions}
              title="View Apply Now & Grievance submissions stored in NeonDB"
            >
              <Inbox size={14} />
              <span>Submissions</span>
            </button>

            <button
              type="button"
              className="admin-btn admin-btn--view"
              onClick={() => onSwitchMode('admin-view')}
            >
              <Eye size={14} />
              <span>View</span>
            </button>

            <button type="button" className="admin-btn admin-btn--save" onClick={onSaveAndExit}>
              <Save size={14} />
              <span>Save</span>
            </button>

            {confirmReset ? (
              <div className="admin-reset-confirm">
                <button
                  type="button"
                  className="admin-btn admin-btn--danger"
                  onClick={() => {
                    setConfirmReset(false);
                    onResetAll();
                  }}
                >
                  <span>Confirm Reset</span>
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  onClick={() => setConfirmReset(false)}
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={() => setConfirmReset(true)}
                title="Reset all text, photo, and PDF overrides back to defaults"
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            )}

            <button
              type="button"
              className="admin-btn admin-btn--ghost"
              onClick={onExitWithoutSave}
              title="Exit Admin mode without publishing staged edits"
            >
              <X size={14} />
              <span>Exit</span>
            </button>
          </div>
        </div>

        <div className="admin-bar__tip-strip">
          <div className="container admin-bar__tip-inner">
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
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Form Submissions"
        >
          <div className="admin-modal">
            <div className="admin-modal__header">
              <h3>
                <Inbox size={16} />
                <span>Database Form Submissions (Apply Now &amp; Grievance Cell)</span>
              </h3>
              <button
                type="button"
                className="admin-modal__close"
                onClick={() => setShowSubmissions(false)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <div className="admin-modal__body">
              {!dbStatus?.connected ? (
                <p className="admin-modal__empty">
                  NeonDB is not connected yet. Paste your Neon connection string into{' '}
                  <code>DATABASE_URL</code> inside <code>backend/.env</code> and restart the backend
                  server.
                </p>
              ) : loadingSubs ? (
                <p className="admin-modal__empty">Loading records from NeonDB...</p>
              ) : submissions.length === 0 ? (
                <p className="admin-modal__empty">No form submissions recorded in NeonDB yet.</p>
              ) : (
                <div className="admin-sub-list">
                  {submissions.map((item) => (
                    <div key={item.id} className="admin-sub-item">
                      <div className="admin-sub-item__top">
                        <span className="adm-step-badge">{item.form_type}</span>
                        <span className="admin-sub-date">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                      </div>
                      <pre className="admin-sub-json">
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
