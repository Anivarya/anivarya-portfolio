import { T } from '../data/theme';

export default function Footer() {
  return (
    <footer style={{
      textAlign: 'center', padding: '2rem',
      borderTop: `1px solid ${T.border}`,
      color: T.textSec, fontSize: '0.82rem',
      fontFamily: 'system-ui, sans-serif',
      letterSpacing: '0.04em',
    }}>
      Built with React + Vite · Anivarya Sharma · 2025
    </footer>
  );
}
