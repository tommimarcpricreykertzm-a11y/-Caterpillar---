import React from 'react';
import { Quote } from 'lucide-react';
import { IMAGES } from '../utils/images';
import { useLanguage } from '../contexts/LanguageContext';

const Testimonials: React.FC = () => {
    const { language } = useLanguage();

    const reviews = [
        {
            name: 'John Stevens',
            company: 'Mining Corp Inc.',
            image: IMAGES.TESTIMONIALS[0],
            text: language === 'zh'
                ? "Cat 设备是我们矿山的生命线。793F 卡车的可靠性是我们见过最好的，这直接转化为更高的产量。"
                : "Cat equipment is the lifeline of our mine. The reliability of the 793F trucks is the best we've seen, translating directly to higher production."
        },
        {
            name: 'Sarah Chen',
            company: 'Global Earthmovers',
            image: IMAGES.TESTIMONIALS[1],
            text: language === 'zh'
                ? "不仅仅是机器，更是背后的支持。Cat 的全球零件网络确保我们需要的一切都能及时送达。"
                : "It's not just the machines, it's the support behind them. The Cat global parts network ensures we get expected parts on time."
        },
        {
            name: 'Mike Ross',
            company: 'Ross Construction',
            image: IMAGES.TESTIMONIALS[2],
            text: language === 'zh'
                ? "从 D8 到 D11，Cat 推土机的动力和耐用性无可匹敌。当你需要移动大山时，你只需要黄色机器。"
                : "From D8 to D11, the power and durability of Cat dozers are unmatched. When you need to move mountains, you only need the yellow iron."
        }
    ];

    return (
        <div className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <Quote size={48} className="text-cat-yellow mx-auto mb-6 transform rotate-180" />
                    <h2 className="text-4xl font-black text-cat-black uppercase mb-4">
                        {language === 'zh' ? '客户的声音' : 'Our Customers'}
                    </h2>
                    <div className="w-24 h-1 bg-gray-200 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {reviews.map((review, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-sm relative group hover:shadow-xl transition-all duration-300 border-t-4 border-transparent hover:border-cat-yellow">
                            <div className="flex items-center mb-6">
                                <img
                                    src={review.image}
                                    alt={review.name}
                                    className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md grayscale group-hover:grayscale-0 transition-all"
                                />
                                <div className="ml-4">
                                    <h4 className="font-bold text-cat-black text-lg">{review.name}</h4>
                                    <p className="text-xs font-bold text-cat-yellow uppercase tracking-wider">{review.company}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 italic leading-relaxed">"{review.text}"</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
