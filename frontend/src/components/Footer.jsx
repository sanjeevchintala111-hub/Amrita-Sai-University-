import { Mail, MapPin, Phone } from 'lucide-react';
import { TW } from '../utils/tw';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer bg-gradient-to-b from-sage-700 to-[#445546] text-sage-50 border-t-4 border-sage-300 pt-12">
      <div className={`${TW.container} grid grid-cols-[1.4fr_0.8fr_1fr] gap-9 pb-9 max-[900px]:grid-cols-1`}>
        <div>
          <div className="flex items-center gap-3 mb-3.5">
            <img
              src="/images/amrita-sai-logo.png"
              alt="Amrita Sai crest"
              className="w-[46px] h-[46px] rounded-full bg-white p-0.5 object-contain"
            />
            <div>
              <h3 className="m-0 font-serif text-[18px] text-white">AMRITA SAI</h3>
              <p className="mt-0.5 mb-0 text-[11px] tracking-[0.08em] uppercase text-sage-100">
                Institute of Science &amp; Technology
              </p>
            </div>
          </div>
          <p className="m-0 mb-4 text-[13.5px] leading-[1.6] text-sage-100 max-w-[420px]">
            Leading institution dedicated to excellence in technical education and research,
            shaping tomorrow&rsquo;s innovators and leaders.
          </p>
          <div className="flex flex-wrap gap-y-2 gap-x-3.5">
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
                className="bg-transparent border-0 p-0 text-sage-50 text-[12px] underline underline-offset-[3px] hover:text-white"
                onClick={() => onNavigate(item.target)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="m-0 mb-3.5 text-[14px] font-bold uppercase tracking-[0.08em] text-white">
            Quick Links
          </h4>
          <ul className="list-none m-0 p-0 flex flex-col gap-[9px]">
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
                  className="bg-transparent border-0 p-0 text-sage-50 text-[13px] text-left hover:text-sage-100"
                  onClick={() => onNavigate(link.target)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="m-0 mb-3.5 text-[14px] font-bold uppercase tracking-[0.08em] text-white">
            Contact Us
          </h4>
          <ul className="list-none m-0 mb-4 p-0 flex flex-col gap-2.5 text-[13px] [&_li]:flex [&_li]:items-start [&_li]:gap-[9px] [&_li]:leading-[1.5]">
            <li>
              <MapPin size={15} className="text-sage-100 shrink-0 mt-0.5" />
              <span>Gani Atkuru Rd, Bathinapadu, Andhra Pradesh 521180.</span>
            </li>
            <li>
              <Mail size={15} className="text-sage-100 shrink-0 mt-0.5" />
              <a href="mailto:info@amritasai.org.in">info@amritasai.org.in</a>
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
          <button
            type="button"
            className="px-4 py-[9px] rounded-md border border-sage-300 bg-sage-100 text-ink-900 text-[12.5px] font-bold hover:bg-sage-50"
            onClick={() => onNavigate('contact')}
          >
            Contact Us
          </button>
        </div>
      </div>

      <div className="border-t border-sage-100/28 py-4 text-[12px] text-sage-100">
        <div className={`${TW.container} flex items-center justify-between flex-wrap gap-3`}>
          <p className="m-0">
            &copy; 2026 Amrita Sai Institute of Science &amp; Technology. All rights reserved.
          </p>
          <div className="flex gap-4">
            <button
              type="button"
              className="bg-transparent border-0 p-0 text-sage-50 text-[12px] hover:text-white"
              onClick={() => onNavigate('cells', 'Mandatory Disclosure')}
            >
              Mandatory Disclosure
            </button>
            <button
              type="button"
              className="bg-transparent border-0 p-0 text-sage-50 text-[12px] hover:text-white"
              onClick={() => onNavigate('location-map')}
            >
              Campus Map
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
