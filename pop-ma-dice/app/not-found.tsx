export default function NotFound() {
  return (
    <html>
      <body>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'linear-gradient(to bottom right, #166534, #15803d)' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'white', marginBottom: '1rem' }}>404</h1>
            <p style={{ fontSize: '1.5rem', color: '#dcfce7', marginBottom: '2rem' }}>Page not found</p>
            <a
              href="/"
              style={{ display: 'inline-block', padding: '0.75rem 1.5rem', background: '#facc15', color: '#166534', fontWeight: 'bold', borderRadius: '0.5rem', textDecoration: 'none' }}
            >
              Back to Home
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}

