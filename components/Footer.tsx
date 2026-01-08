import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cat-black text-gray-300 pt-16 pb-8 border-t-8 border-cat-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-xl font-black uppercase mb-6 tracking-wide">Caterpillar</h3>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              近百年来，卡特彼勒一直致力于帮助客户建设更美好的世界。作为全球工程机械行业的领导者，我们提供创新、可持续的解决方案。
            </p>
            <div className="flex items-center text-cat-yellow font-bold text-sm">
              <Globe size={16} className="mr-2" />
              <span>Global Leader</span>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6 border-b-2 border-cat-yellow inline-block pb-1">快速导航</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#/products" className="hover:text-cat-yellow transition-colors block py-1">寻找设备</a></li>
              <li><a href="#/services" className="hover:text-cat-yellow transition-colors block py-1">服务支持</a></li>
              <li><a href="#/about" className="hover:text-cat-yellow transition-colors block py-1">公司历史</a></li>
              <li><a href="#/contact" className="hover:text-cat-yellow transition-colors block py-1">查找代理商</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6 border-b-2 border-cat-yellow inline-block pb-1">联系卡特彼勒</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-cat-yellow flex-shrink-0" />
                <span>400-CAT-HELP (国内热线)</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-cat-yellow flex-shrink-0" />
                <span>CatSupport@cat.com</span>
              </li>
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-cat-yellow mt-1 flex-shrink-0" />
                <span>100 NE Adams St, Peoria,<br />IL 61629, USA</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-6 border-b-2 border-cat-yellow inline-block pb-1">关注我们</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-none hover:bg-cat-yellow hover:text-cat-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-none hover:bg-cat-yellow hover:text-cat-black transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-none hover:bg-cat-yellow hover:text-cat-black transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Caterpillar. All Rights Reserved. CAT, CATERPILLAR, LET’S DO THE WORK, their respective logos, "Caterpillar Yellow", the "Power Edge" and Cat "Modern Hex" trade dress as well as corporate and product identity used herein, are trademarks of Caterpillar and may not be used without permission.</p>
          <p className="mt-2 text-gray-600 font-medium">技术支持：焰然文化</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
