import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    
    // Format the message for WhatsApp
    const whatsappMessage = `Nouveau message de contact:

Nom: ${name}
Email: ${email}
Message: ${message}`;
    const whatsappUrl = `https://wa.me/21629517834?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp with the message
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    e.currentTarget.reset();
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-neutral-800 mb-4">
            Contactez-Nous
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Une question ? N'hésitez pas à nous contacter
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="text-neutral-800 mb-1">Email</h3>
                <a href="mailto:richessedessenteurs@gmail.com" className="text-neutral-600 hover:text-amber-700 transition-colors">
                  richessedessenteurs@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="text-neutral-800 mb-1">Téléphone</h3>
                <a href="tel:+21629517834" className="text-neutral-600 hover:text-amber-700 transition-colors">
                  +216 29 517 834
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="text-neutral-800 mb-1">Adresse</h3>
                <p className="text-neutral-600">
                  Tunis, Tunisie
                </p>
              </div>
            </div>

            <div className="pt-6">
              <h3 className="text-neutral-800 mb-4">Suivez-nous</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.instagram.com/richesse_dessenteurs?igsh=b2NsemZ6eHBybGcz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-amber-700" />
                </a>
                <a
                  href="https://www.facebook.com/share/1PkjGK5zn9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center hover:bg-amber-200 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-amber-700" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
            onSubmit={handleSubmit}
          >
            <div>
              <label htmlFor="name" className="block text-sm text-neutral-700 mb-2">
                Nom
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Votre nom"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-neutral-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="votre.email@exemple.com"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-neutral-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                placeholder="Votre message..."
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-700 text-white px-6 py-3 rounded-lg hover:bg-amber-800 transition-colors"
            >
              Envoyer
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
