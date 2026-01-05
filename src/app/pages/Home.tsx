import { Hero } from '../components/Hero';
import { ProductsSection } from '../components/ProductsSection';
import { PacksSection } from '../components/PacksSection';
import { CoastersSection } from '../components/CoastersSection';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { getLatestProducts } from '../data/products';

export function Home() {
  const latestProducts = getLatestProducts(6);

  return (
    <>
      <Hero />
      <ProductsSection
        products={latestProducts}
        showViewAll={true}
        title="Nos Bougies"
        description="Découvrez nos bougies artisanales, fabriquées avec des ingrédients naturels et des parfums soigneusement sélectionnés"
      />
      <PacksSection
        showViewAll={true}
        title="Nos Packs"
        description="Découvrez nos packs spéciaux, conçus pour vous offrir la meilleure expérience olfactive"
      />
      <CoastersSection
        showViewAll={true}
        title="Nos Coasters"
        description="Découvrez nos coasters élégants, parfaits pour accompagner vos bougies et protéger vos surfaces"
      />
      <About />
      <Contact />
    </>
  );
}