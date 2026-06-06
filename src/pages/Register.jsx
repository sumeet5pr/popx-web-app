import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ justifyContent: 'space-between', animation: 'fadeIn 0.5s ease-in' }}>
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '30px', scrollbarWidth: 'none' }}>
        <h2 style={{ letterSpacing: '-0.5px' }}>Create your PopX workspace</h2>
        <p className="subtitle">Set up your free account to get started.</p>
        
        <form id="registerForm" style={{ marginTop: '30px' }} onSubmit={(e) => { e.preventDefault(); navigate('/settings'); }}>
          <div className="input-wrapper"><label>Full Name *</label><input type="text" placeholder="Marry Doe" required /></div>
          <div className="input-wrapper"><label>Phone Number *</label><input type="tel" placeholder="(555) 123-4567" required /></div>
          <div className="input-wrapper"><label>Email Address *</label><input type="email" placeholder="marry.doe@email.com" required /></div>
          <div className="input-wrapper"><label>Password *</label><input type="password" placeholder="Create strong password" required /></div>
          <div className="input-wrapper"><label>Company Name</label><input type="text" placeholder="Optional: Company Inc." /></div>
          
          <div style={{ margin: '24px 0 10px' }}>
            <p style={{ fontSize: '14px', fontWeight: '500', marginBottom: '10px' }}>Are you a plan agency? *</p>
            <div style={{ display: 'flex', gap: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
                <input type="radio" name="agency" value="yes" defaultChecked style={{ accentColor: '#6C25FF', width: '18px', height: '18px' }} /> Yes
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
                <input type="radio" name="agency" value="no" style={{ accentColor: '#6C25FF', width: '18px', height: '18px' }} /> No
              </label>
            </div>
          </div>
        </form>
      </div>

      <div style={{ background: '#FFF', padding: '15px 0 0', borderTop: '1px solid #E2E8F0' }}>
        <button type="submit" form="registerForm" className="btn-block btn-primary">
          Create Account & Accept Terms
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}