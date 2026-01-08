import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { IMAGES } from '../utils/images';

const HeroCarousel: React.FC = () => {
    const { t, language } = useLanguage();
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: IMAGES.CAROUSEL.SLIDE_1,
            badge: '始于 1925',
            title: language === 'zh' ? '实干成就梦想' : 'LET’S DO THE WORK',
            subtitle: language === 'zh'
                ? '无论工况多么艰巨，Cat®（卡特）设备始终随时待命。我们提供全球最全面的矿山设备系列，助您高效作业。'
                : 'No matter how tough the conditions, Cat® equipment is always ready. We offer the world’s most comprehensive line of mining equipment to help you work efficiently.'
        },
        {
            image: IMAGES.CAROUSEL.SLIDE_2,
            badge: '全球信赖',
            title: language === 'zh' ? '建设美好未来' : 'BUILDING A BETTER WORLD',
            subtitle: language === 'zh'
                ? '从基础设施到能源开发，卡特彼勒致力于可持续发展，为您提供更环保、更高效的解决方案。'
                : 'From infrastructure to energy development, Caterpillar is committed to sustainability, providing you with greener, more efficient solutions.'
        },
        {
            image: IMAGES.CAROUSEL.SLIDE_4, // Using slide 4 as the 3rd slide visually
            badge: '创新驱动',
            title: language === 'zh' ? '智能采矿技术' : 'SMART MINING TECHNOLOGY',
            subtitle: language === 'zh'
                ? 'Cat MineStar™ (矿山之星) 系统将数据转化为行动，提升矿山安全性与生产力至全新高度。'
                : 'Cat MineStar™ systems turn data into action, taking mine safety and productivity to new heights.'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/products?search=${encodeURIComponent(search)}`);
    };

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="relative h-[90vh] bg-cat-black text-white overflow-hidden group">
            {/* Slides */}
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                    style={{
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2)), url("${slide.image}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                        <div className="max-w-3xl animate-fade-in-up">
                            <div className="bg-cat-yellow text-cat-black font-black inline-block px-3 py-1 uppercase tracking-widest text-sm mb-4">
                                {slide.badge}
                            </div>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 uppercase leading-none text-shadow-lg">
                                {slide.title}
                            </h1>
                            <p className="mt-4 text-xl md:text-2xl text-gray-200 max-w-2xl mb-10 font-light leading-relaxed">
                                {slide.subtitle}
                            </p>

                            {/* Search Box - Only functional on active slide to avoid z-index issues */}
                            <div className={`transition-all duration-500 ${index === currentSlide ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'}`}>
                                {/* Homepage Search Box */}
                                <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg border border-white/20 mb-10 max-w-xl">
                                    <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2">
                                        <input
                                            type="text"
                                            value={search}
                                            onChange={(e) => setSearch(e.target.value)}
                                            placeholder={t('home.hero.search.placeholder')}
                                            className="flex-1 px-4 py-3 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cat-yellow rounded-sm"
                                        />
                                        <button type="submit" className="bg-cat-yellow text-cat-black px-6 py-3 font-bold uppercase tracking-wider hover:bg-yellow-400 transition-colors flex items-center justify-center">
                                            <Search size={18} className="mr-2" />
                                            {t('home.hero.search.btn')}
                                        </button>
                                    </form>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link to="/products" className="bg-cat-yellow text-cat-black px-8 py-4 font-black text-lg hover:bg-white hover:text-cat-black transition-colors flex items-center justify-center uppercase tracking-wide">
                                        {t('home.hero.cta.products')} <ArrowRight className="ml-2" size={24} strokeWidth={3} />
                                    </Link>
                                    <Link to="/contact" className="border-2 border-white text-white px-8 py-4 font-bold text-lg hover:bg-white hover:text-cat-black transition-colors flex items-center justify-center uppercase tracking-wide">
                                        {t('home.hero.cta.contact')}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Controls */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-cat-yellow hover:text-cat-black transition-all z-20 opacity-0 group-hover:opacity-100"
            >
                <ChevronLeft size={48} />
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-cat-yellow hover:text-cat-black transition-all z-20 opacity-0 group-hover:opacity-100"
            >
                <ChevronRight size={48} />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-cat-yellow w-8' : 'bg-white/50 hover:bg-white'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroCarousel;
