import { useState } from 'react';
import PageHero from '../components/PageHero';
import { submitFormToDb } from '../utils/cmsStore';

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
    <div className="inner-page">
      <PageHero
        eyebrow="ADMISSIONS 2026–27 • COUNSELLING CODE: ASIP"
        title="Apply Now"
        subtitle="Admissions open for 2026–27 Academic Year — B.Tech, M.Tech, MBA, MCA & Diploma"
        heroImage="/images/campus-hero-1.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className="page-band">
        <div className="container">
          <div className="bordered-card bordered-card--accent-navy" style={{ maxWidth: '760px' }}>
            <h2 className="section-title">Online Admissions Application</h2>
            {submitted ? (
              <div className="success-banner mt-16">
                Thank you, <strong>{form.fullName}</strong>! Your application for{' '}
                <strong>{form.program}</strong> ({form.quota}) has been received. Our
                admissions office will contact you at <strong>{form.phone}</strong>.
              </div>
            ) : (
              <form
                className="stack-form mt-16"
                onSubmit={async (e) => {
                  e.preventDefault();
                  await submitFormToDb('apply-now', form);
                  setSubmitted(true);
                }}
              >
                <div className="field-group">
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

                <div className="two-col-grid">
                  <div className="field-group">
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
                  <div className="field-group">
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

                <div className="two-col-grid">
                  <div className="field-group">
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
                  <div className="field-group">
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

                <button type="submit" className="btn-primary-navy">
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
