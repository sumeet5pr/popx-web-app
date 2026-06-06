import { useNavigate } from 'react-router-dom';

export default function AccountSettings() {
  const navigate = useNavigate();

  return (
    <div className="page-container" style={{ background: '#F9FAFB', justifyContent: 'space-between', animation: 'fadeIn 0.5s ease-in' }}>
      <div>
        {/* Modern Header Navigation */}
        <h2 style={{ fontSize: '18px', paddingBottom: '16px', borderBottom: '1.5px solid #E5E7EB', marginBottom: '24px', letterSpacing: '-0.2px' }}>
          Account Settings
        </h2>
        
        {/* Success Alert Banner */}
        <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1.5px solid #BBF7D0', color: '#22C55E', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: '500', marginBottom: '24px', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <svg style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
          Your account was successfully created!
        </div>

        {/* Dynamic Profile Card Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ 
              width: '72px', 
              height: '72px', 
              borderRadius: '50%', 
              background: '#CBD5E1', 
              backgroundImage: 'url("https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80")', 
              backgroundSize: 'cover',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
            }}></div>
            <div style={{ position: 'absolute', bottom: '0', right: '2px', width: '22px', height: '22px', background: '#6C25FF', borderRadius: '50%', border: '3px solid #F9FAFB', boxShadow: '0 2px 5px rgba(0,0,0,0.15)' }}></div>
          </div>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', letterSpacing: '-0.3px' }}>Marry Doe</h3>
            <p style={{ fontSize: '14px', color: '#7D8592' }}>marry.doe@email.com</p>
          </div>
        </div>

        {/* Structured Info Card */}
        <div style={{ background: '#FFF', padding: '18px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#7D8592', textTransform: 'uppercase', fontWeight: '600' }}>Account Status</span>
            <span style={{ fontSize: '12px', color: '#6C25FF', background: '#F8F7FF', padding: '4px 10px', borderRadius: '20px', fontWeight: '600' }}>Active Premium</span>
          </div>
          <div style={{ height: '1px', background: '#E2E8F0' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#7D8592', textTransform: 'uppercase', fontWeight: '600' }}>Company Workspace</span>
            <span style={{ fontSize: '13px', color: '#1D2226', fontWeight: '500' }}>PopX Media Labs, Inc.</span>
          </div>
        </div>
      </div>

      {/* Logout Action */}
      <div style={{ marginTop: 'auto', paddingTop: '20px' }}>
        <button 
          className="btn-block" 
          style={{ background: '#FEE2E2', color: '#EF4444', fontWeight: '600', border: '1px solid rgba(239, 68, 68, 0.2)' }}
          onClick={() => navigate('/')}
        >
          Logout from App Workspace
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