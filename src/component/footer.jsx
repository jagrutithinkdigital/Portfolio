import { useState } from 'react';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jagruti-jadhav-462a83255' },
  { label: 'Email', href: 'mailto:jagrutijadhav3170@gmail.com' },
  { label: '9145528661', href: 'tel:+919145528661' },
];

export default function Footer({ activeSection = 'hero', onNavigate }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const chapterMap = {
    hero: 'Prologue',
    about: 'Chapter I — Quick Intro',
    works: 'Chapter II — The Work',
    services: 'Chapter III — Technical Skills',
    experience: 'Chapter IV — Experience',
    contact: 'Contact',
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('jagrutijadhav3170@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <footer id="contact" data-section="contact" className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-email-block">
            <span className="footer-label">GET IN TOUCH</span>
            <button
              type="button"
              className="footer-email-btn"
              onClick={handleCopyEmail}
            >
              jagrutijadhav3170@gmail.com
            </button>
            <span className="footer-copy-hint">
              {copiedEmail ? '✓ Email copied to clipboard' : 'Click email to copy'}
            </span>
          </div>

          <div className="footer-actions-col">
            <div className="footer-socials">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
            <button
              type="button"
              className="scroll-top-btn"
              onClick={() => onNavigate?.('hero')}
              title="Back to top"
            >
              ↑ Back to Top
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-left">
            <span>© 2026 — Jagruti Jadhav</span>
            <span className="footer-sep">·</span>
            <span className="footer-edition">Nashik, India</span>
          </div>

          <span className="footer-chapter">{chapterMap[activeSection] || 'Prologue'}</span>
        </div>
      </div>
    </footer>
  );
}
