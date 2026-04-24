import { useState, useRef, useEffect, useCallback } from 'react';
import { FiCamera, FiUser, FiMail, FiFileText, FiSave, FiX, FiZoomIn, FiZoomOut, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { getInitials, getErrorMessage, lightenColor } from '../utils/helpers.js';
import Sidebar from '../components/Sidebar.jsx';

// ── Canvas Crop Modal ─────────────────────────────────────────────
function CropModal({ src, onCrop, onCancel }) {
  const canvasRef  = useRef(null);
  const [scale,    setScale]    = useState(1);
  const [offset,   setOffset]   = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart,setDragStart]= useState({ x: 0, y: 0 });
  const imgRef = useRef(new Image());
  const SIZE   = 300; // canvas & crop circle diameter

  // Load image once
  useEffect(() => {
    const img = imgRef.current;
    img.onload = () => {
      // Fit image to canvas initially
      const fit = Math.max(SIZE / img.width, SIZE / img.height);
      setScale(fit);
      setOffset({ x: 0, y: 0 });
    };
    img.src = src;
  }, [src]);

  // Redraw every time scale/offset changes
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imgRef.current;
    ctx.clearRect(0, 0, SIZE, SIZE);

    // Draw image
    const w = img.width  * scale;
    const h = img.height * scale;
    const x = SIZE / 2 - w / 2 + offset.x;
    const y = SIZE / 2 - h / 2 + offset.y;
    ctx.drawImage(img, x, y, w, h);

    // Dark overlay outside circle
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Circle border
    ctx.save();
    ctx.strokeStyle = '#FA8112';
    ctx.lineWidth   = 3;
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }, [scale, offset]);

  useEffect(() => {
    const img = imgRef.current;
    if (img.complete && img.naturalWidth) draw();
    else img.onload = () => { const fit = Math.max(SIZE / img.width, SIZE / img.height); setScale(fit); setOffset({ x: 0, y: 0 }); };
  }, [draw]);

  // Mouse drag
  function onMouseDown(e) {
    setDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  }
  function onMouseMove(e) {
    if (!dragging) return;
    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  }
  function onMouseUp() { setDragging(false); }

  // Touch drag
  function onTouchStart(e) {
    const t = e.touches[0];
    setDragging(true);
    setDragStart({ x: t.clientX - offset.x, y: t.clientY - offset.y });
  }
  function onTouchMove(e) {
    if (!dragging) return;
    const t = e.touches[0];
    setOffset({ x: t.clientX - dragStart.x, y: t.clientY - dragStart.y });
  }

  function handleZoom(delta) {
    setScale(s => Math.min(4, Math.max(0.3, s + delta)));
  }

  // Export cropped circle as blob
  function handleConfirm() {
    const out = document.createElement('canvas');
    out.width  = SIZE;
    out.height = SIZE;
    const ctx  = out.getContext('2d');

    // Clip to circle
    ctx.beginPath();
    ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
    ctx.clip();

    // Draw image at current position
    const img = imgRef.current;
    const w   = img.width  * scale;
    const h   = img.height * scale;
    const x   = SIZE / 2 - w / 2 + offset.x;
    const y   = SIZE / 2 - h / 2 + offset.y;
    ctx.drawImage(img, x, y, w, h);

    out.toBlob(blob => {
      if (blob) onCrop(blob);
    }, 'image/jpeg', 0.92);
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
      animation: 'fadeIn 0.2s ease'
    }}>
      <div style={{
        background: 'white', borderRadius: 24,
        padding: '28px 28px 24px',
        width: '100%', maxWidth: 380,
        boxShadow: '0 24px 60px rgba(0,0,0,0.3)',
        animation: 'scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: '1.2rem', fontWeight: 800, marginBottom: 2 }}>
              Adjust Photo
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)' }}>
              Drag to reposition · Scroll to zoom
            </p>
          </div>
          <button onClick={onCancel}
            style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'var(--gray-100)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: 'var(--gray-500)', cursor: 'pointer'
            }}>
            <FiX size={16} />
          </button>
        </div>

        {/* Canvas */}
        <div style={{
          borderRadius: '50%',
          overflow: 'hidden',
          width: SIZE, height: SIZE,
          margin: '0 auto 20px',
          cursor: dragging ? 'grabbing' : 'grab',
          boxShadow: '0 4px 24px rgba(250,129,18,0.25)',
          border: '3px solid var(--orange)'
        }}>
          <canvas
            ref={canvasRef}
            width={SIZE} height={SIZE}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onMouseUp}
            style={{ display: 'block' }}
          />
        </div>

        {/* Zoom controls */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '10px 16px',
          background: 'var(--gray-50)',
          borderRadius: 12,
          marginBottom: 20
        }}>
          <button onClick={() => handleZoom(-0.1)}
            style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'white', border: '1.5px solid var(--gray-200)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--gray-600)'
            }}>
            <FiZoomOut size={16} />
          </button>

          <div style={{ flex: 1 }}>
            <input
              type="range" min="20" max="400"
              value={Math.round(scale * 100)}
              onChange={e => setScale(Number(e.target.value) / 100)}
              style={{ width: '100%', accentColor: 'var(--orange)' }}
            />
          </div>

          <button onClick={() => handleZoom(0.1)}
            style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'white', border: '1.5px solid var(--gray-200)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--gray-600)'
            }}>
            <FiZoomIn size={16} />
          </button>

          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-500)', minWidth: 38 }}>
            {Math.round(scale * 100)}%
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onCancel} className="c-btn c-btn-ghost" style={{ flex: 1 }}>
            Cancel
          </button>
          <button onClick={handleConfirm} className="c-btn c-btn-primary" style={{ flex: 1 }}>
            <FiCheck size={15} /> Apply Photo
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Profile Page ──────────────────────────────────────────────────
function Profile() {
  const { user, updateUser } = useAuth();
  const fileRef = useRef();

  const [form,      setForm]      = useState({ name: user?.name || '', bio: user?.bio || '' });
  const [preview,   setPreview]   = useState(user?.avatar || null);
  const [cropSrc,   setCropSrc]   = useState(null);   // raw src for crop modal
  const [croppedBlob, setCroppedBlob] = useState(null);
  const [saving,    setSaving]    = useState(false);
  const [changed,   setChanged]   = useState(false);

  // Sync form when user object loads (e.g. after page refresh)
  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', bio: user.bio || '' });
      setPreview(user.avatar || null);
    }
  }, [user]);

  const initials  = getInitials(user?.name || 'U');
  const avatarBg  = lightenColor('#FA8112', 0.88);

  function setField(k, v) {
    setForm(p => ({ ...p, [k]: v }));
    setChanged(true);
  }

  // File picked → open crop modal
  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) return;
    // Reset input so same file can be re-picked
    e.target.value = '';
    const reader = new FileReader();
    reader.onload = ev => setCropSrc(ev.target.result);
    reader.readAsDataURL(f);
  }

  // Crop confirmed
  function handleCropDone(blob) {
    setCroppedBlob(blob);
    setPreview(URL.createObjectURL(blob));
    setCropSrc(null);
    setChanged(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name.trim()) { toast.error('Name is required.'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name.trim());
      fd.append('bio',  form.bio || '');
      if (croppedBlob) {
        fd.append('avatar', croppedBlob, 'avatar.jpg');
      }
      const { data } = await api.put('/auth/profile', fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      updateUser(data.user);
      // Update preview to the server-returned avatar URL so it persists on reload
      if (data.user.avatar) setPreview(data.user.avatar);
      setCroppedBlob(null);
      setChanged(false);
      toast.success('Profile saved!');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <div style={{ padding: '36px 32px', maxWidth: '640px', margin: '0 auto' }}>

          {/* Page title */}
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 900, marginBottom: '4px' }}>
              My Profile
            </h1>
            <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem' }}>
              Manage your personal information and avatar
            </p>
          </div>

          <form onSubmit={handleSave}>
            {/* ── Avatar card ── */}
            <div style={{
              background: 'white',
              borderRadius: 'var(--r-xl)',
              boxShadow: 'var(--sh-sm)',
              border: '1px solid var(--gray-100)',
              marginBottom: '20px',
              overflow: 'hidden'
            }}>
              {/* Navy banner */}
              <div style={{
                height: '90px',
                background: 'linear-gradient(135deg, var(--navy) 0%, #0a3660 100%)',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute', top: '-30px', right: '-30px',
                  width: '140px', height: '140px', borderRadius: '50%',
                  background: 'rgba(250,129,18,0.1)'
                }} />
              </div>

              <div style={{ padding: '0 32px 32px' }}>
                <div style={{
                  display: 'flex', alignItems: 'flex-end',
                  gap: '20px', marginTop: '-44px', marginBottom: '24px'
                }}>
                  {/* Avatar with camera button */}
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <div style={{
                      width: '88px', height: '88px',
                      borderRadius: '50%',
                      background: avatarBg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.7rem',
                      color: '#FA8112',
                      border: '4px solid white',
                      boxShadow: 'var(--sh-md)',
                      overflow: 'hidden'
                    }}>
                      {preview
                        ? <img
                            src={preview}
                            alt="avatar"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={() => setPreview(null)}
                          />
                        : initials}
                    </div>

                    {/* Camera trigger */}
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      style={{
                        position: 'absolute', bottom: 2, right: 2,
                        width: '30px', height: '30px',
                        borderRadius: '50%',
                        background: 'var(--orange)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: '2.5px solid white',
                        cursor: 'pointer', transition: 'var(--tr)',
                        boxShadow: '0 2px 8px rgba(250,129,18,0.4)'
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--orange-dark)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'var(--orange)'}
                    >
                      <FiCamera size={13} color="white" />
                    </button>
                    <input
                      ref={fileRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFile}
                      style={{ display: 'none' }}
                    />
                  </div>

                  <div>
                    <h2 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.3rem', fontWeight: 800, marginBottom: '3px'
                    }}>
                      {user?.name}
                    </h2>
                    <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>
                      {user?.email}
                    </p>
                  </div>
                </div>

                {/* Hint */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '10px 14px',
                  background: 'var(--orange-light)',
                  borderRadius: 'var(--r-md)',
                  marginBottom: 22,
                  borderLeft: '3px solid var(--orange)'
                }}>
                  <FiCamera size={13} color="var(--orange)" />
                  <p style={{ fontSize: '0.78rem', color: 'var(--brown)' }}>
                    Click the orange camera button to upload and crop your photo.
                    Save the form to apply permanently.
                  </p>
                </div>

                {/* Fields */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <Field label="Display Name" icon={<FiUser size={14} />}>
                    <input
                      className="c-input" style={{ paddingLeft: 40 }}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={e => setField('name', e.target.value)}
                    />
                  </Field>

                  <Field label="Email" icon={<FiMail size={14} />}>
                    <input
                      className="c-input"
                      style={{
                        paddingLeft: 40,
                        background: 'var(--gray-50)',
                        color: 'var(--gray-400)',
                        cursor: 'not-allowed'
                      }}
                      value={user?.email || ''}
                      disabled
                    />
                  </Field>

                  <Field label="Bio" icon={<FiFileText size={14} />}>
                    <textarea
                      className="c-input"
                      style={{ paddingLeft: 40, minHeight: '88px', resize: 'vertical', paddingTop: 12 }}
                      placeholder="Tell people a little about yourself…"
                      value={form.bio}
                      onChange={e => setField('bio', e.target.value)}
                      maxLength={200}
                    />
                    <p style={{
                      fontSize: '0.72rem', color: 'var(--gray-400)',
                      marginTop: '4px', textAlign: 'right'
                    }}>
                      {form.bio.length}/200
                    </p>
                  </Field>
                </div>
              </div>
            </div>

            {/* Save */}
            <button
              type="submit"
              className="c-btn c-btn-primary"
              disabled={saving || !changed}
              style={{
                width: '100%', padding: '14px', fontSize: '1rem',
                opacity: changed ? 1 : 0.55,
                cursor: changed ? 'pointer' : 'not-allowed'
              }}
            >
              {saving
                ? <><span className="spinner" /> Saving…</>
                : <><FiSave size={16} /> Save Profile</>
              }
            </button>

            {/* Account info strip */}
            <div style={{
              marginTop: '14px', padding: '14px 20px',
              background: 'var(--gray-50)',
              borderRadius: 'var(--r-lg)',
              border: '1px solid var(--gray-100)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between'
            }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--gray-400)' }}>
                Member since
              </span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy)' }}>
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })
                  : '—'}
              </span>
            </div>
          </form>
        </div>
      </main>

      {/* Crop modal */}
      {cropSrc && (
        <CropModal
          src={cropSrc}
          onCrop={handleCropDone}
          onCancel={() => setCropSrc(null)}
        />
      )}
    </div>
  );
}

function Field({ label, icon, children }) {
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '0.85rem',
        fontWeight: 600, color: 'var(--gray-600)', marginBottom: '7px'
      }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 14, top: 14,
          color: 'var(--gray-400)', pointerEvents: 'none'
        }}>
          {icon}
        </div>
        {children}
      </div>
    </div>
  );
}

export default Profile;