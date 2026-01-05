import { ShoppingBag } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="flex items-center gap-2">
            <img src="riche1.png" alt="Logo" className="w-10 h-10" />
            <span className="text-xl tracking-wide">Richesse Des Senteurs</span>
          </div>
          
          <p className="text-neutral-400 max-w-md">
            Bougies artisanales parfumées, fabriquées avec amour en Tunisie
          </p>

          <div className="border-t border-neutral-800 pt-6 w-full">
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} Richesse Des Senteurs. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
