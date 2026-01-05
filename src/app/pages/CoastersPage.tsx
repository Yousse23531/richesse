import { motion } from 'motion/react';
import { CoastersSection } from '../components/CoastersSection';
import { products } from '../data/products';

export function CoastersPage() {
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
              Tous nos Coasters
            </h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Découvrez nos coasters élégants, parfaits pour accompagner vos bougies et protéger vos surfaces.
              Chaque coaster est conçu avec soin pour allier esthétique et fonctionnalité.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Coasters Section */}
      <CoastersSection
        products={products.slice(0, 6)} // Show first 6 products as example
        showViewAll={false}
        title="Notre Collection de Coasters"
        description={`${products.length} coasters uniques pour sublimer votre intérieur`}
      />
    </div>
  );
}