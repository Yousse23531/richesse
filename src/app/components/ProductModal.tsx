import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Product } from '../data/products';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
          >
            <X className="w-5 h-5 text-neutral-800" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
            <div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto rounded-lg object-cover aspect-square"
              />
              
              {/* Placeholder for additional images - in a real implementation, you would have multiple images */}
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="aspect-square bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm">Photo 1</span>
                </div>
                <div className="aspect-square bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm">Photo 2</span>
                </div>
                <div className="aspect-square bg-neutral-100 rounded-lg flex items-center justify-center">
                  <span className="text-neutral-400 text-sm">Photo 3</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-neutral-800 mb-4">{product.name}</h2>
              <p className="text-xl text-amber-700 mb-4">{product.price}</p>
              <p className="text-neutral-600 mb-6">{product.description}</p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">Description</h3>
                  <p className="text-neutral-600">
                    Découvrez cette magnifique bougie artisanale parfumée. Fabriquée avec des ingrédients naturels de qualité, 
                    elle vous offrira une expérience olfactive inoubliable. Notre bougie brûle de manière uniforme et parfume 
                    délicatement votre intérieur.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">Durée de combustion</h3>
                  <p className="text-neutral-600">40-50 heures</p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-2">Composition</h3>
                  <p className="text-neutral-600">Cire végétale, huiles essentielles naturelles</p>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  const message = `Salut, je veux savoir plus sur cette article ${product.name}`;
                  const whatsappUrl = `https://wa.me/21629517834?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                  onClose();
                }}
                className="mt-6 bg-amber-700 text-white px-6 py-3 rounded-lg hover:bg-amber-800 transition-colors"
              >
                Commander
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}