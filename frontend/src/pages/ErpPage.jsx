import { useState } from 'react';
import PageHero from '../components/PageHero';

export default function ErpPage({ onBackHome }) {
  const [role, setRole] = useState('Student');
  const [notice, setNotice] = useState('');

  return (
    <div className="inner-page">
      <PageHero
        eyebrow="DIGITAL CAMPUS"
        title="Campus ERP Portal"
        subtitle="Student, Parent & Faculty Academic Management System"
        heroImage="/images/dept/dept-cse.jpg"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className="page-band">
        <div className="container">
          <div className="bordered-card bordered-card--accent-navy" style={{ maxWidth: '520px' }}>
            <div className="pill-tabs">
              {['Student', 'Parent', 'Faculty'].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`pill-tab ${role === item ? 'pill-tab--active' : ''}`}
                  onClick={() => {
                    setRole(item);
                    setNotice('');
                  }}
                >
                  {item} Login
                </button>
              ))}
            </div>

            <form
              className="stack-form mt-16"
              onSubmit={(e) => {
                e.preventDefault();
                setNotice(`Connect your live ${role} ERP endpoint to authenticate credentials.`);
              }}
            >
              <div className="field-group">
                <label htmlFor="erp-id">{role} ID / Roll Number</label>
                <input id="erp-id" type="text" required placeholder="e.g. 24AS1A0501" />
              </div>
              <div className="field-group">
                <label htmlFor="erp-pass">Password</label>
                <input id="erp-pass" type="password" required placeholder="Enter password" />
              </div>
              <button type="submit" className="btn-primary-navy">
                Sign In to {role} ERP
              </button>
            </form>

            {notice && <div className="success-banner mt-16">{notice}</div>}
          </div>
        </div>
      </section>
    </div>
  );
}
