import React from 'react';
import { Sunrise, Thermometer, Droplets, Wind } from 'lucide-react';
import TipsCarousel from './TipsCarousel';
import Testimonials from './Testimonials';

interface DashboardProps {
  language: string;
  farmerName: string;
}

const Dashboard: React.FC<DashboardProps> = ({ language, farmerName }) => {
  const content = {
    english: {
      welcome: farmerName ? `Welcome back, ${farmerName}!` : 'Welcome, Farmer!',
      banner: 'Your AI Farming Ally is Here!',
      subtitle: 'Get expert advice, diagnose crops, check prices, and discover government schemes - all in one place.',
      weatherTitle: 'Today\'s Weather',
      quickActions: 'Quick Actions',
      diagnose: 'Diagnose Crop Disease',
      market: 'Check Market Prices',
      schemes: 'Government Schemes',
      voice: 'Voice Assistant'
    },
    kannada: {
      welcome: farmerName ? `ಸ್ವಾಗತ, ${farmerName}!` : 'ಸ್ವಾಗತ, ರೈತರೇ!',
      banner: 'ನಿಮ್ಮ AI ಕೃಷಿ ಸಹಾಯಕ ಇಲ್ಲಿದೆ!',
      subtitle: 'ತಜ್ಞರ ಸಲಹೆ, ಬೆಳೆ ರೋಗ ಪರೀಕ್ಷೆ, ಬೆಲೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಪಡೆಯಿರಿ.',
      weatherTitle: 'ಇಂದಿನ ಹವಾಮಾನ',
      quickActions: 'ತ್ವರಿತ ಕಾರ್ಯಗಳು',
      diagnose: 'ಬೆಳೆ ರೋಗ ಪರೀಕ್ಷೆ',
      market: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಪರಿಶೀಲನೆ',
      schemes: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      voice: 'ಧ್ವನಿ ಸಹಾಯಕ'
    }
  };

  const currentContent = content[language as keyof typeof content];

  return (
    <div className="pb-20">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
            <span className="text-2xl">🌾</span>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1">{currentContent.welcome}</h2>
            <h3 className="text-2xl font-bold mb-2">{currentContent.banner}</h3>
            <p className="text-green-100 text-sm">{currentContent.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Weather Card */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-green-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Sunrise className="mr-2 text-orange-500" size={20} />
          {currentContent.weatherTitle}
        </h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <Thermometer className="mx-auto mb-2 text-red-500" size={24} />
            <p className="text-sm text-gray-600">Temperature</p>
            <p className="font-semibold">28°C</p>
          </div>
          <div className="text-center">
            <Droplets className="mx-auto mb-2 text-blue-500" size={24} />
            <p className="text-sm text-gray-600">Humidity</p>
            <p className="font-semibold">65%</p>
          </div>
          <div className="text-center">
            <Wind className="mx-auto mb-2 text-gray-500" size={24} />
            <p className="text-sm text-gray-600">Wind</p>
            <p className="font-semibold">12 km/h</p>
          </div>
          <div className="text-center">
            <Droplets className="mx-auto mb-2 text-blue-400" size={24} />
            <p className="text-sm text-gray-600">Rain</p>
            <p className="font-semibold">20%</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{currentContent.quickActions}</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-3">
              <span className="text-white text-xl">📷</span>
            </div>
            <h4 className="font-semibold text-gray-800">{currentContent.diagnose}</h4>
            <p className="text-sm text-gray-600 mt-1">Upload crop photos for instant diagnosis</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-3">
              <span className="text-white text-xl">📈</span>
            </div>
            <h4 className="font-semibold text-gray-800">{currentContent.market}</h4>
            <p className="text-sm text-gray-600 mt-1">Get latest mandi prices and trends</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-3">
              <span className="text-white text-xl">🏛️</span>
            </div>
            <h4 className="font-semibold text-gray-800">{currentContent.schemes}</h4>
            <p className="text-sm text-gray-600 mt-1">Discover government benefits for farmers</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-3">
              <span className="text-white text-xl">🎤</span>
            </div>
            <h4 className="font-semibold text-gray-800">{currentContent.voice}</h4>
            <p className="text-sm text-gray-600 mt-1">Ask questions using your voice</p>
          </div>
        </div>
      </div>

      {/* Tips Carousel */}
      <TipsCarousel language={language} />

      {/* Testimonials */}
      <Testimonials language={language} />
    </div>
  );
};

export default Dashboard;