import { Product, ProductCategory } from './types';
import { IMAGES } from './utils/images';

export const PRODUCTS: Product[] = [
  {
    id: 'cat-395',
    name: 'CAT® 395',
    category: ProductCategory.EXCAVATOR,
    price: 3500000,
    description: {
      zh: '395 挖掘机拥有更高的产量、更强的耐用性和更低的维护成本。即使在最恶劣的工况下，它也能为您带来顶级的性能表现。',
      en: 'The 395 excavator offers more production, more durability, and less maintenance. It delivers top performance even in the harshest conditions.'
    },
    specs: {
      zh: { '净功率': '405 kW (543 hp)', '工作重量': '94,000 kg', '最大挖掘深度': '9.67 m', '铲斗容量': '6.5 m³' },
      en: { 'Net Power': '405 kW (543 hp)', 'Operating Weight': '94,000 kg', 'Max Dig Depth': '9.67 m', 'Bucket Capacity': '6.5 m³' }
    },
    imageUrl: IMAGES.PRODUCTS.EXCAVATOR_395
  },
  {
    id: 'cat-320',
    name: 'CAT® 320',
    category: ProductCategory.EXCAVATOR,
    price: 1200000,
    description: {
      zh: 'Cat 320 提高了标准，集成了 Cat Connect 技术，燃油效率提高 25%，维护成本降低 20%。',
      en: 'The Cat 320 raises the bar with integrated Cat Connect technology, 25% better fuel efficiency, and 20% lower maintenance costs.'
    },
    specs: {
      zh: { '净功率': '118 kW (158 hp)', '工作重量': '22,500 kg', '最大挖掘深度': '6.72 m', '铲斗容量': '1.19 m³' },
      en: { 'Net Power': '118 kW (158 hp)', 'Operating Weight': '22,500 kg', 'Max Dig Depth': '6.72 m', 'Bucket Capacity': '1.19 m³' }
    },
    imageUrl: IMAGES.PRODUCTS.EXCAVATOR_320
  },
  {
    id: 'cat-349',
    name: 'CAT® 349',
    category: ProductCategory.EXCAVATOR,
    price: 2100000,
    description: {
      zh: 'Cat 349 挖掘机为大型土方工程带来无与伦比的效率。标配的 Cat Grade 技术可将操作效率提升 45%。',
      en: 'The Cat 349 Excavator brings unmatched efficiency to large earthmoving projects. Standard Cat Grade technology boosts operating efficiency by up to 45%.'
    },
    specs: {
      zh: { '净功率': '302 kW (405 hp)', '工作重量': '53,000 kg', '最大挖掘深度': '8.19 m' },
      en: { 'Net Power': '302 kW (405 hp)', 'Operating Weight': '53,000 kg', 'Max Dig Depth': '8.19 m' }
    },
    imageUrl: IMAGES.PRODUCTS.EXCAVATOR_349
  },
  {
    id: 'cat-793f',
    name: 'CAT® 793F',
    category: ProductCategory.TRUCK,
    price: 8500000,
    description: {
      zh: '793F 是矿山运输的行业标准。它提供同类产品中最低的每吨成本，能够搬运更多物料，运行更快速、更可靠。',
      en: 'The 793F is the industry standard for mining trucks. It delivers the lowest cost per ton in its class, moving more material faster and more reliably.'
    },
    specs: {
      zh: { '额定有效负载': '226.8 吨', '总功率': '1976 kW (2650 hp)', '最高速度': '60 km/h', '整机总重量': '386 吨' },
      en: { 'Nominal Payload': '226.8 tonnes', 'Gross Power': '1976 kW (2650 hp)', 'Top Speed': '60 km/h', 'Gross Machine Weight': '386 tonnes' }
    },
    imageUrl: IMAGES.PRODUCTS.TRUCK_793F
  },
  {
    id: 'cat-777g',
    name: 'CAT® 777G',
    category: ProductCategory.TRUCK,
    price: 5200000,
    description: {
      zh: 'Cat 777G 矿用卡车专为提高燃油效率、减少排放和降低运营成本而设计，同时保持了传奇般的耐用性。',
      en: 'The Cat 777G Off-Highway Truck is designed for greater fuel efficiency, lower emissions, and reduced operating costs while maintaining legendary durability.'
    },
    specs: {
      zh: { '额定有效负载': '89.4 吨', '发动机型号': 'Cat® C32', '最高速度': '65.9 km/h' },
      en: { 'Nominal Payload': '89.4 tonnes', 'Engine Model': 'Cat® C32', 'Top Speed': '65.9 km/h' }
    },
    imageUrl: IMAGES.PRODUCTS.TRUCK_777G
  },
  {
    id: 'cat-d11',
    name: 'CAT® D11',
    category: ProductCategory.DOZER,
    price: 6200000,
    description: {
      zh: 'D11 是业界最大的履带式推土机，专为高产量和低拥有成本而设计。更坚固的结构，更长的使用寿命。',
      en: 'The D11 is the industry’s largest track-type tractor, built for high production and low cost of ownership. Stronger structure, longer life.'
    },
    specs: {
      zh: { '飞轮功率': '634 kW (850 hp)', '工作重量': '104 吨', '铲刀容量': '42.2 m³', '履带宽度': '710 mm' },
      en: { 'Flywheel Power': '634 kW (850 hp)', 'Operating Weight': '104 tonnes', 'Blade Capacity': '42.2 m³', 'Shoe Width': '710 mm' }
    },
    imageUrl: IMAGES.PRODUCTS.DOZER_D11
  },
  {
    id: 'cat-d8',
    name: 'CAT® D8',
    category: ProductCategory.DOZER,
    price: 3800000,
    description: {
      zh: 'Cat D8 推土机结合了传奇般的耐用性和最新的技术，以提高生产率并改善底盘系统和动力传动系统的耐用性。',
      en: 'The Cat D8 Dozer combines legendary durability with the latest technology to boost productivity and improve undercarriage and powertrain durability.'
    },
    specs: {
      zh: { '净功率': '264 kW (354 hp)', '工作重量': '39,750 kg', '铲刀容量': '8.7 - 11.7 m³' },
      en: { 'Net Power': '264 kW (354 hp)', 'Operating Weight': '39,750 kg', 'Blade Capacity': '8.7 - 11.7 m³' }
    },
    imageUrl: IMAGES.PRODUCTS.DOZER_D8
  },
  {
    id: 'cat-994k',
    name: 'CAT® 994K',
    category: ProductCategory.LOADER,
    price: 7800000,
    description: {
      zh: '994K 是我们最大的轮式装载机，提供更高的有效负载和液压动力，与大型矿用卡车完美匹配，实现最高效的装载。',
      en: 'The 994K is our largest wheel loader, delivering higher payload and hydraulic power, perfectly matched with large mining trucks for maximum loading efficiency.'
    },
    specs: {
      zh: { '净功率': '1297 kW (1739 hp)', '工作重量': '240 吨', '铲斗容量': '19.1 - 24.5 m³', '卸载高度': '8.8 m' },
      en: { 'Net Power': '1297 kW (1739 hp)', 'Operating Weight': '240 tonnes', 'Bucket Capacity': '19.1 - 24.5 m³', 'Dump Clearance': '8.8 m' }
    },
    imageUrl: IMAGES.PRODUCTS.LOADER_994K
  },
  {
    id: 'cat-md6250',
    name: 'CAT® MD6250',
    category: ProductCategory.DRILL,
    price: 4500000,
    description: {
      zh: 'MD6250 专为优化钻孔效率而设计，具有卓越的机动性和自动化功能，适用于各种岩石条件。',
      en: 'The MD6250 is designed to optimize drilling efficiency, featuring superior maneuverability and automation for various rock conditions.'
    },
    specs: {
      zh: { '钻孔直径': '152-250 mm', '单次推进深度': '11.2 m', '最大钻孔深度': '53.6 m', '发动机': 'Cat C27' },
      en: { 'Hole Diameter': '152-250 mm', 'Single Pass Depth': '11.2 m', 'Max Depth': '53.6 m', 'Engine': 'Cat C27' }
    },
    imageUrl: IMAGES.PRODUCTS.DRILL_MD6250
  },
  {
    id: 'cat-c175-20',
    name: 'CAT® C175-20',
    category: ProductCategory.POWER,
    price: 2100000,
    description: {
      zh: '为大型矿山提供可靠的电力保障。C175-20 柴油发电机组在关键任务应用中表现出色。',
      en: 'Providing reliable power for large mines. The C175-20 diesel generator set excels in mission-critical applications.'
    },
    specs: {
      zh: { '额定功率': '3000-4000 ekW', '电压': '3300-13800 V', '频率': '50/60 Hz', '发动机型号': 'C175-20 SCAC' },
      en: { 'Rating': '3000-4000 ekW', 'Voltage': '3300-13800 V', 'Frequency': '50/60 Hz', 'Engine Model': 'C175-20 SCAC' }
    },
    imageUrl: IMAGES.PRODUCTS.POWER_C175
  }
];

export const NAV_LINKS = [
  { translationKey: 'nav.home', path: '/' },
  { translationKey: 'nav.products', path: '/products' },
  { translationKey: 'nav.services', path: '/services' },
  { translationKey: 'nav.about', path: '/about' },
  { translationKey: 'nav.contact', path: '/contact' },
];