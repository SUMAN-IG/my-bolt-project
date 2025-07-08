import React, { useState } from 'react';
import { Search, TrendingUp, TrendingDown, MapPin } from 'lucide-react';

interface MarketPricesProps {
  language: string;
}

const MarketPrices: React.FC<MarketPricesProps> = ({ language }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);

  const content = {
    english: {
      title: 'Market Prices',
      subtitle: 'Check current mandi prices and market trends',
      searchPlaceholder: 'Enter crop name (e.g., Tomato)',
      searchBtn: 'Search Prices',
      trending: 'Trending Crops',
      pricePerKg: 'Price per Kg',
      change: 'Change',
      location: 'Location',
      updated: 'Updated',
      viewDetails: 'View Details'
    },
    kannada: {
      title: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
      subtitle: 'ಪ್ರಸ್ತುತ ಮಂಡಿ ಬೆಲೆಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
      searchPlaceholder: 'ಬೆಳೆಯ ಹೆಸರು ನಮೂದಿಸಿ (ಉದಾ: ಟೊಮೇಟೊ)',
      searchBtn: 'ಬೆಲೆಗಳನ್ನು ಹುಡುಕಿ',
      trending: 'ಟ್ರೆಂಡಿಂಗ್ ಬೆಳೆಗಳು',
      pricePerKg: 'ಪ್ರತಿ ಕೆಜಿ ಬೆಲೆ',
      change: 'ಬದಲಾವಣೆ',
      location: 'ಸ್ಥಳ',
      updated: 'ಅಪ್ಡೇಟ್ ಮಾಡಲಾಗಿದೆ',
      viewDetails: 'ವಿವರಗಳನ್ನು ನೋಡಿ'
    }
  };

  const currentContent = content[language as keyof typeof content];

  const cropData = [
    {
      id: 1,
      name: 'Tomato',
      nameKannada: 'ಟೊಮೇಟೊ',
      icon: '🍅',
      price: 45,
      change: 8.5,
      location: 'Bengaluru Mandi',
      locationKannada: 'ಬೆಂಗಳೂರು ಮಂಡಿ',
      updated: '2 hours ago'
    },
    {
      id: 2,
      name: 'Onion',
      nameKannada: 'ಈರುಳ್ಳಿ',
      icon: '🧅',
      price: 35,
      change: -3.2,
      location: 'Mysore Mandi',
      locationKannada: 'ಮೈಸೂರು ಮಂಡಿ',
      updated: '1 hour ago'
    },
    {
      id: 3,
      name: 'Rice',
      nameKannada: 'ಅಕ್ಕಿ',
      icon: '🌾',
      price: 28,
      change: 2.1,
      location: 'Hassan Mandi',
      locationKannada: 'ಹಾಸನ ಮಂಡಿ',
      updated: '30 minutes ago'
    },
    {
      id: 4,
      name: 'Potato',
      nameKannada: 'ಆಲೂಗಡ್ಡೆ',
      icon: '🥔',
      price: 22,
      change: 5.7,
      location: 'Mandya Mandi',
      locationKannada: 'ಮಂಡ್ಯ ಮಂಡಿ',
      updated: '45 minutes ago'
    },
    {
      id: 5,
      name: 'Wheat',
      nameKannada: 'ಗೋಧಿ',
      icon: '🌾',
      price: 24,
      change: -1.8,
      location: 'Davangere Mandi',
      locationKannada: 'ದಾವಣಗೆರೆ ಮಂಡಿ',
      updated: '1 hour ago'
    },
    {
      id: 6,
      name: 'Sugarcane',
      nameKannada: 'ಕಬ್ಬು',
      icon: '🎋',
      price: 35,
      change: 4.3,
      location: 'Belgaum Mandi',
      locationKannada: 'ಬೆಳಗಾವಿ ಮಂಡಿ',
      updated: '2 hours ago'
    }
  ];

  const filteredCrops = cropData.filter(crop =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crop.nameKannada.includes(searchTerm)
  );

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{currentContent.title}</h1>
        <p className="text-gray-600">{currentContent.subtitle}</p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-green-100">
        <div className="flex space-x-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={currentContent.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors">
            {currentContent.searchBtn}
          </button>
        </div>
      </div>

      {/* Trending Crops */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{currentContent.trending}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCrops.map((crop) => (
            <div
              key={crop.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedCrop(crop.id.toString())}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-2xl">{crop.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {language === 'kannada' ? crop.nameKannada : crop.name}
                    </h4>
                    <p className="text-sm text-gray-600 flex items-center">
                      <MapPin size={12} className="mr-1" />
                      {language === 'kannada' ? crop.locationKannada : crop.location}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-800">₹{crop.price}</p>
                  <p className="text-sm text-gray-600">{currentContent.pricePerKg}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {crop.change >= 0 ? (
                    <TrendingUp className="text-green-500 mr-1" size={16} />
                  ) : (
                    <TrendingDown className="text-red-500 mr-1" size={16} />
                  )}
                  <span className={`text-sm font-medium ${crop.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {crop.change >= 0 ? '+' : ''}{crop.change}%
                  </span>
                </div>
                <span className="text-xs text-gray-500">{currentContent.updated}: {crop.updated}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed View */}
      {selectedCrop && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Price Details</h3>
            <button
              onClick={() => setSelectedCrop(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Today's High</h4>
              <p className="text-2xl font-bold text-green-600">₹52</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">Today's Low</h4>
              <p className="text-2xl font-bold text-red-600">₹41</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Average Price</h4>
              <p className="text-2xl font-bold text-blue-600">₹45</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">Volume Traded</h4>
              <p className="text-2xl font-bold text-purple-600">1.2K tons</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketPrices;