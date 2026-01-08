import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Settings, Globe, Hammer } from 'lucide-react';
import { IMAGES } from '../utils/images';
import FeaturedProducts from '../components/FeaturedProducts';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';
import HeroCarousel from '../components/HeroCarousel';

const Home: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Brand Values Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-cat-black uppercase tracking-tight mb-4">{t('home.values.title')}</h2>
            <div className="w-20 h-2 bg-cat-yellow mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group">
              <div className="border-l-4 border-cat-yellow pl-6 pb-2 transition-all group-hover:bg-gray-50">
                <Settings size={48} className="text-cat-black mb-6" />
                <h3 className="text-2xl font-black text-cat-black uppercase mb-3">{t('home.values.durable.title')}</h3>
                <p className="text-cat-gray leading-relaxed">
                  {t('home.values.durable.desc')}
                </p>
              </div>
            </div>

            <div className="group">
              <div className="border-l-4 border-cat-yellow pl-6 pb-2 transition-all group-hover:bg-gray-50">
                <Globe size={48} className="text-cat-black mb-6" />
                <h3 className="text-2xl font-black text-cat-black uppercase mb-3">{t('home.values.global.title')}</h3>
                <p className="text-cat-gray leading-relaxed">
                  {t('home.values.global.desc')}
                </p>
              </div>
            </div>

            <div className="group">
              <div className="border-l-4 border-cat-yellow pl-6 pb-2 transition-all group-hover:bg-gray-50">
                <Hammer size={48} className="text-cat-black mb-6" />
                <h3 className="text-2xl font-black text-cat-black uppercase mb-3">{t('home.values.tech.title')}</h3>
                <p className="text-cat-gray leading-relaxed">
                  {t('home.values.tech.desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Highlight Product */}
      <div className="bg-cat-gray text-white py-0 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-96 md:h-auto relative">
            <img src={IMAGES.PRODUCTS.TRUCK_793F} alt="CAT Truck" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-cat-yellow/10 mix-blend-multiply"></div>
          </div>
          <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-zinc-800">
            <span className="text-cat-yellow font-bold uppercase tracking-widest mb-2">{t('home.product.highlight.label')}</span>
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-6 leading-none">CAT® 793F<br />{t('cat.TRUCK')}</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-md">
              {t('home.product.highlight.desc')}
            </p>
            <div>
              <Link to="/products" className="inline-block border-b-2 border-cat-yellow text-white pb-1 font-bold uppercase hover:text-cat-yellow transition-colors">
                {t('home.product.highlight.link')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* New Sections */}
      <FeaturedProducts />
      <StatsSection />
      <Testimonials />

      {/* CTA Section */}
      <div className="bg-cat-yellow py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-cat-black uppercase mb-6">{t('home.cta.title')}</h2>
          <p className="text-cat-black text-xl font-medium mb-10 max-w-2xl mx-auto">
            {t('home.cta.desc')}
          </p>
          <Link to="/contact" className="bg-cat-black text-white px-10 py-4 font-bold text-lg hover:bg-gray-800 transition-colors shadow-xl uppercase tracking-wider">
            {t('home.cta.btn')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;