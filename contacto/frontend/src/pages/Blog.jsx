import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiEye } from 'react-icons/fi';
import api from '../utils/api.js';
import Navbar from '../components/Navbar.jsx';
import AnimatedLogo from '../components/AnimatedLogo.jsx';

const CATS = ['all', 'tips', 'productivity', 'guides', 'updates', 'news'];

function Blog() {
  const [posts,    setPosts]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/blog', { params: { category, limit: 12 } });
        setPosts(data.blogs);
      } finally { setLoading(false); }
    })();
  }, [category]);

  return (
    <div>
      <Navbar publicMode />

      {/* Hero */}
      <section style={{
        background: `linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)`,
        padding: '80px 24px 60px',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontFamily: 'Fraunces, serif',
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 900, color: 'white',
          marginBottom: '16px', lineHeight: 1.15
        }}>
          The Contacto Blog
        </h1>
        <p style={{ color: 'rgba(255,206,153,0.75)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
          Tips, guides, and ideas for building better relationships through better organization.
        </p>
      </section>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 24px' }}>
        {/* Category filter */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {CATS.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              style={{
                padding: '7px 18px', borderRadius: 'var(--r-full)',
                border: `1.5px solid ${category === cat ? 'var(--orange)' : 'var(--gray-200)'}`,
                background: category === cat ? 'var(--orange)' : 'white',
                color: category === cat ? 'white' : 'var(--gray-500)',
                fontWeight: 600, fontSize: '0.85rem',
                textTransform: 'capitalize', cursor: 'pointer',
                transition: 'var(--tr)'
              }}>
              {cat === 'all' ? 'All Posts' : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {Array(6).fill(null).map((_, i) => <div key={i} className="skeleton" style={{ height: '260px' }} />)}
          </div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <p style={{ color: 'var(--gray-400)' }}>No posts in this category yet.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {posts.map(post => <BlogCard key={post._id} post={post} />)}
          </div>
        )}
      </div>

      <footer style={{
        background: 'var(--navy)', color: 'rgba(255,255,255,0.5)',
        padding: '32px 24px', textAlign: 'center', fontSize: '0.875rem'
      }}>
        <AnimatedLogo size="xs" light />
        <p style={{ marginTop: '12px' }}>© {new Date().getFullYear()} Contacto</p>
      </footer>
    </div>
  );
}

function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
      <article style={{
        background: 'white',
        borderRadius: 'var(--r-xl)',
        overflow: 'hidden',
        border: '1px solid var(--gray-100)',
        boxShadow: 'var(--sh-sm)',
        transition: 'var(--tr)',
        height: '100%',
        display: 'flex', flexDirection: 'column'
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--sh-md)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--sh-sm)'; e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        {/* Color banner */}
        <div style={{
          height: '8px',
          background: post.coverColor || 'var(--orange)'
        }} />

        <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Category */}
          <span style={{
            display: 'inline-block',
            padding: '3px 10px',
            borderRadius: 'var(--r-full)',
            background: (post.coverColor || 'var(--orange)') + '18',
            color: post.coverColor || 'var(--orange)',
            fontSize: '0.72rem', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.06em',
            marginBottom: '14px'
          }}>{post.category}</span>

          <h2 style={{
            fontFamily: 'Fraunces, serif',
            fontSize: '1.15rem', fontWeight: 800,
            lineHeight: 1.3, marginBottom: '10px',
            color: 'var(--navy)', flex: 1
          }}>
            {post.title}
          </h2>

          <p style={{
            color: 'var(--gray-500)', fontSize: '0.875rem',
            lineHeight: 1.65, marginBottom: '18px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {post.excerpt}
          </p>

          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            paddingTop: '14px',
            borderTop: '1px solid var(--gray-100)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--gray-400)', fontSize: '0.8rem' }}>
              <div style={{
                width: '26px', height: '26px', borderRadius: '50%',
                background: 'var(--navy)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.65rem', fontWeight: 800, color: 'var(--peach)'
              }}>{post.author?.initials}</div>
              {post.author?.name}
            </div>
            <div style={{ display: 'flex', gap: '12px', color: 'var(--gray-400)', fontSize: '0.8rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FiClock size={12} /> {post.readTime}m
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <FiEye size={12} /> {post.views}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default Blog;