import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PRODUCTS } from '../constants';

const FeaturedProducts: React.FC = () => {
    const { t, language } = useLanguage();

    // Select top 3 products
    const features = PRODUCTS.slice(0, 3);

    return (
        <div className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-black text-cat-black uppercase mb-4">{t('nav.products')}</h2>
                        <div className="w-20 h-2 bg-cat-yellow"></div>
                    </div>
                    <Link to="/products" className="hidden md:flex items-center text-cat-black font-bold uppercase hover:text-cat-yellow transition-colors">
                        {t('home.hero.cta.products')} <ArrowRight className="ml-2" size={20} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((product) => (
                        <Link key={product.id} to={`/product/${product.id}`} className="group bg-white shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300">
                            <div className="aspect-w-16 aspect-h-12 bg-gray-200 relative overflow-hidden h-64">
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-4 right-4 bg-cat-yellow text-cat-black px-3 py-1 font-bold text-sm uppercase">
                                    {product.category}
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-black text-cat-black uppercase mb-2">{product.name}</h3>
                                <p className="text-cat-gray font-medium mb-4 text-xs tracking-widest uppercase">
                                    {language === 'zh' ? '高性能 / 强耐久' : 'High Performance / Durable'}
                                </p>
                                <div className="flex items-center text-cat-yellow font-bold uppercase group-hover:underline decoration-2 underline-offset-4">
                                    {t('products.cta.details')} <ArrowRight size={16} className="ml-2" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link to="/products" className="inline-flex items-center text-cat-black font-bold uppercase hover:text-cat-yellow transition-colors border-b-2 border-cat-yellow pb-1">
                        {t('home.hero.cta.products')} <ArrowRight className="ml-2" size={20} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FeaturedProducts;
