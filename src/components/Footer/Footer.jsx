// Footer minimaliste
import { Database } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__brand">
          <Database size={20} />
          <span>Data Office</span>
        </div>
        <p className="footer__copy">
          © {currentYear} Data Office — Plateforme interne. Données simulées à des fins de démonstration.
        </p>
      </div>
    </footer>
  );
}
