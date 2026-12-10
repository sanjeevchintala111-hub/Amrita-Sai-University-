import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <div className="site-footer__logo-row">
            <img
              src="/images/amrita-sai-logo.png"
              alt="Amrita Sai crest"
              className="site-footer__logo"
            />
            <div>
              <h3 className="site-footer__name">AMRITA SAI</h3>
              <p className="site-footer__subname">Institute of Science &amp; Technology</p>
            </div>
          </div>
          <p className="site-footer__tagline">
            Leading institution dedicated to excellence in technical education and research,
            shaping tomorrow&rsquo;s innovators and leaders.
          </p>
          <div className="site-footer__policy-links">
            {[
              { label: 'Feedback on Curriculum', target: 'cells' },
              { label: 'Feedback on Teaching & Learning', target: 'cells' },
              { label: 'Maintenance', target: 'facilities' },
              { label: 'Code Of Ethics', target: 'cells' },
              { label: 'Code of Conduct', target: 'cells' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                className="site-footer__policy-btn"
                onClick={() => onNavigate(item.target)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__heading">Quick Links</h4>
          <ul className="site-footer__list">
            {[
              { label: 'About Us', target: 'about' },
              { label: 'Academics', target: 'academics' },
              { label: 'Admissions', target: 'admissions' },
              { label: 'Examinations', target: 'examinations' },
              { label: 'Placements', target: 'placements' },
              { label: 'R&D', target: 'research' },
              { label: 'Facilities', target: 'facilities' },
              { label: 'Accreditation', target: 'accreditation' },
            ].map((link) => (
              <li key={link.target}>
                <button
                  type="button"
                  className="site-footer__link"
                  onClick={() => onNavigate(link.target)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h4 className="site-footer__heading">Contact Us</h4>
          <ul className="site-footer__contact-list">
            <li>
              <MapPin size={15} className="site-footer__icon" />
              <span>Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180.</span>
            </li>
            <li>
              <Mail size={15} className="site-footer__icon" />
              <a href="mailto:info@amritasai.org.in">info@amritasai.org.in</a>
            </li>
            <li>
              <Phone size={15} className="site-footer__icon" />
              <span>+91-9490797539 / +91-8678277777</span>
            </li>
            <li>
              <Phone size={15} className="site-footer__icon" />
              <span>Toll Free: 1800-1212-369</span>
            </li>
          </ul>
          <button
            type="button"
            className="site-footer__cta"
            onClick={() => onNavigate('contact')}
          >
            Contact Us
          </button>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container site-footer__bottom-inner">
          <p>&copy; 2026 Amrita Sai Institute of Science &amp; Technology. All rights reserved.</p>
          <div className="site-footer__bottom-links">
            <button type="button" onClick={() => onNavigate('cells', 'Mandatory Disclosure')}>
              Mandatory Disclosure
            </button>
            <button type="button" onClick={() => onNavigate('location-map')}>
              Campus Map
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
