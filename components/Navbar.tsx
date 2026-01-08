import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <nav className="bg-cat-black text-white sticky top-0 z-50 shadow-lg border-b-4 border-cat-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center space-x-2 group">
              <div className="bg-cat-yellow w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[26px] border-b-black relative">
                 <div className="absolute top-2 -left-2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[14px] border-b-cat-yellow"></div>
              </div>
              <div className="flex flex-col ml-2">
                <span className="font-black text-2xl tracking-tighter leading-none uppercase">Caterpillar</span>
                <span className="text-[10px] font-bold tracking-widest text-cat-yellow uppercase">Official Store</span>
              </div>
            </Link>
            <div className="hidden md:block">
              <div className="ml-12 flex items-baseline space-x-6">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-sm text-sm font-bold uppercase tracking-wide transition-all ${
                        isActive
                          ? 'bg-cat-yellow text-cat-black shadow-[0_4px_0_rgba(0,0,0,0.2)]'
                          : 'text-gray-300 hover:text-cat-yellow hover:bg-gray-800'
                      }`
                    }
                  >
                    {t(link.translationKey)}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
             {/* Language Switcher */}
             <button 
               onClick={toggleLanguage}
               className="flex items-center space-x-1 text-sm font-bold uppercase hover:text-cat-yellow transition-colors"
             >
               <Globe size={18} />
               <span>{language === 'zh' ? 'English' : '中文'}</span>
             </button>

             <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cat-black border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-bold uppercase ${
                    isActive
                      ? 'bg-cat-yellow text-cat-black'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                {t(link.translationKey)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
