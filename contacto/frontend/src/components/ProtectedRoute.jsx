import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', background: 'var(--white)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <svg width="52" height="52" viewBox="0 0 100 100" style={{ margin: '0 auto 16px' }}>
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--peach)" strokeWidth="7"
              strokeDasharray="195 45" strokeLinecap="round"
              style={{ transformOrigin: '50% 50%', animation: 'spin 1.2s linear infinite' }} />
            <circle cx="50" cy="12" r="6" fill="var(--orange)">
              <animateTransform attributeName="transform" type="rotate"
                from="0 50 50" to="360 50 50" dur="1.2s" repeatCount="indefinite" />
            </circle>
          </svg>
          <p style={{ color: 'var(--gray-400)', fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}>
            Loading Contacto…
          </p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;