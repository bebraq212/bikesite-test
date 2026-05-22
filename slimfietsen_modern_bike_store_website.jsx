import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SlimFietsenWebsite() {
  const [language, setLanguage] = useState('en');

  const translations = {
    en: {
      title: 'SlimFietsen',
      hero:
        'Modern bicycles for everyday life in the Netherlands. Comfortable, reliable, and designed for the perfect city ride.',
      explore: 'Explore Bikes',
      contact: 'Contact Us',
      about: 'About SlimFietsen',
      about1:
        'SlimFietsen is a modern Dutch bicycle store focused on comfort, quality, and sustainable transportation.',
      about2:
        'We provide city bikes, electric bikes, accessories, and professional repair services for everyday cyclists.',
      services: 'Our Services',
      service1: 'City & Electric Bikes',
      service1Text:
        'Modern bicycles designed for comfortable daily transportation.',
      service2: 'Bike Repairs',
      service2Text:
        'Professional maintenance for brakes, tires, gears, and inspections.',
      service3: 'Accessories',
      service3Text:
        'Locks, baskets, lights, helmets, and cycling essentials.',
      gallery: 'Cycling Lifestyle',
      galleryText: 'Discover cycling culture in the Netherlands.',
      visit: 'Visit SlimFietsen',
      visitText:
        'Experience Dutch cycling culture with professional service and modern bicycles.',
      location: 'Location',
      hours: 'Opening Hours',
      contactInfo: 'Contact',
    },

    nl: {
      title: 'SlimFietsen',
      hero:
        'Moderne fietsen voor het dagelijks leven in Nederland. Comfortabel, betrouwbaar en perfect voor de stad.',
      explore: 'Bekijk Fietsen',
      contact: 'Contact',
      about: 'Over SlimFietsen',
      about1:
        'SlimFietsen is een moderne Nederlandse fietsenwinkel gericht op comfort, kwaliteit en duurzame mobiliteit.',
      about2:
        'Wij bieden stadsfietsen, elektrische fietsen, accessoires en professionele reparatieservices.',
      services: 'Onze Diensten',
      service1: 'Stads- & Elektrische Fietsen',
      service1Text:
        'Moderne fietsen ontworpen voor comfortabel dagelijks gebruik.',
      service2: 'Fietsreparaties',
      service2Text:
        'Professioneel onderhoud van remmen, banden en versnellingen.',
      service3: 'Accessoires',
      service3Text:
        'Sloten, manden, verlichting, helmen en alles voor veilig fietsen.',
      gallery: 'Fiets Lifestyle',
      galleryText: 'Ontdek de fietscultuur van Nederland.',
      visit: 'Bezoek SlimFietsen',
      visitText:
        'Ervaar de Nederlandse fietscultuur met professionele service en moderne fietsen.',
      location: 'Locatie',
      hours: 'Openingstijden',
      contactInfo: 'Contact',
    },
  };

  const t = translations[language];

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      {/* Language Switch */}
      <div className="fixed top-5 right-5 z-50 flex gap-2 bg-white/80 backdrop-blur-md p-2 rounded-2xl shadow-lg">
        <button
          onClick={() => setLanguage('en')}
          className={`px-4 py-2 rounded-xl transition ${
            language === 'en' ? 'bg-black text-white' : 'bg-gray-100'
          }`}
        >
          EN
        </button>

        <button
          onClick={() => setLanguage('nl')}
          className={`px-4 py-2 rounded-xl transition ${
            language === 'nl' ? 'bg-black text-white' : 'bg-gray-100'
          }`}
        >
          NL
        </button>
      </div>

      {/* Hero */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1974&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white">
            {t.title}
          </h1>

          <p className="mt-6 text-xl text-gray-200 leading-8">
            {t.hero}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              {t.explore}
            </button>

            <button className="border border-white text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition">
              {t.contact}
            </button>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-bold mb-6">{t.about}</h2>

          <p className="text-lg text-gray-600 leading-8 mb-6">
            {t.about1}
          </p>

          <p className="text-lg text-gray-600 leading-8">
            {t.about2}
          </p>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?q=80&w=1974&auto=format&fit=crop"
          alt="Bike"
          className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
        />
      </section>

      {/* Services */}
      <section className="bg-gray-100 py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">{t.services}</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t.service1,
                text: t.service1Text,
              },
              {
                title: t.service2,
                text: t.service2Text,
              },
              {
                title: t.service3,
                text: t.service3Text,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-lg hover:-translate-y-2 transition"
              >
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-7">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">{t.gallery}</h2>
          <p className="mt-4 text-lg text-gray-600">{t.galleryText}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            'https://images.unsplash.com/photo-1541625602330-2277a4c46182?q=80&w=1974&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=1974&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1974&auto=format&fit=crop',
          ].map((img, index) => (
            <motion.img
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              src={img}
              alt="Cycling"
              className="rounded-3xl h-[350px] w-full object-cover shadow-lg hover:scale-[1.02] transition"
            />
          ))}
        </div>
      </section>

      {/* Google Maps */}
      <section className="bg-gray-100 py-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-12">
            Google Maps
          </h2>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.google.com/maps?q=SlimFietsen%20Leiden&output=embed"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-black text-white py-24 px-6 md:px-16">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">{t.visit}</h2>

          <p className="text-xl text-gray-300 leading-8 mb-12">
            {t.visitText}
          </p>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-white/10 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-3">{t.location}</h3>
              <p className="text-gray-300">Leiden, Netherlands</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-3">{t.hours}</h3>
              <p className="text-gray-300">Mon - Sat: 09:00 - 18:00</p>
            </div>

            <div className="bg-white/10 p-6 rounded-2xl">
              <h3 className="text-xl font-bold mb-3">{t.contactInfo}</h3>
              <p className="text-gray-300">info@slimfietsen.nl</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
