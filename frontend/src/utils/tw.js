/**
 * Shared Tailwind CSS utility compositions used across pages and components
 * to keep styling consistent and avoid duplicating long utility strings.
 */
export const TW = {
  container: 'w-full max-w-[1200px] mx-auto px-6',
  innerPage: 'flex-1 bg-white font-lato',

  // Section bands
  bandWhite: 'py-[58px] border-b border-sage-100 bg-white',
  bandPearl: 'py-[58px] border-b border-sage-100 bg-sage-50',
  pageBand: 'bg-white py-12 border-b border-sage-100',

  // Typography & headers
  pill: 'inline-flex items-center gap-[7px] px-3 py-[5px] rounded-none bg-sage-50 border border-sage-300 text-sage-700 text-[11.5px] font-bold tracking-[0.04em] uppercase',
  heading: 'mt-3 mb-2.5 font-lato text-[27px] font-black leading-[1.25] text-slate-900',
  subheading: 'mt-3 mb-2.5 font-lato text-[23px] font-bold leading-[1.3] text-slate-900',
  lead: 'm-0 text-[14.5px] leading-[1.68] text-slate-600',

  sectionHead: 'mb-5',
  bandHeader: 'mb-5',
  bandEyebrow: 'm-0 mb-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-sage-700',
  bandTitle: 'm-0 font-serif text-[24px] font-bold text-ink-900 leading-[1.25]',
  bandSubtitle: 'mt-2 mb-0 text-[15.5px] font-semibold text-slate-700',
  bandCopy: 'mt-2.5 mb-0 text-[14.5px] leading-[1.65] text-slate-600 max-w-[780px]',

  sectionTitle: 'm-0 font-serif text-[24px] font-bold text-ink-900 leading-[1.25]',
  sectionSubtitle: 'mt-2 mb-0 text-[15.5px] font-semibold text-slate-700',
  sectionDesc: 'mt-2.5 mb-0 text-[14.5px] leading-[1.65] text-slate-600 max-w-[780px]',

  // Layout grids
  grid2: 'grid grid-cols-2 gap-5 max-[900px]:grid-cols-1',
  grid3: 'grid grid-cols-3 gap-5 max-[900px]:grid-cols-1',
  grid2Uneven: 'grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-7 items-start max-[900px]:grid-cols-1',
  grid2Profile: 'grid grid-cols-[290px_minmax(0,1fr)] gap-7 items-start max-[900px]:grid-cols-1',
  splitAsymmetric: 'grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] gap-9 items-center max-[900px]:grid-cols-1',
  bento: 'grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-9 items-center max-[900px]:grid-cols-1',
  splitReverse: 'grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] gap-8 items-center max-[900px]:grid-cols-1',
  placeSplitRow: 'grid grid-cols-[minmax(0,1.15fr)_minmax(280px,1fr)] gap-8 items-center max-[900px]:grid-cols-1',

  // Cards
  frameCard: 'bg-white border border-slate-200 rounded-2xl p-3 shadow-[0_12px_30px_rgba(15,23,42,0.06)]',
  infoCard: 'bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-none p-[22px] shadow-[0_8px_24px_rgba(43,56,45,0.05)]',
  borderedCard: 'bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-none p-[22px] shadow-[0_8px_24px_rgba(43,56,45,0.05)]',
  profileCard: 'bg-white border border-sage-300 rounded-none overflow-hidden p-3.5 shadow-[0_8px_24px_rgba(43,56,45,0.05)]',
  cardTitle: 'm-0 text-[16.5px] font-bold text-ink-900 leading-[1.35]',
  cardMeta: 'mt-[5px] mb-0 text-[13px] font-medium text-sage-700',
  cardText: 'mt-2.5 mb-0 first:mt-0 text-[14px] leading-[1.65] text-ink-700',

  // Lists & forms
  bulletList: 'mt-2.5 mb-0 pl-[18px] list-disc flex flex-col gap-2 text-[14px] leading-[1.55] text-slate-700',
  respList: 'list-none m-0 p-0 flex flex-col gap-2.5 [&_li]:flex [&_li]:items-start [&_li]:gap-2.5 [&_li]:text-[14px] [&_li]:leading-[1.55] [&_li]:text-ink-700 [&_svg]:text-sage-700 [&_svg]:mt-[3px] [&_svg]:shrink-0',
  stackForm: 'flex flex-col gap-3.5',
  fieldGroup: '[&_label]:block [&_label]:mb-[5px] [&_label]:text-[12.5px] [&_label]:font-semibold [&_label]:text-slate-800 [&_input]:w-full [&_input]:px-3 [&_input]:py-2.5 [&_input]:border [&_input]:border-sage-300 [&_input]:rounded-none [&_input]:font-inherit [&_input]:text-[13.5px] [&_input]:text-ink-900 [&_input]:bg-sage-50 [&_input:focus]:outline-2 [&_input:focus]:outline-sage-700/25 [&_input:focus]:border-sage-700 [&_input:focus]:bg-white [&_select]:w-full [&_select]:px-3 [&_select]:py-2.5 [&_select]:border [&_select]:border-sage-300 [&_select]:rounded-none [&_select]:font-inherit [&_select]:text-[13.5px] [&_select]:text-ink-900 [&_select]:bg-sage-50 [&_select:focus]:outline-2 [&_select:focus]:outline-sage-700/25 [&_select:focus]:border-sage-700 [&_select:focus]:bg-white [&_textarea]:w-full [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:border [&_textarea]:border-sage-300 [&_textarea]:rounded-none [&_textarea]:font-inherit [&_textarea]:text-[13.5px] [&_textarea]:text-ink-900 [&_textarea]:bg-sage-50 [&_textarea:focus]:outline-2 [&_textarea:focus]:outline-sage-700/25 [&_textarea:focus]:border-sage-700 [&_textarea:focus]:bg-white',
  successBanner: 'p-3.5 px-4 rounded-none border border-green-300 bg-green-50 text-green-900 text-[13.5px] leading-[1.55]',

  // Tables
  tableWrap: 'overflow-x-auto border border-sage-300 rounded-none bg-white',
  dataTable: 'w-full border-collapse text-[13.5px] text-left [&_th]:bg-sage-700 [&_th]:text-white [&_th]:px-4 [&_th]:py-3 [&_th]:font-semibold [&_td]:px-4 [&_td]:py-3 [&_td]:border-t [&_td]:border-sage-100 [&_td]:text-ink-900',

  // Buttons & tabs
  btnPrimary: 'self-start px-5 py-2.5 border-none rounded-none bg-[#d97706] text-white text-[13.5px] font-semibold transition-colors duration-150 hover:bg-[#b45309]',
  actionBtn: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-[#d97706] border border-[#d97706] text-white text-[13px] font-bold self-start transition-colors duration-150 hover:bg-[#b45309] hover:border-[#b45309]',
  actionBtnOutline: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-white border border-[#005a9c] text-[#005a9c] text-[13px] font-bold self-start transition-colors duration-150 hover:bg-sage-100',
  nextBtn: 'inline-flex items-center justify-center gap-2 w-full px-[18px] py-[13px] rounded-none bg-[#d97706] text-white text-[13.5px] font-bold transition-[opacity,transform] duration-150 hover:bg-[#b45309] hover:-translate-y-px',

  pillTabs: 'flex flex-wrap gap-2',
  pillTab: 'px-[15px] py-2 rounded-md border border-sage-300 bg-white text-ink-900 text-[13px] font-semibold transition-all duration-150 hover:border-sage-700 hover:bg-sage-100 hover:text-ink-900',
  pillTabActive: 'px-[15px] py-2 rounded-md border border-sage-700 bg-sage-700 text-white text-[13px] font-semibold transition-all duration-150',

  // Admissions / shared cards
  sectionHeadBlock: 'max-w-[820px] mb-6',
  introCenter: 'max-w-[820px] mx-auto mb-7 text-center',
  summaryCard: 'bg-sage-50 border border-sage-300 rounded-2xl p-[22px] flex flex-col gap-3.5',
  summaryRow: 'flex items-center justify-between pb-2.5 border-b border-sage-100 text-[13.5px] [&_span]:text-sage-700 [&_span]:font-semibold [&_strong]:text-ink-900 [&_strong]:font-bold',
  stepBadge: 'inline-block px-2.5 py-1 rounded-none bg-sage-100 border border-sage-300 text-ink-900 text-[11px] font-extrabold uppercase',
  stepCard: 'h-full bg-white border border-sage-300 border-t-[3px] border-t-sage-700 rounded-none p-[22px] shadow-[0_8px_22px_rgba(43,56,45,0.05)] [&_h3]:m-0 [&_h3]:mb-2 [&_h3]:text-[16.5px] [&_h3]:font-bold [&_h3]:text-ink-900 [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-ink-700',
  actionCard: 'h-full bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-none p-[22px] flex flex-col justify-between gap-3.5 shadow-[0_8px_20px_rgba(43,56,45,0.05)] [&_h3]:m-0 [&_h3]:text-[16.5px] [&_h3]:font-bold [&_h3]:text-ink-900 [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-ink-700',
  nextGrid: 'grid grid-cols-3 gap-5 mt-5 max-[900px]:grid-cols-1',
  twoActionGrid: 'grid grid-cols-2 gap-5 mt-5 max-[900px]:grid-cols-1',
  statPill: 'bg-sage-50 border border-sage-300 rounded-xl p-3 flex flex-col gap-[3px] [&_strong]:font-lato [&_strong]:text-[20px] [&_strong]:text-sage-700 [&_span]:text-[11.5px] [&_span]:font-semibold [&_span]:text-slate-700',

  // Officer / portrait cards & chips
  officerRow: 'grid grid-cols-[minmax(0,1.4fr)_minmax(260px,340px)] gap-8 items-center max-[900px]:grid-cols-1',
  officerRowFlip: 'grid grid-cols-[minmax(260px,340px)_minmax(0,1.4fr)] gap-8 items-center max-[900px]:grid-cols-1',
  officerCard: 'bg-white border border-sage-300 border-l-4 border-l-sage-700 rounded-2xl px-7 py-[26px] shadow-[0_10px_26px_rgba(43,56,45,0.06)]',
  officerName: 'mt-3 mb-1 text-[24px] font-extrabold text-ink-900',
  officerRole: 'm-0 mb-3 text-[14.5px] font-semibold text-sage-700',
  officerSummary: 'm-0 mb-[18px] text-[14px] leading-[1.65] text-ink-700',
  officerMeta: 'flex flex-col gap-3 pt-4 border-t border-sage-100',
  metaItem: 'flex items-start gap-2.5 text-sage-700 [&_svg]:mt-0.5 [&_svg]:shrink-0 [&_strong]:block [&_strong]:text-[11.5px] [&_strong]:uppercase [&_strong]:tracking-[0.06em] [&_strong]:text-sage-700 [&_strong]:mb-[3px] [&_span]:text-[13.5px] [&_span]:leading-[1.5] [&_span]:text-ink-900',
  metaChip: 'inline-flex items-center px-2.5 py-1 rounded-none bg-sage-50 border border-sage-300 text-ink-900 text-[12.5px] font-semibold transition-colors duration-150 hover:bg-sage-100 hover:border-sage-700',
  portraitBox: 'bg-white border border-sage-300 rounded-2xl p-3.5 shadow-[0_10px_26px_rgba(43,56,45,0.06)]',
  portraitCaption: 'pt-3 px-1 pb-0.5 flex flex-col gap-0.5 [&_strong]:text-[15px] [&_strong]:font-bold [&_strong]:text-ink-900 [&_span]:text-[12px] [&_span]:font-semibold [&_span]:text-sage-700',

  // Engagement banner
  engagementBanner: 'bg-gradient-to-br from-[#1b365d] to-[#0f172a] border border-sage-900 rounded-none px-7 py-9 text-center text-white shadow-[0_12px_30px_rgba(15,23,42,0.16)] [&_h3]:m-0 [&_h3]:mb-2 [&_h3]:font-serif [&_h3]:text-[24px] [&_h3]:font-bold [&_h3]:text-white [&_p]:max-w-[740px] [&_p]:mx-auto [&_p]:mb-3.5 [&_p]:text-[14.5px] [&_p]:leading-[1.65] [&_p]:text-slate-100',
  engagementBannerBtn: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-[#d97706] border border-[#d97706] text-white text-[13px] font-bold self-start transition-colors duration-150 hover:bg-[#b45309]',

  // Shared slot helpers
  hiddenFileInput: 'hidden',
  incentiveIcon: 'w-11 h-11 rounded-none bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0',
  examTag: 'inline-block px-2.5 py-1 rounded-none bg-sage-100 border border-sage-300 text-ink-900 text-[11.5px] font-bold',
  philosophyGrid: 'grid grid-cols-4 gap-[18px] max-[900px]:grid-cols-1',
  placeStepCard: 'h-full bg-sage-50 border border-sage-300 border-t-[3px] border-t-sage-700 rounded-none px-[18px] py-[22px] text-center shadow-[0_8px_20px_rgba(43,56,45,0.05)] [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-ink-700',
  placeStepNum: 'inline-flex items-center justify-center w-[34px] h-[34px] rounded-none bg-sage-700 text-white text-[15px] font-extrabold mb-3',
  docCardBtn: 'inline-flex items-center gap-1.5 px-[13px] py-2 rounded-lg border border-sage-300 bg-white text-ink-900 text-[12.5px] font-semibold',
  docCardBtnPrimary: 'inline-flex items-center gap-1.5 px-[13px] py-2 rounded-lg border border-sage-700 bg-sage-700 text-white text-[12.5px] font-semibold hover:bg-sage-800',
  docCardBtnDanger: 'inline-flex items-center gap-1.5 px-[13px] py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 text-[12.5px] font-semibold',
};
