import { useState } from 'react';
import PageHero from '../components/PageHero';
import { submitFormToDb } from '../utils/cmsStore';
import { TW } from '../utils/tw';

export default function ApplyNowPage({ onBackHome }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: 'B.Tech — Computer Science & Engineering',
    quota: 'Convener Quota (AP EAPCET / Counselling Code: ASIP)',
  });

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="ADMISSIONS 2026–27 • COUNSELLING CODE: ASIP"
        title="Apply Now"
        subtitle="Admissions open for 2026–27 Academic Year — B.Tech, M.Tech, MBA, MCA & Diploma"
        heroImage="/images/campus-hero-1.webp"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          <div className={`${TW.borderedCard} max-w-[760px]`}>
            <h2 className={TW.sectionTitle}>Online Admissions Application</h2>
            {submitted ? (
              <div className={`${TW.successBanner} mt-4`}>
                Thank you, <strong>{form.fullName}</strong>! Your application for{' '}
                <strong>{form.program}</strong> ({form.quota}) has been received. Our
                admissions office will contact you at <strong>{form.phone}</strong>.
              </div>
            ) : (
              <form
                className={`${TW.stackForm} mt-4`}
                onSubmit={async (e) => {
                  e.preventDefault();
                  await submitFormToDb('apply-now', form);
                  setSubmitted(true);
                }}
              >
                <div className={TW.fieldGroup}>
                  <label htmlFor="ap-name">Applicant Full Name</label>
                  <input
                    id="ap-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  />
                </div>

                <div className={TW.grid2}>
                  <div className={TW.fieldGroup}>
                    <label htmlFor="ap-email">Email Address</label>
                    <input
                      id="ap-email"
                      type="email"
                      required
                      placeholder="student@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className={TW.fieldGroup}>
                    <label htmlFor="ap-phone">Mobile Number</label>
                    <input
                      id="ap-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className={TW.grid2}>
                  <div className={TW.fieldGroup}>
                    <label htmlFor="ap-prog">Program</label>
                    <select
                      id="ap-prog"
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                    >
                      <option>B.Tech — Computer Science &amp; Engineering</option>
                      <option>B.Tech — CSE (AI &amp; ML)</option>
                      <option>B.Tech — CSE (IoT &amp; Cyber Security with Blockchain)</option>
                      <option>B.Tech — CSE (Big Data Analytics / Data Science)</option>
                      <option>B.Tech — ECE / EEE / Civil / Mechanical</option>
                      <option>M.Tech / MBA / MCA / Polytechnic Diploma</option>
                    </select>
                  </div>
                  <div className={TW.fieldGroup}>
                    <label htmlFor="ap-quota">Admission Category</label>
                    <select
                      id="ap-quota"
                      value={form.quota}
                      onChange={(e) => setForm({ ...form, quota: e.target.value })}
                    >
                      <option>Convener Quota (AP EAPCET / Counselling Code: ASIP)</option>
                      <option>Category-B (Management / NRI Quota)</option>
                      <option>Lateral Entry (AP ECET)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className={TW.btnPrimary}>
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
