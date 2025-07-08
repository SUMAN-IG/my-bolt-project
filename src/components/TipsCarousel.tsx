import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';

interface TipsCarouselProps {
  language: string;
}

const TipsCarousel: React.FC<TipsCarouselProps> = ({ language }) => {
  const [currentTip, setCurrentTip] = useState(0);

  const content = {
    english: {
      title: 'Weekly Tips & Insights',
      tips: [
        {
          icon: '🌱',
          category: 'Planting',
          title: 'Optimal Seed Spacing',
          description: 'Maintain proper spacing between seeds to ensure adequate nutrition and sunlight for each plant.',
          color: 'green'
        },
        {
          icon: '💧',
          category: 'Irrigation',
          title: 'Water Management',
          description: 'Water your crops early morning or late evening to minimize evaporation and maximize absorption.',
          color: 'blue'
        },
        {
          icon: '🌤️',
          category: 'Weather',
          title: 'Monsoon Preparation',
          description: 'Check drainage systems before monsoon season to prevent waterlogging in your fields.',
          color: 'orange'
        },
        {
          icon: '🐛',
          category: 'Pest Control',
          title: 'Natural Pesticides',
          description: 'Use neem oil and soap solution as eco-friendly alternatives to chemical pesticides.',
          color: 'purple'
        },
        {
          icon: '🌾',
          category: 'Harvesting',
          title: 'Perfect Timing',
          description: 'Harvest crops in the early morning when moisture content is optimal for storage.',
          color: 'amber'
        }
      ]
    },
    kannada: {
      title: 'ಸಾಪ್ತಾಹಿಕ ಸಲಹೆಗಳು ಮತ್ತು ಒಳನೋಟಗಳು',
      tips: [
        {
          icon: '🌱',
          category: 'ನೆಟ್ಟಿಗೆ',
          title: 'ಅತ್ಯುತ್ತಮ ಬೀಜದ ಅಂತರ',
          description: 'ಪ್ರತಿ ಸಸ್ಯಕ್ಕೆ ಸಾಕಷ್ಟು ಪೋಷಣೆ ಮತ್ತು ಸೂರ್ಯನ ಬೆಳಕು ಖಚಿತಪಡಿಸಲು ಬೀಜಗಳ ನಡುವೆ ಸೂಕ್ತ ಅಂತರವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಿ.',
          color: 'green'
        },
        {
          icon: '💧',
          category: 'ನೀರಾವರಿ',
          title: 'ನೀರಿನ ನಿರ್ವಹಣೆ',
          description: 'ಆವಿಯಾಗುವಿಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು ಹೀರಿಕೊಳ್ಳುವಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸಲು ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನಿಮ್ಮ ಬೆಳೆಗಳಿಗೆ ನೀರು ಹಾಕಿ.',
          color: 'blue'
        },
        {
          icon: '🌤️',
          category: 'ಹವಾಮಾನ',
          title: 'ಮಾನ್ಸೂನ್ ಸಿದ್ಧತೆ',
          description: 'ನಿಮ್ಮ ಜಮೀನಿನಲ್ಲಿ ನೀರು ಕೂಡುವುದನ್ನು ತಡೆಯಲು ಮಾನ್ಸೂನ್ ಋತುವಿನ ಮೊದಲು ಒಳಚರಂಡಿ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
          color: 'orange'
        },
        {
          icon: '🐛',
          category: 'ಕೀಟ ನಿಯಂತ್ರಣ',
          title: 'ನೈಸರ್ಗಿಕ ಕೀಟನಾಶಕಗಳು',
          description: 'ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕಗಳಿಗೆ ಪರಿಸರ ಸ್ನೇಹಿ ಪರ್ಯಾಯವಾಗಿ ಬೇವಿನ ಎಣ್ಣೆ ಮತ್ತು ಸೋಪ್ ದ್ರಾವಣವನ್ನು ಬಳಸಿ.',
          color: 'purple'
        },
        {
          icon: '🌾',
          category: 'ಸುಗ್ಗಿ',
          title: 'ಪರಿಪೂರ್ಣ ಸಮಯ',
          description: 'ಶೇಖರಣೆಗೆ ತೇವಾಂಶದ ಅಂಶವು ಅತ್ಯುತ್ತಮವಾಗಿರುವ ಬೆಳಿಗ್ಗೆ ಬೆಳೆಗಳನ್ನು ಕೊಯ್ಲು ಮಾಡಿ.',
          color: 'amber'
        }
      ]
    }
  };

  const currentContent = content[language as keyof typeof content] || content.english;

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % currentContent.tips.length);
  };

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + currentContent.tips.length) % currentContent.tips.length);
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      green: 'from-green-50 to-green-100 border-green-200',
      blue: 'from-blue-50 to-blue-100 border-blue-200',
      orange: 'from-orange-50 to-orange-100 border-orange-200',
      purple: 'from-purple-50 to-purple-100 border-purple-200',
      amber: 'from-amber-50 to-amber-100 border-amber-200'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.green;
  };

  useEffect(() => {
    const interval = setInterval(nextTip, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <Lightbulb className="mr-2 text-amber-500" size={20} />
          {currentContent.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={prevTip}
            className="p-2 bg-white rounded-full shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft size={16} className="text-gray-600" />
          </button>
          <button
            onClick={nextTip}
            className="p-2 bg-white rounded-full shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ChevronRight size={16} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentTip * 100}%)` }}
        >
          {currentContent.tips.map((tip, index) => (
            <div key={index} className="w-full flex-shrink-0">
              <div className={`bg-gradient-to-br ${getColorClasses(tip.color)} p-6 rounded-2xl border`}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white bg-opacity-80 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{tip.icon}</span>
                  </div>
                  <div className="flex-1">
                    <span className="inline-block bg-white bg-opacity-60 text-gray-700 text-xs px-2 py-1 rounded-full mb-2">
                      {tip.category}
                    </span>
                    <h4 className="font-semibold text-gray-800 mb-2">{tip.title}</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{tip.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-4 space-x-2">
        {currentContent.tips.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentTip(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentTip ? 'bg-green-500' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TipsCarousel;