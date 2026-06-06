import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  
  return (
    <div className="page-container" style={{ animation: 'fadeIn 0.5s ease-in' }}>
      <div style={{ background: '#FFF', padding: '10px 0' }}>
        <h2>Signin to manage your space</h2>
        <p className="subtitle">Access your unified command center.</p>
        
        <form style={{ marginTop: '30px' }} onSubmit={(e) => { e.preventDefault(); navigate('/settings'); }}>
          <div className="input-wrapper">
            <label>Business Email</label>
            <input type="email" placeholder="email@company.com" required />
          </div>
          
          <div className="input-wrapper">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          
          <button type="submit" className="btn-block btn-primary" style={{ marginTop: '10px' }}>
            Login to Dashboard
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '30px 0', color: '#7D8592', fontSize: '13px' }}>
          <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }}></div>
          <span style={{ padding: '0 10px' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }}></div>
        </div>

        <p style={{ textAlign: 'center', fontSize: '14px', color: '#7D8592' }}>
          Don't have an account? <span style={{ color: '#6C25FF', cursor: 'pointer', fontWeight: '500' }} onClick={() => navigate('/register')}>Sign up</span>
        </p>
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