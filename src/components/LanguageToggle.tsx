import React from 'react';
import { Globe } from 'lucide-react';

interface LanguageToggleProps {
  language: 'english' | 'kannada';
  setLanguage: (lang: 'english' | 'kannada') => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, setLanguage }) => {
  return (
    <div className="flex items-center space-x-2">
      <Globe size={20} className="text-green-600" />
      <div className="flex bg-green-100 rounded-lg p-1">
        <button
          onClick={() => setLanguage('english')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
            language === 'english'
              ? 'bg-green-500 text-white shadow-sm'
              : 'text-green-700 hover:text-green-800'
          }`}
        >
          English
        </button>
        <button
          onClick={() => setLanguage('kannada')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
            language === 'kannada'
              ? 'bg-green-500 text-white shadow-sm'
              : 'text-green-700 hover:text-green-800'
          }`}
        >
          ಕನ್ನಡ
        </button>
      </div>
    </div>
  );
};

export default LanguageToggle;