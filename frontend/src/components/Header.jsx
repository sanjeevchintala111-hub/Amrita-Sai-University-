import { ArrowUpRight, Menu, Play, X } from 'lucide-react';
import HeaderGlobe3D from './HeaderGlobe3D';

export default function Header({
  onOpenTour,
  onOpenApply,
  onOpenNaac,
  onResetHome,
  mobileMenuOpen,
  onToggleMobileMenu,
  overlayMode = false,
}) {
  return (
    <header
      className={`masthead py-2.5 relative z-30 ${
        overlayMode ? 'bg-transparent' : 'bg-white py-3.5'
      }`}
    >
      <div className="w-full px-7 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 max-[900px]:flex max-[900px]:justify-between max-[900px]:px-3.5 max-[900px]:gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <div className="max-[560px]:hidden">
            <HeaderGlobe3D onClick={onOpenNaac || onResetHome} />
          </div>
          <button
            type="button"
            className={`hidden max-[900px]:inline-flex rounded-none p-[7px] items-center justify-center border ${
              overlayMode
                ? 'bg-black/65 border-white/40 text-white'
                : 'bg-white border-border-soft text-ink-900'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={onToggleMobileMenu}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <a
          href="#home"
          className="justify-self-center min-w-0 inline-flex items-center justify-center gap-[clamp(14px,1.5vw,22px)] max-[900px]:flex-1 max-[900px]:gap-2.5"
          onClick={(e) => {
            e.preventDefault();
            onResetHome();
          }}
        >
          <img
            src="/images/amrita-sai-logo.webp"
            alt="Amrita Sai Institute of Science and Technology crest"
            width={82}
            height={82}
            className={`w-[clamp(58px,5.5vw,82px)] h-[clamp(58px,5.5vw,82px)] max-[900px]:w-[46px] max-[900px]:h-[46px] max-[560px]:w-9 max-[560px]:h-9 object-contain rounded-full shrink-0 ${
              overlayMode ? 'bg-white/95 p-0.5 shadow-md' : 'mix-blend-multiply'
            }`}
          />
          <div className="flex flex-col items-start leading-[1.08] max-[900px]:min-w-0">
            <h1
              className={`m-0 font-serif text-[clamp(26px,3vw,44px)] max-[900px]:text-[18px] max-[560px]:text-[15px] font-bold tracking-[0.18em] max-[900px]:tracking-[0.06em] uppercase whitespace-nowrap ${
                overlayMode ? 'text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.65)]' : 'text-black'
              }`}
            >
              AMRITA SAI
            </h1>
            <p
              className={`mt-1 mb-0 text-[clamp(10px,0.95vw,14px)] max-[900px]:text-[8.5px] max-[560px]:text-[7.5px] font-semibold tracking-[0.2em] max-[900px]:tracking-[0.06em] uppercase whitespace-nowrap max-[560px]:hidden ${
                overlayMode ? 'text-[#eeeeee] [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]' : 'text-[#cc0000]'
              }`}
            >
              INSTITUTE OF SCIENCE AND TECHNOLOGY
            </p>
            <p
              className={`hidden max-[560px]:block mt-0.5 mb-0 text-[8px] font-semibold tracking-[0.08em] uppercase whitespace-nowrap ${
                overlayMode ? 'text-[#eeeeee]' : 'text-[#cc0000]'
              }`}
            >
              UNIVERSITY &bull; NAAC &amp; NBA
            </p>
          </div>
        </a>

        <div className="flex items-center justify-end shrink-0 gap-3">
          <button
            type="button"
            className={`inline-flex max-[900px]:hidden items-center gap-2.5 rounded-none py-[5px] pr-3.5 pl-1.5 text-[12.5px] font-semibold transition-all duration-150 hover:-translate-y-px border ${
              overlayMode
                ? 'bg-black/55 border-white/40 text-white hover:bg-white hover:text-black'
                : 'bg-[#eeeeee] border-[#cccccc] text-black hover:border-[#cc0000] hover:bg-[#e2e2e2]'
            }`}
            onClick={onOpenTour}
          >
            <span className="relative w-[38px] h-7 rounded-none overflow-hidden shrink-0">
              <img
                src="/images/campus-hero-1.webp"
                alt="Amrita Sai campus preview"
                width={38}
                height={28}
                className="w-full h-full object-cover block"
              />
              <span
                className="absolute inset-0 m-auto w-4 h-4 rounded-full bg-black/75 text-white flex items-center justify-center"
                aria-hidden="true"
              >
                <Play size={8} fill="currentColor" />
              </span>
            </span>
            <span>Campus Tour</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-[7px] bg-[#b84800] border border-[#b84800] rounded-none px-4 py-2.5 max-[560px]:px-2.5 max-[560px]:py-1.5 text-white text-[12.5px] max-[560px]:text-[11px] font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.16)] transition-all duration-150 whitespace-nowrap hover:bg-[#cc0000] hover:border-[#cc0000] hover:-translate-y-px"
            onClick={onOpenApply}
          >
            <span>Apply Now</span>
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </header>
  );
}
