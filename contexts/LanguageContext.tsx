import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, { zh: string; en: string }> = {
  // Navigation
  'nav.home': { zh: '首页', en: 'Home' },
  'nav.products': { zh: '设备列表', en: 'Equipment' },
  'nav.services': { zh: '服务与支持', en: 'Services' },
  'nav.about': { zh: '关于卡特彼勒', en: 'About CAT' },
  'nav.contact': { zh: '联系我们', en: 'Contact' },
  
  // Home
  'home.hero.badge': { zh: '始于 1925', en: 'Since 1925' },
  'home.hero.title': { zh: '实干成就梦想', en: 'LET’S DO THE WORK.' },
  'home.hero.subtitle': { zh: '无论工况多么艰巨，Cat®（卡特）设备始终随时待命。我们提供全球最全面的矿山设备系列，助您高效作业。', en: 'No matter the job, Cat® equipment is ready. We provide the world’s most comprehensive line of mining equipment to help you work efficiently.' },
  'home.hero.search.placeholder': { zh: '搜索型号或关键字 (例如: 挖掘机)', en: 'Search model or keyword (e.g., Excavator)' },
  'home.hero.search.btn': { zh: '搜索', en: 'Search' },
  'home.hero.cta.products': { zh: '浏览设备', en: 'View Equipment' },
  'home.hero.cta.contact': { zh: '联系代理商', en: 'Contact Dealer' },
  'home.values.title': { zh: '为何选择 Caterpillar', en: 'Why Caterpillar' },
  'home.values.durable.title': { zh: '极致耐用', en: 'Built to Last' },
  'home.values.durable.desc': { zh: 'Cat 设备以坚固耐用著称。我们的机器经过数万小时的极端测试，确保在任何恶劣环境下都能保持高出勤率。', en: 'Cat equipment is known for durability. Tested for thousands of hours in extreme conditions to ensure high availability.' },
  'home.values.global.title': { zh: '全球支持', en: 'Global Support' },
  'home.values.global.desc': { zh: '拥有业内最强大的代理商网络。无论您的矿山位于何处，Cat 的零件和服务支持始终触手可及。', en: 'The strongest dealer network in the industry. Wherever your mine is, Cat parts and service support are always within reach.' },
  'home.values.tech.title': { zh: '技术创新', en: 'Technology' },
  'home.values.tech.desc': { zh: '集成 Cat MineStar™ 矿山之星系统，通过自动化和互联技术，将矿山作业效率提升到新的高度。', en: 'Integrated with Cat MineStar™, elevating mining efficiency to new heights through automation and connectivity.' },
  'home.product.highlight.label': { zh: '明星产品', en: 'Featured Product' },
  'home.product.highlight.desc': { zh: '同类产品中最低的每吨成本。793F 结合了惊人的有效载荷和卓越的速度，是露天矿山运输的主力军。', en: 'Lowest cost per ton in its class. The 793F combines high payload and speed, making it the workhorse of surface mining.' },
  'home.product.highlight.link': { zh: '查看详细参数', en: 'View Specs' },
  'home.cta.title': { zh: '准备好开始工作了吗？', en: 'Ready to get to work?' },
  'home.cta.desc': { zh: '联系当地 Cat 代理商，获取根据您业务需求量身定制的解决方案。', en: 'Contact your local Cat dealer for solutions tailored to your business needs.' },
  'home.cta.btn': { zh: '查找代理商', en: 'Find a Dealer' },

  // Products
  'products.title': { zh: '设备列表', en: 'Equipment List' },
  'products.subtitle': { zh: '浏览全系列 Cat® 机器。从挖掘机到矿用卡车，我们拥有您需要的一切。', en: 'Browse the full line of Cat® machines. From excavators to trucks, we have everything you need.' },
  'products.filter': { zh: '分类:', en: 'Filter:' },
  'products.filter.all': { zh: '全部', en: 'All' },
  'products.search.placeholder': { zh: '搜索型号...', en: 'Search models...' },
  'products.price.ref': { zh: '参考价:', en: 'Ref Price:' },
  'products.price.inquire': { zh: '询价', en: 'Inquire' },
  'products.details': { zh: '查看详情', en: 'Details' },
  'products.empty': { zh: '没有找到匹配的设备。', en: 'No matching equipment found.' },
  'products.view_all': { zh: '查看所有设备', en: 'View All Equipment' },
  
  // Categories
  'cat.EXCAVATOR': { zh: '挖掘机', en: 'Excavators' },
  'cat.DOZER': { zh: '推土机', en: 'Dozers' },
  'cat.TRUCK': { zh: '矿用卡车', en: 'Mining Trucks' },
  'cat.LOADER': { zh: '装载机', en: 'Wheel Loaders' },
  'cat.DRILL': { zh: '钻机', en: 'Drills' },
  'cat.POWER': { zh: '动力系统', en: 'Power Systems' },

  // Product Detail
  'detail.breadcrumb.home': { zh: '首页', en: 'Home' },
  'detail.breadcrumb.list': { zh: '设备列表', en: 'Equipment' },
  'detail.specs': { zh: '技术规格', en: 'Specifications' },
  'detail.btn.quote': { zh: '咨询报价', en: 'Request Quote' },
  'detail.btn.manual': { zh: '下载产品手册', en: 'Download Brochure' },
  'detail.available': { zh: '现货供应 / 可预订', en: 'Available for Order' },
  'detail.not_found': { zh: '设备未找到', en: 'Product Not Found' },
  'detail.back': { zh: '返回设备列表', en: 'Back to List' },

  // Services
  'services.hero.title': { zh: '服务与支持', en: 'Service & Support' },
  'services.hero.desc': { zh: '不仅仅是机器。Caterpillar 提供全方位的解决方案，确保您的业务持续运转。', en: 'More than just machines. Caterpillar provides comprehensive solutions to keep your business running.' },
  'services.cta.title': { zh: '需要立即获得支持？', en: 'Need Immediate Support?' },
  'services.cta.desc': { zh: '我们的专家团队和全球代理商网络随时准备为您解决问题。', en: 'Our team of experts and global dealer network are ready to solve your problems.' },
  'services.cta.btn': { zh: '查找当地代理商', en: 'Find Local Dealer' },
  'services.cta.call': { zh: '或拨打 400-CAT-HELP', en: 'Or call 400-CAT-HELP' },

  // Contact
  'contact.hero.title': { zh: '联系我们', en: 'Contact Us' },
  'contact.hero.desc': { zh: '填写表格，我们将根据您的位置将您连接至最近的 Cat® 代理商。', en: 'Fill out the form and we will connect you to the nearest Cat® dealer based on your location.' },
  'contact.hq.title': { zh: '公司总部', en: 'Headquarters' },
  'contact.hq.global': { zh: '全球总部', en: 'Global HQ' },
  'contact.hq.china': { zh: '中国总部', en: 'China HQ' },
  'contact.support.title': { zh: '客户支持中心', en: 'Customer Support' },
  'contact.form.title': { zh: '业务咨询表单', en: 'Inquiry Form' },
  'contact.form.name': { zh: '联系人姓名 *', en: 'Name *' },
  'contact.form.company': { zh: '公司名称', en: 'Company' },
  'contact.form.phone': { zh: '联系电话 *', en: 'Phone *' },
  'contact.form.email': { zh: '电子邮箱 *', en: 'Email *' },
  'contact.form.interest': { zh: '感兴趣的领域', en: 'Area of Interest' },
  'contact.form.interest.equip': { zh: '新设备购买', en: 'New Equipment' },
  'contact.form.interest.parts': { zh: '零件与服务', en: 'Parts & Service' },
  'contact.form.message': { zh: '详细需求', en: 'Message' },
  'contact.form.submit': { zh: '提交咨询', en: 'Submit Inquiry' },
  'contact.success.title': { zh: '提交成功', en: 'Submission Successful' },
  'contact.success.desc': { zh: '您的信息已收到。当地 Cat 代理商将在 24 小时内与您联系。', en: 'Your information has been received. A local Cat dealer will contact you within 24 hours.' },
  'contact.success.btn': { zh: '发送新的请求', en: 'Send New Request' },

  // About
  'about.hero.title': { zh: '关于 Caterpillar', en: 'About Caterpillar' },
  'about.hero.desc': { zh: '近一个世纪以来，我们一直在帮助客户建设更美好的世界，让可持续发展成为可能。', en: 'For nearly a century, we have been helping customers build a better world and making sustainable progress possible.' },
  'about.history.title': { zh: '我们的历史', en: 'Our History' },
  'about.history.p1': { zh: '1925 年，Holt Manufacturing Company 和 C. L. Best Tractor Co. 合并，成立了 Caterpillar Tractor Co.。从第一台履带式拖拉机到如今的智能矿山系统，我们的创新步伐从未停止。', en: 'In 1925, the Holt Manufacturing Company and C. L. Best Tractor Co. merged to form Caterpillar Tractor Co. From the first track-type tractor to today’s smart mining systems, our innovation never stops.' },
  'about.history.p2': { zh: '今天，Caterpillar Inc. 是全球领先的建筑工程机械、矿用设备、柴油和天然气发动机、工业用燃气轮机以及电传动内燃机车制造商。', en: 'Today, Caterpillar Inc. is the world’s leading manufacturer of construction and mining equipment, diesel and natural gas engines, industrial gas turbines, and diesel-electric locomotives.' },
  'about.values.title': { zh: '我们的核心价值观', en: 'Our Core Values' },
  'about.values.integrity': { zh: '诚信', en: 'Integrity' },
  'about.values.integrity.desc': { zh: '诚实正直是我们一切工作的基础。', en: 'The power of honesty.' },
  'about.values.excellence': { zh: '卓越', en: 'Excellence' },
  'about.values.excellence.desc': { zh: '我们设定高标准，并不断挑战自我。', en: 'The power of quality.' },
  'about.values.teamwork': { zh: '团队合作', en: 'Teamwork' },
  'about.values.teamwork.desc': { zh: '我们要相互尊重，共同协作以取得成功。', en: 'The power of working together.' },
  'about.values.commitment': { zh: '承诺', en: 'Commitment' },
  'about.values.commitment.desc': { zh: '我们信守承诺，对我们的行为负责。', en: 'The power of responsibility.' },
  'about.stats.revenue': { zh: '年收入', en: 'Annual Revenue' },
  'about.stats.employees': { zh: '全球员工', en: 'Global Employees' },
  'about.stats.dealers': { zh: '代理商', en: 'Dealers' },
  'about.stats.products': { zh: '产品型号', en: 'Products' },

  // Chat
  'chat.btn': { zh: 'CAT 客服', en: 'CAT Support' },
  'chat.title': { zh: 'CAT 助手', en: 'CAT Assistant' },
  'chat.status': { zh: 'Always On.', en: 'Always On.' },
  'chat.input.placeholder': { zh: '咨询设备参数或报价...', en: 'Ask about specs or quotes...' },
  'chat.processing': { zh: '处理中...', en: 'Processing...' },
  'chat.welcome': { zh: '您好！我是 CAT 智能助手。无论您需要设备参数、维护建议还是购买咨询，卡特彼勒随时为您提供支持。实干成就梦想，请问有什么可以帮您？', en: 'Hello! I am the CAT Intelligent Assistant. Whether you need equipment specs, maintenance advice, or purchase consultation, Caterpillar is here to support you. Let’s Do The Work. How can I help you?' }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('zh');

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
