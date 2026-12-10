import { ArrowUpRight, Menu, Play, X } from 'lucide-react';

export default function Header({
  onOpenTour,
  onOpenApply,
  onResetHome,
  mobileMenuOpen,
  onToggleMobileMenu,
}) {
  return (
    <header className="masthead">
      <div className="masthead__inner">
        <div className="masthead__spacer">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={onToggleMobileMenu}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <a
          href="#home"
          className="masthead__brand"
          onClick={(e) => {
            e.preventDefault();
            onResetHome();
          }}
        >
          <img
            src="/images/amrita-sai-logo.png"
            alt="Amrita Sai Institute of Science and Technology crest"
            className="masthead__logo"
          />
          <div className="masthead__titles">
            <h1 className="masthead__name">AMRITA SAI</h1>
            <p className="masthead__subtitle">INSTITUTE OF SCIENCE AND TECHNOLOGY</p>
          </div>
        </a>

        <div className="masthead__actions">
          <button type="button" className="btn-campus-tour" onClick={onOpenTour}>
            <span className="btn-campus-tour__thumb">
              <img src="/images/campus-hero-1.jpg" alt="Amrita Sai campus preview" />
              <span className="btn-campus-tour__play" aria-hidden="true">
                <Play size={8} fill="currentColor" />
              </span>
            </span>
            <span>Campus Tour</span>
          </button>

          <button type="button" className="btn-apply" onClick={onOpenApply}>
            <span>Apply Now</span>
            <ArrowUpRight size={14} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </header>
  );
}
