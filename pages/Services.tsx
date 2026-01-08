import React from 'react';
import { Wrench, Settings, RefreshCw, DollarSign, Shield, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const { t, language } = useLanguage();

  const services = [
    {
      icon: <DollarSign size={32} />,
      title: 'Cat Financial',
      subtitle: language === 'zh' ? '金融服务' : 'Financial Services',
      description: language === 'zh' 
        ? '我们了解您的业务需求。Cat Financial 提供各种融资和租赁方案，助您轻松购机，优化现金流。支持灵活的还款计划和保险服务。'
        : 'We understand your business needs. Cat Financial offers various financing and leasing options to help you acquire equipment and optimize cash flow.'
    },
    {
      icon: <RefreshCw size={32} />,
      title: 'Cat Reman',
      subtitle: language === 'zh' ? '再制造服务' : 'Remanufacturing',
      description: language === 'zh'
        ? 'Cat Reman 零件提供与新零件相同的性能和保修，但价格只有新零件的一小部分。通过让旧部件重获新生，减少浪费，降低运营成本。'
        : 'Cat Reman parts offer the same performance and warranty as new parts at a fraction of the cost. Reducing waste and operating costs by giving old parts new life.'
    },
    {
      icon: <Wrench size={32} />,
      title: language === 'zh' ? '售后支持' : 'Aftermarket Support',
      subtitle: 'Customer Value Agreements',
      description: language === 'zh'
        ? '通过 CVA（客户价值协议），我们将零件交付、预防性维护和设备健康管理打包，为您提供无忧的拥有体验。'
        : 'Through CVAs (Customer Value Agreements), we bundle parts delivery, preventive maintenance, and equipment health management for a hassle-free ownership experience.'
    },
    {
      icon: <Settings size={32} />,
      title: language === 'zh' ? '原厂零件' : 'Genuine Parts',
      subtitle: 'Genuine Parts',
      description: language === 'zh'
        ? '只有 Cat 原厂零件才能确保您的设备发挥最佳性能。我们拥有全球最大的零件配送网络，确保您在需要时获得所需零件。'
        : 'Only Cat genuine parts ensure your equipment performs at its best. We have the world’s largest parts distribution network to get you what you need, when you need it.'
    },
    {
      icon: <Cpu size={32} />,
      title: 'Cat® MineStar™',
      subtitle: language === 'zh' ? '矿山之星' : 'MineStar',
      description: language === 'zh'
        ? '业界最全面的采矿技术套件。包括 Fleet（车队管理）、Terrain（地形）、Detect（探测）等模块，全面提升矿山安全性与效率。'
        : 'The industry’s most comprehensive mining technology suite. Includes Fleet, Terrain, Detect, and other modules to comprehensively improve safety and efficiency.'
    },
    {
      icon: <Shield size={32} />,
      title: language === 'zh' ? '设备保护计划' : 'Equipment Protection',
      subtitle: 'EPP',
      description: language === 'zh'
        ? '设备保护计划 (EPP) 为新设备、二手设备和翻新设备提供标准保修之外的全面保障，让您高枕无忧，专注于生产。'
        : 'Equipment Protection Plans (EPP) offer comprehensive coverage beyond the standard warranty for new, used, and rebuilt equipment, giving you peace of mind.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-cat-black text-white py-24 relative overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-full bg-cat-yellow transform skew-x-12 translate-x-32 opacity-80"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="border-l-8 border-cat-yellow pl-8">
            <h1 className="text-5xl font-black uppercase mb-4 tracking-tight">{t('services.hero.title')}</h1>
            <p className="text-xl text-gray-300 max-w-2xl font-light">
              {t('services.hero.desc')}
            </p>
          </div>
        </div>
      </div>

      {/* Service Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 border-t-4 border-gray-200 hover:border-cat-yellow hover:bg-white hover:shadow-xl transition-all duration-300 group">
              <div className="flex items-start justify-between mb-6">
                <div className="bg-cat-black text-cat-yellow p-3 group-hover:bg-cat-yellow group-hover:text-cat-black transition-colors">
                  {service.icon}
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
              </div>
              <h3 className="text-2xl font-black text-cat-black mb-1 uppercase">{service.title}</h3>
              <h4 className="text-sm font-bold text-cat-gray mb-4 uppercase tracking-wider">{service.subtitle}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Support CTA */}
      <div className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-cat-yellow rounded-none shadow-2xl p-12 md:p-20 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
              <div className="relative z-10 mb-8 md:mb-0 max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-black text-cat-black uppercase mb-4">{t('services.cta.title')}</h2>
                <p className="text-cat-black text-lg font-medium">{t('services.cta.desc')}</p>
              </div>
              <div className="relative z-10 flex flex-col gap-4">
                 <Link to="/contact" className="bg-cat-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors text-center shadow-lg">
                   {t('services.cta.btn')}
                 </Link>
                 <span className="text-center text-cat-black font-bold text-sm">{t('services.cta.call')}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
