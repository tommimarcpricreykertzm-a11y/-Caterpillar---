import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Globe, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    interest: 'equipment',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', company: '', email: '', phone: '', interest: 'equipment', message: '' });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-cat-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-black uppercase mb-4 tracking-tight">{t('contact.hero.title')}</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {t('contact.hero.desc')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-gray-50 p-8 border-l-4 border-cat-yellow">
              <h2 className="text-xl font-black uppercase text-cat-black mb-6">{t('contact.hq.title')}</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="mr-4 text-cat-yellow flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-sm uppercase text-gray-500 mb-1">{t('contact.hq.global')}</h3>
                    <p className="text-cat-black font-medium">
                      510 Lake Cook Road<br />
                      Deerfield, IL 60015<br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="mr-4 text-cat-yellow flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-bold text-sm uppercase text-gray-500 mb-1">{t('contact.hq.china')}</h3>
                    <p className="text-cat-black font-medium">
                      北京市朝阳区望京街 8 号<br />
                      利星行广场 C 座
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-cat-black text-white p-8">
              <h2 className="text-xl font-black uppercase mb-6 text-cat-yellow">{t('contact.support.title')}</h2>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Phone className="mr-4 text-cat-yellow" size={24} />
                  <div>
                     <p className="font-bold text-lg">400-CAT-HELP</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Globe className="mr-4 text-cat-yellow" size={24} />
                  <div>
                     <p className="font-bold">www.cat.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Clock className="mr-4 text-cat-yellow" size={24} />
                  <div>
                     <p className="font-bold">Mon - Fri, 9:00 - 18:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white border border-gray-200 p-8 md:p-12 shadow-lg">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-cat-yellow text-cat-black rounded-full flex items-center justify-center mb-6">
                  <Send size={40} />
                </div>
                <h3 className="text-3xl font-black text-cat-black uppercase mb-4">{t('contact.success.title')}</h3>
                <p className="text-gray-600 max-w-md mx-auto mb-8">
                  {t('contact.success.desc')}
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="text-cat-black font-bold border-b-2 border-cat-yellow hover:bg-cat-yellow transition-all px-2"
                >
                  {t('contact.success.btn')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-2xl font-black text-cat-black uppercase mb-8 pb-4 border-b border-gray-100">
                  {t('contact.form.title')}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 uppercase mb-2">{t('contact.form.name')}</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-cat-yellow focus:border-transparent outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-bold text-gray-700 uppercase mb-2">{t('contact.form.company')}</label>
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-cat-yellow focus:border-transparent outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 uppercase mb-2">{t('contact.form.phone')}</label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-cat-yellow focus:border-transparent outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 uppercase mb-2">{t('contact.form.email')}</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-cat-yellow focus:border-transparent outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-bold text-gray-700 uppercase mb-2">{t('contact.form.interest')}</label>
                   <div className="flex space-x-6">
                      <label className="flex items-center cursor-pointer">
                        <input type="radio" name="interest" className="text-cat-yellow focus:ring-cat-yellow h-4 w-4" checked={formData.interest === 'equipment'} onChange={() => setFormData({...formData, interest: 'equipment'})} />
                        <span className="ml-2">{t('contact.form.interest.equip')}</span>
                      </label>
                      <label className="flex items-center cursor-pointer">
                        <input type="radio" name="interest" className="text-cat-yellow focus:ring-cat-yellow h-4 w-4" checked={formData.interest === 'parts'} onChange={() => setFormData({...formData, interest: 'parts'})} />
                        <span className="ml-2">{t('contact.form.interest.parts')}</span>
                      </label>
                   </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 uppercase mb-2">{t('contact.form.message')}</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 focus:ring-2 focus:ring-cat-yellow focus:border-transparent outline-none transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-cat-yellow text-cat-black font-black uppercase tracking-wider py-4 hover:bg-yellow-400 transition-colors shadow-md text-lg"
                >
                  {t('contact.form.submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
