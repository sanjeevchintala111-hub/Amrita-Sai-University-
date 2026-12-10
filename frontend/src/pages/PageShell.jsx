import { ArrowLeft } from 'lucide-react';

export default function PageShell({ title, subTitle, onBackHome, children }) {
  return (
    <section className="full-page" aria-label={title}>
      <div className="container full-page__inner">
        <div className="full-page__top">
          <button type="button" className="full-page__back" onClick={onBackHome}>
            <ArrowLeft size={15} strokeWidth={2} />
            <span>Back to Home</span>
          </button>
        </div>

        <header className="full-page__header">
          {subTitle && <p className="full-page__kicker">{title}</p>}
          <h2 className="full-page__title">{subTitle || title}</h2>
        </header>

        <div className="full-page__body">{children}</div>
      </div>
    </section>
  );
}
