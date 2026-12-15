import { useState } from 'react';
import PageHero from '../components/PageHero';
import { TW } from '../utils/tw';

export default function ErpPage({ onBackHome }) {
  const [role, setRole] = useState('Student');
  const [notice, setNotice] = useState('');

  return (
    <div className={TW.innerPage}>
      <PageHero
        eyebrow="DIGITAL CAMPUS"
        title="Campus ERP Portal"
        subtitle="Student, Parent & Faculty Academic Management System"
        heroImage="/images/dept/dept-cse.webp"
        heroPosition="center 36%"
        onBackHome={onBackHome}
      />

      <section className={TW.pageBand}>
        <div className={TW.container}>
          <div className={`${TW.borderedCard} max-w-[520px]`}>
            <div className={TW.pillTabs}>
              {['Student', 'Parent', 'Faculty'].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={role === item ? TW.pillTabActive : TW.pillTab}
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
              className={`${TW.stackForm} mt-4`}
              onSubmit={(e) => {
                e.preventDefault();
                setNotice(`Connect your live ${role} ERP endpoint to authenticate credentials.`);
              }}
            >
              <div className={TW.fieldGroup}>
                <label htmlFor="erp-id">{role} ID / Roll Number</label>
                <input id="erp-id" type="text" required placeholder="e.g. 24AS1A0501" />
              </div>
              <div className={TW.fieldGroup}>
                <label htmlFor="erp-pass">Password</label>
                <input id="erp-pass" type="password" required placeholder="Enter password" />
              </div>
              <button type="submit" className={TW.btnPrimary}>
                Sign In to {role} ERP
              </button>
            </form>

            {notice && <div className={`${TW.successBanner} mt-4`}>{notice}</div>}
          </div>
        </div>
      </section>
    </div>
  );
}
