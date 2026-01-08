import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { ProductCategory } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Filter, Search, ChevronRight } from 'lucide-react';

const Products: React.FC = () => {
  const { t, language } = useLanguage();
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const query = searchParams.get('search');
    if (query) {
      setSearchTerm(query);
    }
  }, [searchParams]);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      product.description[language].toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 border-l-8 border-cat-yellow pl-6">
          <h1 className="text-4xl font-black text-cat-black uppercase mb-2">{t('products.title')}</h1>
          <p className="text-gray-600 text-lg">
            {t('products.subtitle')}
          </p>
        </div>

        {/* Filters & Search */}
        <div className="bg-white p-6 shadow-sm mb-8 flex flex-col md:flex-row justify-between items-center gap-6 border-t-4 border-gray-200">
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            <div className="flex items-center text-gray-800 font-bold mr-4 uppercase text-sm">
              <Filter size={18} className="mr-2" />
              {t('products.filter')}
            </div>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2 text-sm font-bold uppercase transition-all ${
                selectedCategory === 'all'
                  ? 'bg-cat-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t('products.filter.all')}
            </button>
            {Object.values(ProductCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 text-sm font-bold uppercase transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-cat-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t(`cat.${cat}`)}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder={t('products.search.placeholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 focus:outline-none focus:border-cat-yellow transition-colors font-medium"
            />
            <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group border-b-4 border-transparent hover:border-cat-yellow">
                <div className="h-64 overflow-hidden relative bg-gray-200">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 bg-cat-yellow text-cat-black text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {t(`cat.${product.category}`)}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-black text-cat-black mb-2 uppercase">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-3 flex-1 leading-relaxed">
                    {product.description[language]}
                  </p>
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-500">
                      {t('products.price.ref')} <span className="text-cat-black text-lg">{t('products.price.inquire')}</span>
                    </span>
                    <Link
                      to={`/product/${product.id}`}
                      className="text-cat-black font-bold text-sm uppercase flex items-center group-hover:text-cat-yellow transition-colors"
                    >
                      {t('products.details')} <ChevronRight size={16} className="ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-24 bg-white border-2 border-dashed border-gray-200">
              <p className="text-gray-500 text-lg font-medium">{t('products.empty')}</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedCategory('all')}}
                className="mt-4 text-cat-black font-bold border-b-2 border-cat-yellow hover:bg-cat-yellow transition-all px-2"
              >
                {t('products.view_all')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
