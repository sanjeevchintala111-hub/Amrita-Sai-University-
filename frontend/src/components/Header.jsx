import { ArrowUpRight, Menu, Play, X } from 'lucide-react';

export default function Header({
  onOpenTour,
  onOpenApply,
  onResetHome,
  mobileMenuOpen,
  onToggleMobileMenu,
}) {
  return (
    <header className="masthead bg-white py-3.5 relative z-30">
      <div className="w-full px-7 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 max-[900px]:flex max-[900px]:justify-between max-[900px]:px-[18px] max-[900px]:gap-3">
        <div className="flex items-center">
          <button
            type="button"
            className="hidden max-[900px]:inline-flex bg-white border border-border-soft rounded-none p-[7px] text-ink-900 items-center justify-center"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={onToggleMobileMenu}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <a
          href="#home"
          className="justify-self-center min-w-0 inline-flex items-center justify-center gap-[clamp(14px,1.5vw,22px)] max-[900px]:flex-1 max-[900px]:gap-3"
          onClick={(e) => {
            e.preventDefault();
            onResetHome();
          }}
        >
          <img
            src="/images/amrita-sai-logo.png"
            alt="Amrita Sai Institute of Science and Technology crest"
            className="w-[clamp(58px,5.5vw,82px)] h-[clamp(58px,5.5vw,82px)] max-[900px]:w-[52px] max-[900px]:h-[52px] max-[560px]:w-11 max-[560px]:h-11 object-contain rounded-full mix-blend-multiply shrink-0"
          />
          <div className="flex flex-col items-start leading-[1.08] max-[900px]:w-auto">
            <h1 className="m-0 font-serif text-[clamp(26px,3vw,44px)] max-[900px]:text-[22px] max-[560px]:text-[18px] font-bold tracking-[0.18em] max-[900px]:tracking-[0.08em] text-ink-900 uppercase whitespace-nowrap">
              AMRITA SAI
            </h1>
            <p className="mt-1.5 mb-0 text-[clamp(10px,0.95vw,14px)] max-[900px]:text-[9.5px] font-semibold tracking-[0.2em] max-[900px]:tracking-[0.14em] text-ink-500 uppercase whitespace-nowrap max-[900px]:whitespace-normal">
              INSTITUTE OF SCIENCE AND TECHNOLOGY
            </p>
          </div>
        </a>

        <div className="flex items-center justify-end shrink-0 gap-3">
          <button
            type="button"
            className="inline-flex max-[900px]:hidden items-center gap-2.5 bg-sage-50 border border-sage-300 rounded-lg py-[5px] pr-3.5 pl-1.5 text-ink-900 text-[12.5px] font-semibold shadow-[0_1px_3px_rgba(43,56,45,0.06)] transition-all duration-150 hover:border-sage-700 hover:bg-sage-100 hover:shadow-[0_3px_8px_rgba(43,56,45,0.1)] hover:-translate-y-px"
            onClick={onOpenTour}
          >
            <span className="relative w-[38px] h-7 rounded-none overflow-hidden shrink-0">
              <img
                src="/images/campus-hero-1.jpg"
                alt="Amrita Sai campus preview"
                className="w-full h-full object-cover block"
              />
              <span
                className="absolute inset-0 m-auto w-4 h-4 rounded-full bg-[#0c233b]/72 text-white flex items-center justify-center"
                aria-hidden="true"
              >
                <Play size={8} fill="currentColor" />
              </span>
            </span>
            <span>Campus Tour</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-[7px] bg-[#d97706] border border-[#d97706] rounded-none px-4 py-2.5 max-[560px]:px-3 max-[560px]:py-2 text-white text-[12.5px] max-[560px]:text-[12px] font-semibold shadow-[0_1px_3px_rgba(15,23,42,0.12)] transition-all duration-150 whitespace-nowrap hover:bg-[#b45309] hover:border-[#b45309] hover:-translate-y-px"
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
