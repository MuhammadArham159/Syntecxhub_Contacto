import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiClock, FiEye, FiTag } from 'react-icons/fi';
import api from '../utils/api.js';
import { formatDate } from '../utils/helpers.js';
import Navbar from '../components/Navbar.jsx';

function BlogPost() {
  const { slug }     = useParams();
  const navigate     = useNavigate();
  const [post,    setPost]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/blog/${slug}`);
        setPost(data.blog);
      } catch {
        navigate('/blog');
      } finally { setLoading(false); }
    })();
  }, [slug, navigate]);

  if (loading) return (
    <div><Navbar publicMode />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '80px' }}>
        <div className="spinner spinner-dark" style={{ width: 32, height: 32 }} />
      </div>
    </div>
  );

  if (!post) return null;

  return (
    <div>
      <Navbar publicMode />

      {/* Hero */}
      <div style={{
        background: `linear-gradient(135deg, ${post.coverColor || 'var(--navy)'} 0%, ${post.coverColor || 'var(--navy)'}cc 100%)`,
        padding: '60px 24px 50px'
      }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <Link to="/blog" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem',
            marginBottom: '24px',
            transition: 'var(--tr)'
          }}>
            <FiArrowLeft size={14} /> Back to Blog
          </Link>

          <span style={{
            display: 'inline-block',
            padding: '4px 12px',
            borderRadius: 'var(--r-full)',
            background: 'rgba(255,255,255,0.15)',
            color: 'white', fontSize: '0.75rem',
            fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.06em', marginBottom: '18px'
          }}>{post.category}</span>

          <h1 style={{
            fontFamily: 'Fraunces, serif',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 900, color: 'white',
            lineHeight: 1.2, marginBottom: '20px'
          }}>
            {post.title}
          </h1>

          <div style={{ display: 'flex', gap: '20px', color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', flexWrap: 'wrap' }}>
            <span>{post.author?.name}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FiClock size={13} /> {post.readTime} min read
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FiEye size={13} /> {post.views} views
            </span>
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '56px 24px' }}>
        <p style={{
          fontSize: '1.15rem',
          color: 'var(--gray-600)',
          lineHeight: 1.8,
          marginBottom: '32px',
          fontStyle: 'italic',
          borderLeft: `4px solid ${post.coverColor || 'var(--orange)'}`,
          paddingLeft: '20px'
        }}>
          {post.excerpt}
        </p>

        <div
          style={{
            fontSize: '1rem', lineHeight: 1.85,
            color: 'var(--gray-700)'
          }}
          dangerouslySetInnerHTML={{ __html: post.content
            .replace(/<h2>/g, `<h2 style="font-family:Fraunces,serif;font-size:1.5rem;font-weight:800;margin:36px 0 14px;color:var(--navy)">`)
            .replace(/<p>/g, `<p style="margin-bottom:18px">`)
          }}
        />

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div style={{ marginTop: '40px', paddingTop: '28px', borderTop: '1px solid var(--gray-100)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <FiTag size={14} style={{ color: 'var(--gray-400)' }} />
              {post.tags.map(tag => (
                <span key={tag} style={{
                  padding: '4px 12px',
                  borderRadius: 'var(--r-full)',
                  background: 'var(--gray-100)',
                  color: 'var(--gray-500)',
                  fontSize: '0.8rem', fontWeight: 500
                }}>#{tag}</span>
              ))}
            </div>
          </div>
        )}

        {/* Back link */}
        <div style={{ marginTop: '48px' }}>
          <Link to="/blog" className="c-btn c-btn-ghost" style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
            <FiArrowLeft size={15} /> More Articles
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BlogPost;