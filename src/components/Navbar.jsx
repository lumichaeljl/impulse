import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/programs', label: 'Programs' },
  { path: '/schedule', label: 'Schedule' },
  { path: '/coaches', label: 'Coaches' },
  { path: '/policies', label: 'Policies' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-20 border-b border-border bg-white text-navy">
      <div className="max-w-6xl mx-auto px-5 py-2">
        <div className="flex items-center justify-between">
          <Link to="/">
            <img src="/logowtext.png" alt="Houston Impulse Tennis" className="-ml-5 h-16 w-auto" />
          </Link>

          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={location.pathname === link.path ? 'page' : undefined}
                className={
                  link.path === '/contact'
                    ? 'btn-ball px-5 py-2'
                    : 'border-b-2 border-transparent py-1 font-medium transition-colors hover:border-ball-dark aria-[current=page]:border-navy'
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 pb-2 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                aria-current={location.pathname === link.path ? 'page' : undefined}
                className="py-1 text-lg font-medium aria-[current=page]:font-bold"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}