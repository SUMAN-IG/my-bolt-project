import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, ExternalLink, CheckCircle } from 'lucide-react';

interface GovernmentSchemesProps {
  language: string;
}

const GovernmentSchemes: React.FC<GovernmentSchemesProps> = ({ language }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedScheme, setExpandedScheme] = useState<string | null>(null);

  const content = {
    english: {
      title: 'Government Schemes',
      subtitle: 'Discover government benefits and schemes for farmers',
      categories: {
        all: 'All Schemes',
        irrigation: 'Irrigation',
        seeds: 'Seeds & Fertilizers',
        insurance: 'Insurance',
        credit: 'Credit & Loans',
        subsidy: 'Subsidies'
      },
      eligibility: 'Eligibility',
      benefits: 'Benefits',
      howToApply: 'How to Apply',
      applyNow: 'Apply Now',
      learnMore: 'Learn More',
      deadline: 'Deadline',
      status: 'Status'
    },
    kannada: {
      title: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      subtitle: 'ರೈತರಿಗಾಗಿ ಸರ್ಕಾರಿ ಪ್ರಯೋಜನಗಳು ಮತ್ತು ಯೋಜನೆಗಳನ್ನು ಪತ್ತೆಮಾಡಿ',
      categories: {
        all: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು',
        irrigation: 'ನೀರಾವರಿ',
        seeds: 'ಬೀಜಗಳು ಮತ್ತು ಗೊಬ್ಬರಗಳು',
        insurance: 'ವಿಮೆ',
        credit: 'ಸಾಲ ಮತ್ತು ಸಾಲಗಳು',
        subsidy: 'ಸಬ್ಸಿಡಿಗಳು'
      },
      eligibility: 'ಅರ್ಹತೆ',
      benefits: 'ಪ್ರಯೋಜನಗಳು',
      howToApply: 'ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು',
      applyNow: 'ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
      learnMore: 'ಹೆಚ್ಚು ತಿಳಿಯಿರಿ',
      deadline: 'ಅಂತಿಮ ದಿನಾಂಕ',
      status: 'ಸ್ಥಿತಿ'
    }
  };

  const currentContent = content[language as keyof typeof content];

  const schemes = [
    {
      id: 1,
      name: 'PM-KISAN',
      nameKannada: 'ಪಿಎಂ-ಕಿಸಾನ್',
      category: 'credit',
      icon: '💰',
      amount: '₹6,000/year',
      deadline: '31 Dec 2024',
      status: 'Active',
      description: 'Income support of ₹6,000 per year to all farmer families',
      descriptionKannada: 'ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ಆದಾಯ ಬೆಂಬಲ',
      eligibility: 'All farmer families with cultivable land',
      eligibilityKannada: 'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳು',
      benefits: 'Direct cash transfer of ₹2,000 every 4 months',
      benefitsKannada: 'ಪ್ರತಿ 4 ತಿಂಗಳಿಗೆ ₹2,000 ನೇರ ನಗದು ವರ್ಗಾವಣೆ',
      howToApply: 'Apply online at pmkisan.gov.in or visit nearest Common Service Center',
      howToApplyKannada: 'pmkisan.gov.in ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಅಥವಾ ಹತ್ತಿರದ ಸಾಮಾನ್ಯ ಸೇವಾ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ'
    },
    {
      id: 2,
      name: 'Pradhan Mantri Fasal Bima Yojana',
      nameKannada: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ',
      category: 'insurance',
      icon: '🛡️',
      amount: 'Up to ₹2 lakh',
      deadline: '15 Jan 2025',
      status: 'Active',
      description: 'Crop insurance scheme to protect farmers from crop losses',
      descriptionKannada: 'ಬೆಳೆ ನಷ್ಟದಿಂದ ರೈತರನ್ನು ರಕ್ಷಿಸಲು ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ',
      eligibility: 'All farmers including sharecroppers and tenant farmers',
      eligibilityKannada: 'ಪಾಲುದಾರರು ಮತ್ತು ಬಾಡಿಗೆ ರೈತರು ಸೇರಿದಂತೆ ಎಲ್ಲಾ ರೈತರು',
      benefits: 'Coverage for crop losses due to natural calamities',
      benefitsKannada: 'ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಂದ ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ರಕ್ಷಣೆ',
      howToApply: 'Apply through banks, insurance companies, or online portal',
      howToApplyKannada: 'ಬ್ಯಾಂಕ್‌ಗಳು, ವಿಮಾ ಕಂಪನಿಗಳು ಅಥವಾ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ'
    },
    {
      id: 3,
      name: 'Soil Health Card Scheme',
      nameKannada: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ',
      category: 'seeds',
      icon: '🌱',
      amount: 'Free',
      deadline: 'Ongoing',
      status: 'Active',
      description: 'Free soil testing and nutrient recommendations',
      descriptionKannada: 'ಉಚಿತ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಮತ್ತು ಪೋಷಕಾಂಶ ಶಿಫಾರಸುಗಳು',
      eligibility: 'All farmers with agricultural land',
      eligibilityKannada: 'ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತರು',
      benefits: 'Soil health card with fertilizer recommendations',
      benefitsKannada: 'ಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳೊಂದಿಗೆ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್',
      howToApply: 'Contact local agriculture department or visit nearest KVK',
      howToApplyKannada: 'ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಹತ್ತಿರದ KVK ಗೆ ಭೇಟಿ ನೀಡಿ'
    },
    {
      id: 4,
      name: 'Pradhan Mantri Krishi Sinchayee Yojana',
      nameKannada: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕೃಷಿ ಸಿಂಚಾಯಿ ಯೋಜನೆ',
      category: 'irrigation',
      icon: '💧',
      amount: 'Up to ₹5 lakh',
      deadline: '30 Mar 2025',
      status: 'Active',
      description: 'Water conservation and precision irrigation support',
      descriptionKannada: 'ನೀರಿನ ಸಂರಕ್ಷಣೆ ಮತ್ತು ನಿಖರ ನೀರಾವರಿ ಬೆಂಬಲ',
      eligibility: 'Individual farmers, groups, and cooperatives',
      eligibilityKannada: 'ವೈಯಕ್ತಿಕ ರೈತರು, ಗುಂಪುಗಳು ಮತ್ತು ಸಹಕಾರಿ ಸಂಘಗಳು',
      benefits: 'Subsidy for drip irrigation and sprinkler systems',
      benefitsKannada: 'ಡ್ರಿಪ್ ಇರಿಗೇಶನ್ ಮತ್ತು ಸ್ಪ್ರಿಂಕ್ಲರ್ ಸಿಸ್ಟಮ್‌ಗಳಿಗೆ ಸಬ್ಸಿಡಿ',
      howToApply: 'Apply through state agriculture department',
      howToApplyKannada: 'ರಾಜ್ಯ ಕೃಷಿ ಇಲಾಖೆಯ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ'
    }
  ];

  const filteredSchemes = selectedCategory === 'all' 
    ? schemes 
    : schemes.filter(scheme => scheme.category === selectedCategory);

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{currentContent.title}</h1>
        <p className="text-gray-600">{currentContent.subtitle}</p>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {Object.entries(currentContent.categories).map(([key, value]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === key
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      {/* Schemes List */}
      <div className="space-y-4">
        {filteredSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-2xl">{scheme.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {language === 'kannada' ? scheme.nameKannada : scheme.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {language === 'kannada' ? scheme.descriptionKannada : scheme.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{scheme.amount}</p>
                  <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    {scheme.status}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">
                    {currentContent.deadline}: {scheme.deadline}
                  </span>
                </div>
                <button
                  onClick={() => setExpandedScheme(expandedScheme === scheme.id.toString() ? null : scheme.id.toString())}
                  className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
                >
                  {currentContent.learnMore}
                  {expandedScheme === scheme.id.toString() ? (
                    <ChevronUp className="ml-1" size={16} />
                  ) : (
                    <ChevronDown className="ml-1" size={16} />
                  )}
                </button>
              </div>
            </div>
            
            {expandedScheme === scheme.id.toString() && (
              <div className="border-t border-gray-100 p-4 bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <CheckCircle className="mr-2 text-green-500" size={16} />
                      {currentContent.eligibility}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'kannada' ? scheme.eligibilityKannada : scheme.eligibility}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <CheckCircle className="mr-2 text-blue-500" size={16} />
                      {currentContent.benefits}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'kannada' ? scheme.benefitsKannada : scheme.benefits}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <CheckCircle className="mr-2 text-purple-500" size={16} />
                      {currentContent.howToApply}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {language === 'kannada' ? scheme.howToApplyKannada : scheme.howToApply}
                    </p>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center">
                    {currentContent.applyNow}
                    <ExternalLink className="ml-2" size={16} />
                  </button>
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                    Download Form
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GovernmentSchemes;