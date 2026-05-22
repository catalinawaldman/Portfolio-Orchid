export default function About() {
  return (
    <section id="about" style={{ padding: '8rem 0', maxWidth: '1100px', margin: '0 auto', padding: '8rem 2rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}
      >
        {/* Left: polka-dot text panel */}
        <div className="reveal">
          <div
            className="polka-bg"
            style={{
              borderRadius: '20px',
              padding: '2.5rem',
            }}
          >
            <h2
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: 'clamp(2rem,4vw,3rem)',
                fontWeight: 300,
                color: 'var(--maroon)',
                marginBottom: '1.2rem',
              }}
            >
              About Me
            </h2>
            <p style={{ color: 'var(--maroon)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '1rem', opacity: 0.85 }}>
              I'm a full-stack developer and creative technologist who loves the intersection of code and art. I build beautiful, performant web experiences — from interactive 3D scenes to scalable APIs.
            </p>
            <p style={{ color: 'var(--maroon)', lineHeight: 1.8, fontSize: '0.95rem', opacity: 0.75 }}>
              When I'm not writing code, I'm sketching botanical illustrations, exploring generative art, or hunting for the perfect café with great light.
            </p>
          </div>
        </div>

        {/* Right: portrait with animated blob mask */}
        <div className="reveal" style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            className="blob-mask"
            style={{
              width: 'clamp(200px, 35vw, 340px)',
              aspectRatio: '1',
              background: 'linear-gradient(135deg, var(--rose-deep), var(--orchid))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '5rem',
            }}
          >
            {/* Replace with an <img src="your-photo.jpg" ... /> */}
            🌸
          </div>
        </div>
      </div>
    </section>
  );
}
