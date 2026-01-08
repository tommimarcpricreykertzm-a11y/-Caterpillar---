import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const StatsSection: React.FC = () => {
    const { language } = useLanguage();

    const stats = [
        { value: '500+', label: language === 'zh' ? '全球经销商' : 'Global Dealers' },
        { value: '95', label: language === 'zh' ? '年创新历史' : 'Years of Innovation' },
        { value: '24/7', label: language === 'zh' ? '全天候支持' : 'Global Support' },
        { value: '100%', label: language === 'zh' ? '品质保证' : 'Quality Assured' },
    ];

    return (
        <div className="bg-cat-black text-white py-20 border-y-8 border-cat-yellow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group cursor-default">
                            <div className="text-5xl md:text-6xl font-black text-white mb-2 group-hover:text-cat-yellow transition-colors duration-300">
                                {stat.value}
                            </div>
                            <div className="text-sm md:text-base font-bold text-gray-400 uppercase tracking-widest group-hover:text-white transition-colors">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StatsSection;
