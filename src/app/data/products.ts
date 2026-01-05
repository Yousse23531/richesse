export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  addedDate: Date;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Harry Potter houses candles',
    description: 'Bougies aux parfums inspirés des maisons de Poudlard',
    price: '30 TND',
    image: 'b1.jpeg',
    addedDate: new Date(),
  },
  {
    id: 2,
    name: 'Snowball candles',
    description: 'Bougies blanches en forme de boule de neige',
    price: '10 TND',
    image: 'b2.jpeg',
    addedDate: new Date(),
  },
  {
    id: 3,
    name: 'Bougies style mythologiques - Variante 1',
    description: 'Collection de bougies inspirées des divinités mythologiques',
    price: '12 TND',
    image: 'b3.jpeg',
    addedDate: new Date(),
  },
  {
    id: 4,
    name: 'Bougies style mythologiques - Variante 2',
    description: 'Collection de bougies inspirées des divinités mythologiques',
    price: '12 TND',
    image: 'b4.jpeg',
    addedDate: new Date(),
  },
  {
    id: 5,
    name: 'Bougies style mythologiques - Variante 3',
    description: 'Collection de bougies inspirées des divinités mythologiques',
    price: '12 TND',
    image: 'b5.jpeg',
    addedDate: new Date(),
  },
];

// Fonction pour obtenir les 6 derniers produits ajoutés
export function getLatestProducts(count: number = 6): Product[] {
  return [...products]
    .sort((a, b) => b.addedDate.getTime() - a.addedDate.getTime())
    .slice(0, count);
}
