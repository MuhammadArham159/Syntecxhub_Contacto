import { Link } from 'react-router-dom';
import { FiArrowLeft, FiShield, FiLock, FiEye, FiTrash2, FiServer, FiMail } from 'react-icons/fi';
import Navbar from '../components/Navbar.jsx';

const HIGHLIGHTS = [
  { Icon: FiShield, color: '#FA8112', title: 'Your data is yours',   desc: 'We never sell, rent, or share your contact data with third parties, advertisers, or data brokers.' },
  { Icon: FiLock,   color: '#4ECDC4', title: 'Encrypted storage',    desc: 'Passwords are hashed with bcrypt. All data is stored securely and never in plain text.' },
  { Icon: FiEye,    color: '#5F27CD', title: 'No tracking',          desc: 'We do not track your behavior, show ads, or build profiles for marketing purposes.' },
  { Icon: FiTrash2, color: '#FF6B6B', title: 'Delete anytime',       desc: 'You can permanently delete your account and all associated data at any time from Settings.' },
];

const SECTIONS = [
  {
    title: 'Information We Collect',
    body: `When you register, we collect your name, email address, and password (stored as a bcrypt hash — never in plain text). Contact information you add (names, phone numbers, email addresses, addresses, notes) is stored solely for the purpose of providing the Service to you. We do not collect payment information, government IDs, or sensitive personal data.`
  },
  {
    title: 'How We Use Your Information',
    body: `We use your information exclusively to: (1) authenticate your account and keep it secure; (2) display your contacts back to you; (3) enable search and organization features within the Service. We do not use your data for advertising, analytics resale, or any purpose beyond operating Contacto for you.`
  },
  {
    title: 'Data Storage & Security',
    body: `Your data is stored in a MongoDB database. Passwords are hashed using bcrypt with a salt factor of 12. Authentication is managed via JSON Web Tokens (JWT) with a configurable expiry. We implement rate limiting on all API endpoints to prevent unauthorized access attempts. While we take security seriously, no system is 100% secure — please use a strong, unique password.`
  },
  {
    title: 'Contact Data & Third Parties',
    body: `Contact information you store in Contacto is never shared with third parties. We do not sell data. We do not use analytics platforms that harvest user data. If you upload a profile photo, it is stored on our server for the sole purpose of displaying it within the application.`
  },
  {
    title: 'Cookies & Local Storage',
    body: `Contacto uses browser localStorage to store your authentication token (JWT) so you remain logged in between sessions. We do not use tracking cookies, advertising cookies, or third-party cookies of any kind. You can clear this data at any time by logging out or clearing your browser storage.`
  },
  {
    title: 'Data Retention',
    body: `Your data is retained as long as your account exists. When you delete your account (via Settings → Danger Zone), all your contact data and personal information is permanently deleted from our database within 24 hours. We do not retain backups of deleted user data beyond our standard backup window of 7 days.`
  },
  {
    title: 'Your Rights',
    body: `You have the right to: access all data we hold about you (visible in your account); export your contact data; correct inaccurate information; and delete your account and all associated data permanently. To exercise any of these rights, use the in-app tools or contact us directly.`
  },
  {
    title: 'Children\'s Privacy',
    body: `Contacto is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us and we will take steps to delete such information.`
  },
  {
    title: 'Changes to This Policy',
    body: `We may update this Privacy Policy from time to time. We will notify you of significant changes by updating the "Last updated" date at the top of this page. Your continued use of the Service after changes are posted constitutes your acceptance of the updated policy.`
  }
];

function Privacy() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--gray-50)' }}>
      <Navbar publicMode />

      {/* Hero */}
      <div style={{ background: 'var(--navy)', padding: '56px 24px 48px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <Link to="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: 'rgba(255,206,153,0.65)', fontSize: '0.875rem', marginBottom: 20
          }}>
            <FiArrowLeft size={14} /> Back
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 12,
              background: 'rgba(250,129,18,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <FiShield size={22} color="var(--orange)" />
            </div>
            <h1 style={{
              fontFamily: 'Fraunces, serif',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: 900, color: 'white', lineHeight: 1.1, margin: 0
            }}>Privacy Policy</h1>
          </div>
          <p style={{ color: 'rgba(255,206,153,0.65)', fontSize: '0.9rem' }}>
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: '0 auto', padding: '40px 24px 80px' }}>

        {/* Highlights grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 14, marginBottom: 32
        }}>
          {HIGHLIGHTS.map(({ Icon, color, title, desc }) => (
            <div key={title} style={{
              background: 'white', borderRadius: 'var(--r-lg)',
              padding: '18px 20px',
              boxShadow: 'var(--sh-sm)',
              border: '1px solid var(--gray-100)'
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 9,
                background: color + '15',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 12, color
              }}>
                <Icon size={17} />
              </div>
              <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '0.95rem', fontWeight: 800, marginBottom: 6 }}>{title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)', lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* Full content */}
        <div style={{
          background: 'white', borderRadius: 'var(--r-xl)',
          boxShadow: 'var(--sh-sm)', border: '1px solid var(--gray-100)',
          padding: 'clamp(24px, 5vw, 48px)'
        }}>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 36, borderLeft: '3px solid var(--orange)', paddingLeft: 16 }}>
            At Contacto, your privacy is not a feature — it's a foundation. We built this app on the principle that your personal contact network is deeply private and belongs entirely to you.
          </p>

          {SECTIONS.map(({ title, body }) => (
            <div key={title} style={{ marginBottom: 32 }}>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy)', marginBottom: 10 }}>{title}</h2>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.93rem', lineHeight: 1.8 }}>{body}</p>
            </div>
          ))}

          <div style={{
            marginTop: 40, padding: '20px 24px',
            background: 'var(--orange-light)',
            borderRadius: 'var(--r-lg)',
            borderLeft: '3px solid var(--orange)',
            display: 'flex', gap: 14, alignItems: 'flex-start'
          }}>
            <FiMail size={18} color="var(--orange)" style={{ flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: '0.875rem', color: 'var(--brown)', lineHeight: 1.7, margin: 0 }}>
              Privacy questions or data requests? Email us at{' '}
              <strong>privacy@contacto.app</strong>. We respond within 48 hours.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link to="/terms" style={{ color: 'var(--orange)', fontWeight: 600, fontSize: '0.9rem' }}>
            Read our Terms of Service →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Privacy;