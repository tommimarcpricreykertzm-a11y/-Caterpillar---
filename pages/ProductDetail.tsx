import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowLeft, CheckCircle, FileText, Phone } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h2 className="text-3xl font-black text-cat-black mb-4 uppercase">{t('detail.not_found')}</h2>
        <button
          onClick={() => navigate('/products')}
          className="bg-cat-yellow text-cat-black px-6 py-3 font-bold uppercase hover:bg-yellow-400 flex items-center"
        >
          <ArrowLeft size={20} className="mr-2" /> {t('detail.back')}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-xs font-bold uppercase tracking-wider text-gray-500">
          <Link to="/" className="hover:text-cat-black transition-colors">{t('detail.breadcrumb.home')}</Link>
          <span className="mx-3 text-gray-300">/</span>
          <Link to="/products" className="hover:text-cat-black transition-colors">{t('detail.breadcrumb.list')}</Link>
          <span className="mx-3 text-gray-300">/</span>
          <span className="text-cat-black">{product.name}</span>
        </nav>

        <div className="bg-white shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="h-[400px] lg:h-auto bg-gray-200 relative group">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
              <div className="absolute bottom-8 left-8">
                 <span className="bg-cat-yellow text-cat-black px-4 py-2 font-black text-sm uppercase tracking-widest">
                    {t(`cat.${product.category}`)}
                 </span>
              </div>
            </div>

            {/* Info Section */}
            <div className="p-10 lg:p-16 flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-black text-cat-black mb-6 uppercase leading-none tracking-tight">{product.name}</h1>
              <div className="w-24 h-2 bg-cat-yellow mb-8"></div>
              
              <p className="text-gray-600 text-lg mb-10 leading-relaxed font-medium">
                {product.description[language]}
              </p>

              <div className="bg-gray-50 p-8 border-l-4 border-cat-gray mb-10">
                <h3 className="text-lg font-black text-cat-black mb-6 uppercase tracking-wider flex items-center">
                   <FileText size={20} className="mr-2 text-cat-yellow" /> {t('detail.specs')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
                  {Object.entries(product.specs[language]).map(([key, value]) => (
                    <div key={key} className="flex flex-col border-b border-gray-200 pb-2">
                      <span className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{key}</span>
                      <span className="text-cat-black font-bold text-lg">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 mt-auto">
                 <button 
                   onClick={() => navigate('/contact')}
                   className="flex-1 bg-cat-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors flex items-center justify-center"
                 >
                   <Phone className="mr-3" size={20} />
                   {t('detail.btn.quote')}
                 </button>
                 <button 
                   className="flex-1 border-2 border-cat-black text-cat-black px-8 py-4 font-bold uppercase tracking-wider hover:bg-cat-black hover:text-white transition-colors flex items-center justify-center"
                 >
                   {t('detail.btn.manual')}
                 </button>
              </div>
              
              <div className="mt-6 flex items-center text-xs font-bold text-gray-500 uppercase tracking-widest">
                <CheckCircle size={14} className="mr-2 text-cat-yellow" />
                <span>{t('detail.available')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
