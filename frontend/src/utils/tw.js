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
  pill: 'inline-flex items-center gap-[7px] py-1 text-[#cc0000] text-[11.5px] font-bold tracking-[0.08em] uppercase',
  heading: 'mt-3 mb-2.5 font-lato text-[27px] font-black leading-[1.25] text-black',
  subheading: 'mt-3 mb-2.5 font-lato text-[23px] font-bold leading-[1.3] text-black',
  lead: 'm-0 text-[14.5px] leading-[1.68] text-black',

  sectionHead: 'mb-5',
  bandHeader: 'mb-5',
  bandEyebrow: 'm-0 mb-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[#cc0000]',
  bandTitle: 'm-0 font-serif text-[24px] font-bold text-black leading-[1.25]',
  bandSubtitle: 'mt-2 mb-0 text-[15.5px] font-semibold text-black',
  bandCopy: 'mt-2.5 mb-0 text-[14.5px] leading-[1.65] text-black max-w-[780px]',

  sectionTitle: 'm-0 font-serif text-[24px] font-bold text-black leading-[1.25]',
  sectionSubtitle: 'mt-2 mb-0 text-[15.5px] font-semibold text-black',
  sectionDesc: 'mt-2.5 mb-0 text-[14.5px] leading-[1.65] text-black max-w-[780px]',

  // Layout grids
  grid2: 'grid grid-cols-2 gap-5 max-[900px]:grid-cols-1',
  grid3: 'grid grid-cols-3 gap-5 max-[900px]:grid-cols-1',
  grid2Uneven: 'grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-7 items-start max-[900px]:grid-cols-1',
  grid2Profile: 'grid grid-cols-[290px_minmax(0,1fr)] gap-7 items-start max-[900px]:grid-cols-1',
  splitAsymmetric: 'grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] gap-9 items-center max-[900px]:grid-cols-1',
  bento: 'grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-9 items-center max-[900px]:grid-cols-1',
  splitReverse: 'grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] gap-8 items-center max-[900px]:grid-cols-1',
  placeSplitRow: 'grid grid-cols-[minmax(0,1.15fr)_minmax(280px,1fr)] gap-8 items-center max-[900px]:grid-cols-1',

  // Photo frames (only photos keep crisp borders) vs Open editorial text blocks (no floating card borders)
  frameCard: 'photo-frame-3d',
  infoCard: 'py-2 border-l-2 border-l-[#df6500] pl-5',
  borderedCard: 'py-2 border-l-2 border-l-[#df6500] pl-5',
  profileCard: 'photo-frame-3d overflow-hidden',
  cardTitle: 'm-0 text-[16.5px] font-bold text-black leading-[1.35]',
  cardMeta: 'mt-[5px] mb-0 text-[13px] font-medium text-[#cc0000]',
  cardText: 'mt-2.5 mb-0 first:mt-0 text-[14px] leading-[1.65] text-black',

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
  btnPrimary: 'self-start px-5 py-2.5 border-none rounded-none bg-[#df6500] text-white text-[13.5px] font-semibold transition-colors duration-150 hover:bg-[#cc0000]',
  actionBtn: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-[#df6500] border border-[#df6500] text-white text-[13px] font-bold self-start transition-colors duration-150 hover:bg-[#cc0000] hover:border-[#cc0000]',
  actionBtnOutline: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-white border border-black text-black text-[13px] font-bold self-start transition-colors duration-150 hover:bg-[#eeeeee]',
  nextBtn: 'inline-flex items-center justify-center gap-2 w-full px-[18px] py-[13px] rounded-none bg-[#df6500] text-white text-[13.5px] font-bold transition-[opacity,transform] duration-150 hover:bg-[#cc0000] hover:-translate-y-px',

  pillTabs: 'flex flex-wrap gap-2',
  pillTab: 'px-[15px] py-2 rounded-none border border-[#cccccc] bg-white text-black text-[13px] font-semibold transition-all duration-150 hover:border-[#cc0000] hover:bg-[#eeeeee]',
  pillTabActive: 'px-[15px] py-2 rounded-none border border-[#cc0000] bg-[#cc0000] text-white text-[13px] font-semibold transition-all duration-150',

  // Admissions / shared cards
  sectionHeadBlock: 'max-w-[820px] mb-6',
  introCenter: 'max-w-[820px] mx-auto mb-7 text-center',
  summaryCard: 'py-2 flex flex-col gap-3.5',
  summaryRow: 'flex items-center justify-between pb-2.5 border-b border-sage-200 text-[13.5px] [&_span]:text-sage-700 [&_span]:font-semibold [&_strong]:text-ink-900 [&_strong]:font-bold',
  stepBadge: 'inline-block py-0.5 text-[#df6500] text-[11px] font-extrabold uppercase tracking-[0.08em]',
  stepCard: 'h-full border-t-2 border-t-[#cc0000] pt-4 pb-2 [&_h3]:m-0 [&_h3]:mb-2 [&_h3]:text-[16.5px] [&_h3]:font-bold [&_h3]:text-black [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-black',
  actionCard: 'h-full border-t border-t-sage-200 pt-4 pb-2 flex flex-col justify-between gap-3.5 [&_h3]:m-0 [&_h3]:text-[16.5px] [&_h3]:font-bold [&_h3]:text-black [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-black',
  nextGrid: 'grid grid-cols-3 gap-6 mt-5 max-[900px]:grid-cols-1',
  twoActionGrid: 'grid grid-cols-2 gap-6 mt-5 max-[900px]:grid-cols-1',
  statPill: 'border-t-2 border-t-[#cc0000] pt-3 pb-1 flex flex-col gap-[3px] [&_strong]:font-lato [&_strong]:text-[22px] [&_strong]:text-black [&_span]:text-[12px] [&_span]:font-semibold [&_span]:text-black',

  // Officer / portrait blocks & chips
  officerRow: 'grid grid-cols-[minmax(0,1.4fr)_minmax(260px,340px)] gap-8 items-center max-[900px]:grid-cols-1',
  officerRowFlip: 'grid grid-cols-[minmax(260px,340px)_minmax(0,1.4fr)] gap-8 items-center max-[900px]:grid-cols-1',
  officerCard: 'py-2',
  officerName: 'mt-2 mb-1 text-[24px] font-extrabold text-ink-900',
  officerRole: 'm-0 mb-3 text-[14.5px] font-semibold text-sage-700',
  officerSummary: 'm-0 mb-[18px] text-[14px] leading-[1.65] text-ink-700',
  officerMeta: 'flex flex-col gap-3 pt-4 border-t border-sage-200',
  metaItem: 'flex items-start gap-2.5 text-sage-700 [&_svg]:mt-0.5 [&_svg]:shrink-0 [&_strong]:block [&_strong]:text-[11.5px] [&_strong]:uppercase [&_strong]:tracking-[0.06em] [&_strong]:text-sage-700 [&_strong]:mb-[3px] [&_span]:text-[13.5px] [&_span]:leading-[1.5] [&_span]:text-ink-900',
  metaChip: 'inline-flex items-center px-2.5 py-1 bg-sage-50 text-ink-900 text-[12.5px] font-semibold transition-colors duration-150 hover:bg-sage-100',
  portraitBox: 'photo-frame-3d',
  portraitCaption: 'pt-3 px-1 pb-0.5 flex flex-col gap-0.5 [&_strong]:text-[15px] [&_strong]:font-bold [&_strong]:text-ink-900 [&_span]:text-[12px] [&_span]:font-semibold [&_span]:text-sage-700',

  // Engagement banner
  engagementBanner: 'bg-black border border-black rounded-none px-7 py-9 text-center text-white shadow-[0_12px_30px_rgba(0,0,0,0.16)] [&_h3]:m-0 [&_h3]:mb-2 [&_h3]:font-serif [&_h3]:text-[24px] [&_h3]:font-bold [&_h3]:text-white [&_p]:max-w-[740px] [&_p]:mx-auto [&_p]:mb-3.5 [&_p]:text-[14.5px] [&_p]:leading-[1.65] [&_p]:text-[#eeeeee]',
  engagementBannerBtn: 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-none bg-[#df6500] border border-[#df6500] text-white text-[13px] font-bold self-start transition-colors duration-150 hover:bg-[#cc0000]',

  // Shared slot helpers
  hiddenFileInput: 'hidden',
  incentiveIcon: 'w-11 h-11 flex items-center justify-center shrink-0',
  examTag: 'inline-block py-0.5 text-[#cc0000] text-[11.5px] font-bold uppercase tracking-[0.06em]',
  philosophyGrid: 'grid grid-cols-4 gap-6 max-[900px]:grid-cols-1',
  placeStepCard: 'h-full border-t-2 border-t-sage-700 pt-5 pb-2 text-left [&_p]:m-0 [&_p]:text-[13.5px] [&_p]:leading-[1.6] [&_p]:text-ink-700',
  placeStepNum: 'inline-flex items-center justify-center w-[34px] h-[34px] rounded-none bg-sage-700 text-white text-[15px] font-extrabold mb-3',
  docCardBtn: 'inline-flex items-center gap-1.5 px-[13px] py-2 rounded-lg border border-sage-300 bg-white text-ink-900 text-[12.5px] font-semibold',
  docCardBtnPrimary: 'inline-flex items-center gap-1.5 px-[13px] py-2 rounded-lg border border-sage-700 bg-sage-700 text-white text-[12.5px] font-semibold hover:bg-sage-800',
  docCardBtnDanger: 'inline-flex items-center gap-1.5 px-[13px] py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 text-[12.5px] font-semibold',
};
