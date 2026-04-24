import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Navbar from '../components/Navbar.jsx';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using Contacto ("the Service"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service. These terms apply to all visitors, users, and others who access or use the Service.`
  },
  {
    title: '2. Description of Service',
    body: `Contacto is a personal contact management application that allows registered users to store, organize, and manage their contacts. The Service is provided for personal, non-commercial use. You are solely responsible for the accuracy and completeness of the contact information you store.`
  },
  {
    title: '3. User Accounts',
    body: `You must create an account to use Contacto. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account. We reserve the right to terminate accounts that violate these terms.`
  },
  {
    title: '4. Data Ownership',
    body: `All contact data you create and store in Contacto belongs to you. We do not claim ownership over your personal contact lists. You grant us only the limited rights necessary to provide the Service — specifically, to store and display your data back to you on your behalf.`
  },
  {
    title: '5. Acceptable Use',
    body: `You agree not to use Contacto to store illegal content, harass individuals, impersonate others, or engage in any activity that violates applicable laws. You may not attempt to gain unauthorized access to any part of the Service or its infrastructure. Commercial scraping or resale of data is strictly prohibited.`
  },
  {
    title: '6. Data Security',
    body: `We implement industry-standard security measures including password hashing (bcrypt), JWT-based authentication, and rate limiting to protect your account. However, no system is completely secure. You use the Service at your own risk, and we are not liable for any unauthorized access resulting from your failure to protect your credentials.`
  },
  {
    title: '7. Service Availability',
    body: `We strive to maintain high availability of the Service but do not guarantee uninterrupted access. We reserve the right to modify, suspend, or discontinue the Service (or any part of it) at any time with or without notice. We are not liable to you or any third party for any modification, suspension, or discontinuation of the Service.`
  },
  {
    title: '8. Limitation of Liability',
    body: `To the maximum extent permitted by applicable law, Contacto and its operators shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of data, arising from your use of the Service. Our total liability shall not exceed the amount paid by you, if any, for the Service in the past twelve months.`
  },
  {
    title: '9. Changes to Terms',
    body: `We reserve the right to update these Terms of Service at any time. Changes will be effective immediately upon posting to the Service. Your continued use of the Service after any such changes constitutes your acceptance of the updated terms. We encourage you to review these terms periodically.`
  },
  {
    title: '10. Governing Law',
    body: `These Terms are governed by and construed in accordance with applicable laws. Any dispute arising from these terms or your use of the Service shall be resolved through good-faith negotiation. If resolution cannot be achieved, disputes shall be subject to binding arbitration.`
  }
];

function Terms() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--gray-50)' }}>
      <Navbar publicMode />

      {/* Hero */}
      <div style={{
        background: 'var(--navy)',
        padding: '56px 24px 48px'
      }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <Link to="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            color: 'rgba(255,206,153,0.65)', fontSize: '0.875rem', marginBottom: 20
          }}>
            <FiArrowLeft size={14} /> Back
          </Link>
          <h1 style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 900, color: 'white', marginBottom: 12, lineHeight: 1.1
          }}>
            Terms of Service
          </h1>
          <p style={{ color: 'rgba(255,206,153,0.65)', fontSize: '0.9rem' }}>
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{
          background: 'white', borderRadius: 'var(--r-xl)',
          boxShadow: 'var(--sh-sm)', border: '1px solid var(--gray-100)',
          padding: 'clamp(24px, 5vw, 48px)'
        }}>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 36, borderLeft: '3px solid var(--orange)', paddingLeft: 16 }}>
            Please read these Terms of Service carefully before using Contacto. By accessing or using our service, you acknowledge that you have read, understood, and agree to be bound by these terms.
          </p>

          {SECTIONS.map(({ title, body }) => (
            <div key={title} style={{ marginBottom: 32 }}>
              <h2 style={{
                fontFamily: 'Fraunces, serif',
                fontSize: '1.15rem', fontWeight: 800,
                color: 'var(--navy)', marginBottom: 10
              }}>{title}</h2>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.93rem', lineHeight: 1.8 }}>{body}</p>
            </div>
          ))}

          <div style={{
            marginTop: 40, padding: '20px 24px',
            background: 'var(--orange-light)',
            borderRadius: 'var(--r-lg)',
            borderLeft: '3px solid var(--orange)'
          }}>
            <p style={{ fontSize: '0.875rem', color: 'var(--brown)', lineHeight: 1.7 }}>
              Questions about these terms? Contact us at{' '}
              <strong>support@contacto.app</strong>. We're here to help.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <Link to="/privacy" style={{ color: 'var(--orange)', fontWeight: 600, fontSize: '0.9rem' }}>
            Read our Privacy Policy →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Terms;