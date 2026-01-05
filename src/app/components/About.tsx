import { motion } from 'motion/react';
import { Flame, Heart, Leaf } from 'lucide-react';

const features = [
  {
    icon: Flame,
    title: 'Artisanal',
    description: 'Chaque bougie est fabriquée à la main avec passion et savoir-faire',
  },
  {
    icon: Leaf,
    title: 'Naturel',
    description: 'Ingrédients 100% naturels, cire végétale et huiles essentielles',
  },
  {
    icon: Heart,
    title: 'Local',
    description: 'Fièrement fabriqué en Tunisie avec des matériaux de qualité',
  },
];

export function About() {
  return (
    <section id="apropos" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl text-neutral-800 mb-6">
              Notre Histoire
            </h2>
            <p className="text-lg text-neutral-600 mb-6">
              Richesse Des Senteurs est née d'une passion pour les bougies artisanales
              et le désir de créer une ambiance chaleureuse dans chaque foyer tunisien.
            </p>
            <p className="text-lg text-neutral-600 mb-8">
              Nous sélectionnons avec soin chaque ingrédient pour créer des parfums
              uniques qui évoquent des souvenirs et créent des moments précieux.
              Nos bougies sont fabriquées à la main en petites quantités pour garantir
              la plus haute qualité.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-xl text-neutral-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-neutral-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
