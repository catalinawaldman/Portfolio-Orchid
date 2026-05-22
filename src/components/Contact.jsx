import { useState } from 'react';

function OrchidSVG() {
  return (
    <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stylized orchid illustration */}
      {[0, 72, 144, 216, 288].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const cx = 80 + Math.cos(rad) * 38;
        const cy = 80 + Math.sin(rad) * 38;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="22"
            ry="36"
            transform={`rotate(${deg + 90} ${cx} ${cy})`}
            fill={i % 2 === 0 ? '#E8A0B4' : '#C4A0D4'}
            opacity="0.7"
          />
        );
      })}
      <circle cx="80" cy="80" r="14" fill="#F5F0F0" opacity="0.9" />
      <circle cx="80" cy="80" r="6" fill="#D4789A" />
    </svg>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" style={{ padding: '8rem 2rem 6rem', textAlign: 'center' }}>
      <div className="reveal" style={{ marginBottom: '2rem' }}>
        <OrchidSVG />
      </div>

      <h2
        className="reveal"
        style={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: 'clamp(2rem,5vw,3.5rem)',
          fontWeight: 300,
          color: 'var(--cream)',
          marginBottom: '0.5rem',
        }}
      >
        Get in Touch
      </h2>
      <p className="reveal" style={{ color: 'var(--rose)', fontSize: '0.85rem', letterSpacing: '0.15em', marginBottom: '3rem' }}>
        LET'S BUILD SOMETHING BEAUTIFUL
      </p>

      {sent ? (
        <div
          className="reveal is-visible"
          style={{
            maxWidth: '480px', margin: '0 auto',
            padding: '2.5rem',
            borderRadius: '16px',
            border: '1px solid rgba(196,160,212,0.3)',
            background: 'rgba(196,160,212,0.05)',
          }}
        >
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.8rem', color: 'var(--orchid)' }}>
            Message sent ✦
          </p>
          <p style={{ color: 'rgba(245,240,240,0.6)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            I'll get back to you soon.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          style={{ maxWidth: '480px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
          {[
            { name: 'name',    label: 'Name',    type: 'text' },
            { name: 'email',   label: 'Email',   type: 'email' },
          ].map(({ name, label, type }) => (
            <div key={name} style={{ textAlign: 'left' }}>
              <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--silver)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                {label}
              </label>
              <input
                className="form-input"
                type={type}
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={`Your ${label.toLowerCase()}`}
                required
              />
            </div>
          ))}

          <div style={{ textAlign: 'left' }}>
            <label style={{ display: 'block', fontSize: '0.7rem', letterSpacing: '0.15em', color: 'var(--silver)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
              Message
            </label>
            <textarea
              className="form-input"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="What's on your mind?"
              required
              style={{ resize: 'none' }}
            />
          </div>

          <button
            type="submit"
            style={{
              alignSelf: 'center',
              padding: '12px 36px',
              borderRadius: '999px',
              border: '1px solid var(--rose)',
              background: 'transparent',
              color: 'var(--cream)',
              fontSize: '0.85rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'background 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'rgba(232,160,180,0.12)';
              e.target.style.boxShadow = '0 0 20px rgba(232,160,180,0.2)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.boxShadow = 'none';
            }}
          >
            Send Message
          </button>
        </form>
      )}

      {/* Footer */}
      <div style={{ marginTop: '6rem', opacity: 0.35, fontSize: '0.75rem', letterSpacing: '0.1em' }}>
        <p>Built with React · Three.js · Tailwind CSS</p>
      </div>
    </section>
  );
}
