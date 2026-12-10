import { ArrowLeft } from 'lucide-react';
import { TW } from '../utils/tw';

export default function PageShell({ title, subTitle, onBackHome, children }) {
  return (
    <section className="flex-1 bg-white pt-10 pb-20" aria-label={title}>
      <div className={`${TW.container} flex flex-col`}>
        <div className="mb-6">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-[7px] bg-cream-100 border border-border-soft rounded-[7px] text-ink-900 text-[13px] font-semibold transition-colors duration-150 hover:bg-cream-200 hover:border-[#d6c5a3]"
            onClick={onBackHome}
          >
            <ArrowLeft size={15} strokeWidth={2} />
            <span>Back to Home</span>
          </button>
        </div>

        <header className="pb-5 border-b border-border-soft">
          {subTitle && (
            <p className="m-0 mb-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-bronze-600">
              {title}
            </p>
          )}
          <h2 className="m-0 font-serif text-[32px] font-bold text-ink-900 leading-[1.2]">
            {subTitle || title}
          </h2>
        </header>

        <div className="min-h-[420px] pt-8">{children}</div>
      </div>
    </section>
  );
}
