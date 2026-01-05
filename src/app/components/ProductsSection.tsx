import { motion } from 'motion/react';
import { ProductCard } from './ProductCard';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';

interface ProductsSectionProps {
  products: Product[];
  showViewAll?: boolean;
  title?: string;
  description?: string;
}

export function ProductsSection({
  products,
  showViewAll = false,
  title = 'Nos Collections',
  description = 'Découvrez nos bougies artisanales, fabriquées avec des ingrédients naturels et des parfums soigneusement sélectionnés'
}: ProductsSectionProps) {
  return (
    <section id="bougies" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-neutral-800 mb-4">
            {title}
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            {description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>

        {showViewAll && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/produits"
              className="inline-block bg-amber-700 text-white px-8 py-4 rounded-full hover:bg-amber-800 transition-colors"
            >
              Voir toutes nos bougies
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
