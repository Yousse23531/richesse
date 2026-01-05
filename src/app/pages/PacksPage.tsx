import { motion } from 'motion/react';
import { PacksSection } from '../components/PacksSection';
import { products } from '../data/products';

export function PacksPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl text-neutral-800 mb-6">
              Tous nos Packs
            </h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Découvrez nos packs spéciaux, conçus pour vous offrir la meilleure expérience olfactive.
              Chaque pack est sélectionné avec soin pour créer l'ambiance parfaite dans votre intérieur.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packs Section */}
      <PacksSection
        products={products.slice(0, 6)} // Show first 6 products as example
        showViewAll={false}
        title="Notre Collection de Packs"
        description={`${products.length} packs uniques pour créer l'ambiance parfaite`}
      />
    </div>
  );
}