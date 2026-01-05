import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../data/products';
import { useState } from 'react';
import { ProductModal } from './ProductModal';

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="group cursor-pointer"
        onClick={handleClick}
      >
        <div className="relative overflow-hidden rounded-lg aspect-[3/4] mb-4 bg-neutral-100">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
        
        <div className="space-y-2">
          <h3 className="text-neutral-800">
            {product.name}
          </h3>
          <p className="text-sm text-neutral-500">
            {product.description}
          </p>
          <p className="text-amber-700">
            {product.price}
          </p>
        </div>
      </motion.div>
      <ProductModal 
        product={product} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}