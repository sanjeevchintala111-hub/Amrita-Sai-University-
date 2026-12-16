import { useMemo, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Database,
  Edit3,
  Eye,
  Inbox,
  Italic,
  Lock,
  Minus,
  Plus,
  RemoveFormatting,
  RotateCcw,
  Save,
  Sparkles,
  Underline,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { CMS_TEXT_PRESETS, fetchSubmissionsFromDb } from '../utils/cmsStore';
import { TW } from '../utils/tw';

const TEXT_COLOR_SWATCHES = [
  { label: 'Default Color', value: '' },
  { label: 'Heading Navy', value: '#1b365d' },
  { label: 'Body Slate', value: '#0f172a' },
  { label: 'Accent Blue', value: '#005a9c' },
  { label: 'CTA Amber', value: '#d97706' },
  { label: 'Crimson', value: '#991b1b' },
  { label: 'White', value: '#ffffff' },
];

const EXTRA_ROUTES = [
  { id: 'apply', label: 'Apply Now (Admissions Form)', subTitle: null },
  { id: 'campus-tour', label: 'Campus Tour Booking', subTitle: null },
  { id: 'location-map', label: 'Live Campus Location Map', subTitle: null },
  { id: 'facilities', label: 'Campus Facilities', subTitle: null },
  { id: 'campus-life', label: 'Campus Life', subTitle: null },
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
  placingTextBox,
  onTogglePlaceTextBox,
  changeCount,
  dbStatus,
  activeFormatState,
  onApplyTextFormat,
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
    'inline-flex items-center justify-center gap-1.5 h-[30px] px-2.5 rounded-none border text-[12px] font-semibold transition-colors duration-150';
  const adminBtnGhost = `${adminBtnBase} border-[#2d4d7a] bg-[#142947] text-white hover:bg-[#1f3d68]`;
  const adminBtnSave = `${adminBtnBase} bg-[#d97706] border-[#d97706] text-white hover:bg-[#b45309]`;

  if (cmsMode === 'admin-view') {
    return (
      <div
        className="admin-bar sticky top-0 z-[1200] bg-[#1b365d] text-white border-b border-[#2d4d7a] shadow-sm"
        role="region"
        aria-label="Admin Preview Mode"
      >
        <div className="w-full max-w-[1360px] mx-auto flex items-center justify-between flex-wrap gap-2.5 px-5 py-2 max-[900px]:px-3.5">
          <div className="flex items-center flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.04em] text-[#e8f1f8] uppercase">
              <Eye size={14} />
              <span>Preview Mode</span>
            </span>
            <span className="h-3.5 w-px bg-[#2d4d7a]" aria-hidden="true" />
            <span className="text-[12.5px] text-slate-200">
              Showing exactly how visitors will see your website. Click <strong>Save</strong> to
              publish to {dbStatus?.connected ? 'Xata' : 'browser'} and open the normal URL.
            </span>
          </div>

          <div className="flex items-center flex-wrap gap-1.5">
            <button
              type="button"
              className={adminBtnGhost}
              onClick={() => onSwitchMode('admin-edit')}
            >
              <Edit3 size={13} />
              <span>Back to Edit</span>
            </button>
            <button type="button" className={adminBtnSave} onClick={onSaveAndExit}>
              <Save size={13} />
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
        className="admin-bar sticky top-0 z-[1200] bg-[#1b365d] text-white border-b border-[#e2e8f0] shadow-sm"
        role="region"
        aria-label="Website Admin Editor"
      >
        <div className="w-full max-w-[1360px] mx-auto flex items-center justify-between flex-wrap gap-2 px-5 py-2 max-[900px]:px-3.5">
          <div className="flex items-center flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[0.04em] text-white uppercase">
              <Lock size={13} className="text-[#fbbf24]" />
              <span>Admin Panel</span>
            </span>

            <span className="h-4 w-px bg-[#2d4d7a]" aria-hidden="true" />

            <span
              className={`inline-flex items-center gap-1.5 text-[12px] font-medium ${
                dbStatus?.connected ? 'text-emerald-300' : 'text-amber-300'
              }`}
              title={
                dbStatus?.connected
                  ? 'Connected to Xata PostgreSQL'
                  : dbStatus?.reason || 'Set XATA_DATABASE_URL in backend/.env to enable Xata'
              }
            >
              <Database size={13} />
              <span>{dbStatus?.connected ? 'Xata Connected' : 'Xata: Set .env'}</span>
            </span>

            <div>
              <label htmlFor="admin-page-select" className="sr-only">
                Select Page to Edit
              </label>
              <select
                id="admin-page-select"
                className="h-[30px] px-2.5 rounded-none border border-slate-300 bg-white text-slate-900 font-inherit text-[12.5px] font-medium max-w-[260px] max-[900px]:max-w-full cursor-pointer"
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
                  ? `${adminBtnBase} bg-white text-slate-900 border-white hover:bg-slate-100`
                  : adminBtnGhost
              }
              onClick={onToggleEditNavLinks}
              title="Toggle between using the top navbar to switch pages vs clicking navbar labels to rename them"
            >
              <Sparkles size={13} />
              <span>{editNavLinks ? 'Navbar: Text Edit ON' : 'Navbar: Browse Pages'}</span>
            </button>
          </div>

          <div className="flex items-center flex-wrap gap-1.5">
            <span className="text-[12px] font-medium text-emerald-200 mr-1.5">
              {changeCount} {changeCount === 1 ? 'edit' : 'edits'}
            </span>

            <button
              type="button"
              className={adminBtnGhost}
              onClick={handleOpenSubmissions}
              title="View Apply Now & Grievance submissions stored in Xata"
            >
              <Inbox size={13} />
              <span>Submissions</span>
            </button>

            <button
              type="button"
              className={`${adminBtnBase} bg-white border-white text-slate-900 hover:bg-slate-100`}
              onClick={() => onSwitchMode('admin-view')}
            >
              <Eye size={13} />
              <span>View</span>
            </button>

            <button type="button" className={adminBtnSave} onClick={onSaveAndExit}>
              <Save size={13} />
              <span>Save</span>
            </button>

            {confirmReset ? (
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  className={`${adminBtnBase} bg-red-700 border-red-700 text-white hover:bg-red-800`}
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
              <X size={13} />
              <span>Exit</span>
            </button>
          </div>
        </div>

        <div className="bg-[#f8fafc] text-[#0f172a] border-t border-[#e2e8f0]">
          <div
            className="w-full max-w-[1360px] mx-auto flex items-center flex-wrap gap-1.5 px-5 py-1.5 max-[900px]:px-3.5"
            role="toolbar"
            aria-label="Text Formatting Tools"
          >
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={onTogglePlaceTextBox}
              title="Click anywhere on the page to place a custom text box"
              className={`inline-flex items-center gap-1 h-[26px] px-2.5 rounded-none border text-[11.5px] font-semibold transition-colors ${
                placingTextBox
                  ? 'bg-[#d97706] border-[#d97706] text-white'
                  : 'bg-white border-[#e2e8f0] text-[#1b365d] hover:bg-slate-100'
              }`}
            >
              <Plus size={13} />
              <span>{placingTextBox ? 'Click Page to Place (Esc)' : 'Add Text Box'}</span>
            </button>

            <span className="h-4 w-px bg-[#e2e8f0] mx-0.5" aria-hidden="true" />

            <span
              className={`text-[12px] mr-1 ${
                activeFormatState?.active
                  ? 'font-semibold text-[#1b365d]'
                  : 'font-normal text-slate-500'
              }`}
            >
              {activeFormatState?.active
                ? `Editing: ${activeFormatState.tagLabel}`
                : 'Click any text to format'}
            </span>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <div className="inline-flex items-center gap-0.5" role="group" aria-label="Text Emphasis">
              {[
                { action: 'bold', label: 'Bold', Icon: Bold, active: activeFormatState?.bold },
                { action: 'italic', label: 'Italic', Icon: Italic, active: activeFormatState?.italic },
                {
                  action: 'underline',
                  label: 'Underline',
                  Icon: Underline,
                  active: activeFormatState?.underline,
                },
              ].map(({ action, label, Icon, active }) => (
                <button
                  key={action}
                  type="button"
                  disabled={!activeFormatState?.active}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onApplyTextFormat?.(action)}
                  title={label}
                  aria-label={label}
                  aria-pressed={Boolean(active)}
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-none transition-colors ${
                    active
                      ? 'bg-[#e8f1f8] text-[#1b365d]'
                      : 'text-slate-700 hover:bg-slate-200/80'
                  } disabled:opacity-35 disabled:cursor-not-allowed`}
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <div
              className="inline-flex items-center border border-slate-300 rounded-none bg-white divide-x divide-slate-300 overflow-hidden"
              role="group"
              aria-label="Text and Heading Presets"
            >
              {Object.entries(CMS_TEXT_PRESETS).map(([presetKey, preset]) => {
                const isActivePreset = activeFormatState?.preset === presetKey;
                return (
                  <button
                    key={presetKey}
                    type="button"
                    disabled={!activeFormatState?.active}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => onApplyTextFormat?.('preset', presetKey)}
                    title={`Apply ${preset.label} style`}
                    className={`h-[26px] px-2.5 text-[11.5px] font-medium whitespace-nowrap transition-colors ${
                      isActivePreset
                        ? 'bg-[#1b365d] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    } disabled:opacity-45 disabled:cursor-not-allowed`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <div
              className="inline-flex items-center border border-slate-300 rounded-none bg-white divide-x divide-slate-300 overflow-hidden"
              role="group"
              aria-label="Font Size"
            >
              <button
                type="button"
                disabled={!activeFormatState?.active}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onApplyTextFormat?.('fontSizeDelta', -2)}
                title="Decrease text size"
                aria-label="Decrease text size"
                className="inline-flex items-center justify-center w-[26px] h-[26px] text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Minus size={12} />
              </button>
              <span className="min-w-[40px] px-1.5 text-center text-[11.5px] font-medium text-slate-700">
                {activeFormatState?.active ? `${activeFormatState.fontSize}px` : 'Size'}
              </span>
              <button
                type="button"
                disabled={!activeFormatState?.active}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onApplyTextFormat?.('fontSizeDelta', 2)}
                title="Increase text size"
                aria-label="Increase text size"
                className="inline-flex items-center justify-center w-[26px] h-[26px] text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Plus size={12} />
              </button>
            </div>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <div className="inline-flex items-center gap-0.5" role="group" aria-label="Alignment">
              {[
                { align: 'left', label: 'Align Left', Icon: AlignLeft },
                { align: 'center', label: 'Align Center', Icon: AlignCenter },
                { align: 'right', label: 'Align Right', Icon: AlignRight },
              ].map(({ align, label, Icon }) => {
                const isAligned = activeFormatState?.textAlign === align;
                return (
                  <button
                    key={align}
                    type="button"
                    disabled={!activeFormatState?.active}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => onApplyTextFormat?.('align', align)}
                    title={label}
                    aria-label={label}
                    aria-pressed={isAligned}
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-none transition-colors ${
                      isAligned
                        ? 'bg-[#e8f1f8] text-[#1b365d]'
                        : 'text-slate-700 hover:bg-slate-200/80'
                    } disabled:opacity-35 disabled:cursor-not-allowed`}
                  >
                    <Icon size={14} />
                  </button>
                );
              })}
            </div>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <div className="inline-flex items-center gap-1" role="group" aria-label="Text Color">
              {TEXT_COLOR_SWATCHES.map((swatch) => {
                const isSelected = (activeFormatState?.color || '') === swatch.value;
                return (
                  <button
                    key={swatch.label}
                    type="button"
                    disabled={!activeFormatState?.active}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => onApplyTextFormat?.('color', swatch.value)}
                    title={swatch.label}
                    aria-label={swatch.label}
                    className={`w-[18px] h-[18px] rounded-none border transition-colors flex items-center justify-center text-[10px] font-bold ${
                      isSelected
                        ? 'ring-2 ring-[#1b365d] border-white'
                        : 'border-slate-400/80 hover:border-slate-700'
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                    style={{
                      backgroundColor: swatch.value || '#ffffff',
                      color: swatch.value ? 'transparent' : '#475569',
                    }}
                  >
                    {!swatch.value ? '↺' : ''}
                  </button>
                );
              })}
            </div>

            <span className="h-4 w-px bg-slate-300 mx-0.5" aria-hidden="true" />

            <button
              type="button"
              disabled={!activeFormatState?.active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onApplyTextFormat?.('clearFormat')}
              title="Clear custom formatting on selected text"
              className="inline-flex items-center gap-1 h-7 px-2 rounded-none text-[12px] font-medium text-slate-700 hover:bg-slate-200/80 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <RemoveFormatting size={13} />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="bg-[#0f172a] border-t border-slate-700">
          <div className="w-full max-w-[1360px] mx-auto px-5 py-1 text-[11.5px] text-slate-300 max-[900px]:px-3.5">
            <span>
              Click any text or photo on any page to edit/format/upload, upload PDFs on any document
              card, then click <strong>View</strong> and <strong>Save</strong> to publish{' '}
              {dbStatus?.connected ? 'to Xata' : ''} and return to the normal website.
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
                  Xata is not connected yet. Paste your Xata PostgreSQL connection string into{' '}
                  <code>XATA_DATABASE_URL</code> inside <code>backend/.env</code> and restart the
                  backend server.
                </p>
              ) : loadingSubs ? (
                <p className="m-0 text-[14px] text-ink-700 leading-[1.6]">
                  Loading records from Xata...
                </p>
              ) : submissions.length === 0 ? (
                <p className="m-0 text-[14px] text-ink-700 leading-[1.6]">
                  No form submissions recorded in Xata yet.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {submissions.map((item) => (
                    <div
                      key={item.id}
                      className="border border-sage-300 border-l-4 border-l-sage-700 rounded-none px-3.5 py-3 bg-sage-50"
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
