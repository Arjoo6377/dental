import { navLinks, brand, clinicInfo } from '../data/content';

const socialLinks = [
  { label: 'Instagram', icon: '◎', href: '#' },
  { label: 'Facebook', icon: '◉', href: '#' },
  { label: 'LinkedIn', icon: '◈', href: '#' },
  { label: 'YouTube', icon: '▶', href: '#' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="gold-divider" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#" className="footer__logo">
            {brand.name} <span>{brand.suffix}</span>
          </a>
          <p className="footer__tagline">{brand.tagline}</p>
          <div className="footer__social">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="footer__social-link">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <nav className="footer__nav">
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__contact">
          <h4>Contact</h4>
          <p>{clinicInfo.address}</p>
          <a href={`tel:${clinicInfo.phone.replace(/\s/g, '')}`}>{clinicInfo.phone}</a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>{year} © {brand.name} {brand.suffix}, {brand.location}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
