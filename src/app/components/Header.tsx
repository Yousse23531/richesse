import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (id: string) => {
    // Si on est sur la page d'accueil, scroll vers la section
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <img src="richesse.png" alt="Logo" className="w-16 h-16" />
              <span className="text-xl tracking-wide text-neutral-800">Richesse Des Senteurs</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              onClick={() => location.pathname === '/' && scrollToSection('accueil')}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Accueil
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('bougies')}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Nos Bougies
            </Link>

            <Link
              to="/"
              onClick={() => scrollToSection('packs')}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Nos Packs
            </Link>

            <Link
              to="/"
              onClick={() => scrollToSection('coasters')}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Nos Coasters
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('apropos')}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              À Propos
            </Link>
            <Link
              to="/"
              onClick={() => scrollToSection('contact')}
              className="text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-neutral-700"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-neutral-200"
        >
          <div className="flex flex-col gap-4 px-4 py-6">
            <Link
              to="/"
              onClick={() => {
                scrollToSection('accueil');
                setMenuOpen(false);
              }}
              className="text-neutral-600 hover:text-neutral-900 transition-colors text-left"
            >
              Accueil
            </Link>
            <Link
              to="/"
              onClick={() => {
                scrollToSection('bougies');
                setMenuOpen(false);
              }}
              className="text-neutral-600 hover:text-neutral-900 transition-colors text-left"
            >
              Nos Bougies
            </Link>

            <Link
              to="/"
              onClick={() => {
                scrollToSection('packs');
                setMenuOpen(false);
              }}
              className="text-neutral-600 hover:text-neutral-900 transition-colors text-left"
            >
              Nos Packs
            </Link>

            <Link
              to="/"
              onClick={() => {
                scrollToSection('coasters');
                setMenuOpen(false);
              }}
              className="text-neutral-600 hover:text-neutral-900 transition-colors text-left"
            >
              Nos Coasters
            </Link>
            <Link
              to="/"
              onClick={() => {
                scrollToSection('apropos');
                setMenuOpen(false);
              }}
              className="text-neutral-600 hover:text-neutral-900 transition-colors text-left"
            >
              À Propos
            </Link>
            <Link
              to="/"
              onClick={() => {
                scrollToSection('contact');
                setMenuOpen(false);
              }}
              className="text-neutral-600 hover:text-neutral-900 transition-colors text-left"
            >
              Contact
            </Link>
          </div>
        </motion.nav>
      )}
    </header>
  );
}