import React from 'react';
import { History, Target, Users, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div 
        className="relative py-32 bg-cat-black text-white"
        style={{
          // Industrial sparks/manufacturing vibe
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black uppercase tracking-tighter mb-6">{t('about.hero.title')}</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300 font-light">
            {t('about.hero.desc')}
          </p>
        </div>
      </div>

      {/* Intro */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div>
              <h2 className="text-3xl font-black text-cat-black uppercase mb-6">{t('about.history.title')}</h2>
              <div className="w-16 h-2 bg-cat-yellow mb-8"></div>
              <p className="text-gray-600 leading-relaxed mb-6">
                {t('about.history.p1')}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {t('about.history.p2')}
              </p>
           </div>
           <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&w=800&q=80" 
                alt="CAT History" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-cat-yellow p-6 shadow-lg hidden md:block">
                 <span className="block text-4xl font-black text-cat-black">95+</span>
                 <span className="text-sm font-bold uppercase tracking-wider text-cat-black">Years of Innovation</span>
              </div>
           </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-black text-cat-black uppercase">{t('about.values.title')}</h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="bg-white p-8 border-t-4 border-cat-yellow shadow-sm">
                 <Target size={32} className="text-cat-black mb-4" />
                 <h3 className="text-xl font-bold uppercase mb-2">{t('about.values.integrity')}</h3>
                 <p className="text-sm text-gray-600">{t('about.values.integrity.desc')}</p>
              </div>
              <div className="bg-white p-8 border-t-4 border-cat-yellow shadow-sm">
                 <History size={32} className="text-cat-black mb-4" />
                 <h3 className="text-xl font-bold uppercase mb-2">{t('about.values.excellence')}</h3>
                 <p className="text-sm text-gray-600">{t('about.values.excellence.desc')}</p>
              </div>
              <div className="bg-white p-8 border-t-4 border-cat-yellow shadow-sm">
                 <Users size={32} className="text-cat-black mb-4" />
                 <h3 className="text-xl font-bold uppercase mb-2">{t('about.values.teamwork')}</h3>
                 <p className="text-sm text-gray-600">{t('about.values.teamwork.desc')}</p>
              </div>
              <div className="bg-white p-8 border-t-4 border-cat-yellow shadow-sm">
                 <Globe size={32} className="text-cat-black mb-4" />
                 <h3 className="text-xl font-bold uppercase mb-2">{t('about.values.commitment')}</h3>
                 <p className="text-sm text-gray-600">{t('about.values.commitment.desc')}</p>
              </div>
           </div>
        </div>
      </div>
      
      {/* Stats */}
      <div className="bg-cat-black text-white py-16">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-800">
               <div>
                  <div className="text-4xl font-black text-cat-yellow mb-2">$51B+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">{t('about.stats.revenue')}</div>
               </div>
               <div>
                  <div className="text-4xl font-black text-cat-yellow mb-2">107K+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">{t('about.stats.employees')}</div>
               </div>
               <div>
                  <div className="text-4xl font-black text-cat-yellow mb-2">160+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">{t('about.stats.dealers')}</div>
               </div>
               <div>
                  <div className="text-4xl font-black text-cat-yellow mb-2">300+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">{t('about.stats.products')}</div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default About;