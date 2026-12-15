import { Mail, MapPin, Phone } from 'lucide-react';
import { TW } from '../utils/tw';

export default function Footer({ onNavigate }) {
  const headingClass = 'm-0 text-[13.5px] font-bold uppercase tracking-[0.08em] text-white';
  const headingRuleClass = 'w-14 h-px bg-sage-300/55 mt-2 mb-4';
  const linkBtnClass =
    'bg-transparent border-0 p-0 text-sage-50 text-[13px] text-left hover:text-white hover:underline underline-offset-[3px] transition-colors';

  const socialBtnClass =
    'inline-flex items-center justify-center w-9 h-9 rounded-none bg-sage-900/35 border border-sage-300/45 text-white transition-colors duration-150 hover:bg-white hover:text-sage-900';

  return (
    <footer
      id="sec-footer"
      className="site-footer relative overflow-hidden bg-black bg-cover bg-center text-[#eeeeee] border-t-4 border-[#cc0000]"
      style={{ backgroundImage: "url('/images/footer-campus-bg.webp')" }}
    >
      <div className="relative z-10 bg-gradient-to-b from-black/75 via-black/70 to-black/85 pt-12">
      {/* Top 4-column structured row */}
      <div
        className={`${TW.container} grid grid-cols-[1.45fr_0.9fr_1.05fr_1.15fr] gap-8 pb-10 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1`}
      >
        {/* Column 1: About Institution */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/amrita-sai-logo.webp"
              alt="Amrita Sai crest"
              width={42}
              height={42}
              className="w-[42px] h-[42px] rounded-full bg-white p-0.5 object-contain shrink-0"
            />
            <div>
              <h2 className={headingClass}>AMRITA SAI</h2>
              <p className="mt-0.5 mb-0 text-[10.5px] tracking-[0.08em] uppercase text-sage-100">
                Institute of Science &amp; Technology
              </p>
            </div>
          </div>
          <div className={headingRuleClass} aria-hidden="true" />
          <p className="m-0 text-[13.5px] leading-[1.65] text-sage-100 max-w-[340px]">
            Leading institution dedicated to excellence in technical education and research,
            shaping tomorrow&rsquo;s innovators and leaders.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className={headingClass}>Quick Links</h3>
          <div className={headingRuleClass} aria-hidden="true" />
          <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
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
                  className={linkBtnClass}
                  onClick={() => onNavigate(link.target)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Useful Links */}
        <div>
          <h3 className={headingClass}>Useful Links</h3>
          <div className={headingRuleClass} aria-hidden="true" />
          <ul className="list-none m-0 p-0 flex flex-col gap-2.5">
            {[
              { label: 'Feedback on Curriculum', target: 'cells' },
              { label: 'Feedback on Teaching & Learning', target: 'cells' },
              { label: 'Maintenance', target: 'facilities' },
              { label: 'Code Of Ethics', target: 'cells' },
              { label: 'Code of Conduct', target: 'cells' },
              { label: 'Mandatory Disclosure', target: 'cells', sub: 'Mandatory Disclosure' },
              { label: 'Campus Map', target: 'location-map' },
            ].map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className={linkBtnClass}
                  onClick={() => onNavigate(item.target, item.sub)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h3 className={headingClass}>Contact</h3>
          <div className={headingRuleClass} aria-hidden="true" />
          <ul className="list-none m-0 p-0 flex flex-col gap-3 text-[13px] [&_li]:flex [&_li]:items-start [&_li]:gap-2.5 [&_li]:leading-[1.5]">
            <li>
              <MapPin size={15} className="text-sage-100 shrink-0 mt-0.5" />
              <span>Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180.</span>
            </li>
            <li>
              <Mail size={15} className="text-sage-100 shrink-0 mt-0.5" />
              <a href="mailto:info@amritasai.org.in" className="hover:text-white hover:underline">
                info@amritasai.org.in
              </a>
            </li>
            <li>
              <Phone size={15} className="text-sage-100 shrink-0 mt-0.5" />
              <span>+91-9490797539 / +91-8678277777</span>
            </li>
            <li>
              <Phone size={15} className="text-sage-100 shrink-0 mt-0.5" />
              <span>Toll Free: 1800-1212-369</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Middle Apply Now CTA Row */}
      <div className="border-t border-sage-100/22 py-5">
        <div className={`${TW.container} flex items-center justify-center flex-wrap gap-3.5`}>
          <span className="text-[14.5px] font-semibold text-white">
            Admissions Open — Start Your Application
          </span>
          <button
            type="button"
            className="px-5 py-1.5 rounded-none border border-[#b84800] bg-[#b84800] text-white text-[13px] font-bold tracking-[0.02em] transition-colors duration-150 hover:bg-[#cc0000] hover:border-[#cc0000]"
            onClick={() => onNavigate('apply')}
          >
            Apply Now
          </button>
        </div>
      </div>

      {/* Centered Social Icons Row */}
      <div className="border-t border-sage-100/22 py-5">
        <div className={`${TW.container} flex items-center justify-center gap-2.5`}>
          <a
            href="#facebook"
            className={socialBtnClass}
            aria-label="Facebook"
            onClick={(e) => e.preventDefault()}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
            </svg>
          </a>
          <a
            href="#instagram"
            className={socialBtnClass}
            aria-label="Instagram"
            onClick={(e) => e.preventDefault()}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a
            href="#youtube"
            className={socialBtnClass}
            aria-label="YouTube"
            onClick={(e) => e.preventDefault()}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="#linkedin"
            className={socialBtnClass}
            aria-label="LinkedIn"
            onClick={(e) => e.preventDefault()}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <button
            type="button"
            className={socialBtnClass}
            aria-label="Campus Location Map"
            title="View live campus location map"
            onClick={() => onNavigate('location-map')}
          >
            <MapPin size={15} />
          </button>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#cc0000]/95 border-t border-[#df6500] py-3.5 text-[12px] text-white">
        <div className={`${TW.container} text-center`}>
          <p className="m-0">
            &copy; 2026 Amrita Sai Institute of Science &amp; Technology. All rights reserved.
          </p>
        </div>
      </div>
      </div>
    </footer>
  );
}
