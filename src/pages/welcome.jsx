import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <div className="page-container" style={{ justifyContent: 'flex-end', paddingBottom: '50px', animation: 'fadeIn 0.5s ease-in' }}>
      <div style={{ marginBottom: 'auto', marginTop: '60px' }}>
        <h1>Welcome to PopX</h1>
        <p className="subtitle">
          Your streamlined workspace for professional onboarding and unified team management.
        </p>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <button className="btn-block btn-primary" onClick={() => navigate('/register')}>
          Get Started - It's Free
        </button>
        <button className="btn-block btn-secondary" onClick={() => navigate('/login')}>
          Already Have an Account? Login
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