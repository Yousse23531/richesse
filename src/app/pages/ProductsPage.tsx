import { motion } from 'motion/react';
import { ProductsSection } from '../components/ProductsSection';
import { products } from '../data/products';

export function ProductsPage() {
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
              Toutes nos Bougies
            </h1>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              Explorez notre collection complète de bougies parfumées artisanales.
              Chaque bougie est créée avec soin en Tunisie, avec des ingrédients naturels
              et des fragrances exceptionnelles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <ProductsSection
        products={products}
        showViewAll={false}
        title="Notre Collection Complète"
        description={`${products.length} bougies uniques pour créer l'ambiance parfaite`}
      />
    </div>
  );
}
