'use client';

import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useRouter } from 'next/navigation';
import { translations, languages, type Language } from '../../lib/languages';
import { professionOptions } from '../../lib/professions';

export default function SignUp() {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'professional'>('customer');
  const [hourlyRate, setHourlyRate] = useState(25);
  const [selectedProfession, setSelectedProfession] = useState('');
  const [customProfession, setCustomProfession] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const t = translations[currentLanguage].signUp;
  const finalProfession = selectedProfession === 'other' ? customProfession : selectedProfession;

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role: role,
          hourly_rate: role === 'professional' ? hourlyRate : null,
          profession: role === 'professional' ? finalProfession : null,
          location: role === 'customer' ? location : null
        }
      }
    });

    if (error) {
      alert(error.message);
    } else {
      alert('Check your email for the confirmation link!');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      {/* Language Selector */}
      <div className="absolute top-4 right-4">
        <select 
          value={currentLanguage} 
          onChange={(e) => setCurrentLanguage(e.target.value as Language)}
          className="px-3 py-2 border border-gray-300 rounded-lg bg-white shadow-sm"
        >
          <option value="en">English</option>
          <option value="az">Azərbaycanca</option>
          <option value="ru">Русский</option>
        </select>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-center">
          <h2 className="text-2xl font-bold text-white">{t.title}</h2>
          <p className="text-blue-100 mt-2">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSignUp} className="p-6 space-y-6">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              {t.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="your.email@example.com"
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              {t.password}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Create a secure password"
            />
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              {t.role}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  role === 'customer'
                    ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                    : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                }`}
              >
                {t.findServices}
              </button>
              <button
                type="button"
                onClick={() => setRole('professional')}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  role === 'professional'
                    ? 'border-green-500 bg-green-50 text-green-700 shadow-md'
                    : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                }`}
              >
                {t.offerServices}
              </button>
            </div>
          </div>

          {/* Customer Location */}
          {role === 'customer' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {currentLanguage === 'en' && 'Your Location'}
                {currentLanguage === 'az' && 'Yeriniz'}
                {currentLanguage === 'ru' && 'Ваше местоположение'}
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={
                  currentLanguage === 'en' ? 'Enter your city or address' :
                  currentLanguage === 'az' ? 'Şəhər və ya ünvan daxil edin' :
                  'Введите ваш город или адрес'
                }
              />
            </div>
          )}

          {/* Professional Features */}
          {role === 'professional' && (
            <>
              {/* Profession Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {currentLanguage === 'en' && 'Select Your Profession'}
                  {currentLanguage === 'az' && 'Peşəni Seçin'}
                  {currentLanguage === 'ru' && 'Выберите профессию'}
                </label>
                <select
                  value={selectedProfession}
                  onChange={(e) => setSelectedProfession(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">-- Select --</option>
                  {professionOptions.map(prof => (
                    <option key={prof.value} value={prof.value}>
                      {prof.label[currentLanguage]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Custom Profession Input */}
              {selectedProfession === 'other' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {currentLanguage === 'en' && 'Specify Your Profession'}
                    {currentLanguage === 'az' && 'Peşəni Təyin Edin'}
                    {currentLanguage === 'ru' && 'Укажите вашу профессию'}
                  </label>
                  <input
                    type="text"
                    value={customProfession}
                    onChange={(e) => setCustomProfession(e.target.value)}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={
                      currentLanguage === 'en' ? 'Enter your profession' :
                      currentLanguage === 'az' ? 'Peşəni daxil edin' :
                      'Введите вашу профессию'
                    }
                  />
                </div>
              )}

              {/* Hourly Rate Slider */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">
                  {t.hourlyRate.replace('{rate}', hourlyRate.toString())}
                </label>
                
                <div className="relative pt-2">
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #10b981 0%, #10b981 ${(hourlyRate - 10) / 90 * 100}%, #e5e7eb ${(hourlyRate - 10) / 90 * 100}%, #e5e7eb 100%)`
                    }}
                  />
                  <div className="flex justify-between text-xs text-gray-500 px-1">
                    <span>10 AZN</span>
                    <span>100 AZN</span>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-100 p-4 rounded-lg border border-green-200">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-green-700">{hourlyRate} AZN</span>
                    <p className="text-sm text-green-600 mt-1">{t.perHour}</p>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:transform-none"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                {currentLanguage === 'en' && 'Creating Account...'}
                {currentLanguage === 'az' && 'Hesab Yaradılır...'}
                {currentLanguage === 'ru' && 'Создание аккаунта...'}
              </span>
            ) : (
              t.createAccount
            )}
          </button>
        </form>

        <div className="bg-gray-50 p-4 text-center border-t border-gray-200">
          <p className="text-sm text-gray-600">
            {t.alreadyAccount}{' '}
            <a href="/auth/signin" className="text-blue-600 hover:text-blue-700 font-semibold">
              {t.signIn}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}