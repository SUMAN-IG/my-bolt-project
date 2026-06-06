import React, { useState } from 'react';
import {
  Navigation,
  Dashboard,
  CropDiagnosis,
  MarketPrices,
  GovernmentSchemes,
  VoiceAssistant,
  QueryForm,
  LanguageToggle
} from './components';

type Language = 'english' | 'kannada';
type TabKey = 'dashboard' | 'diagnosis' | 'market' | 'schemes' | 'voice' | 'query';

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');
  const [language, setLanguage] = useState<Language>('english');
  const [farmerName] = useState('');
  const tabLabels: Record<Language, Record<TabKey, { title: string; subtitle: string }>> = {
    english: {
      dashboard: { title: 'Dashboard', subtitle: 'Daily farm overview and quick actions' },
      diagnosis: { title: 'Crop Diagnosis', subtitle: 'Upload photos and detect crop issues early' },
      market: { title: 'Market Prices', subtitle: 'Track mandi rates and trends across regions' },
      schemes: { title: 'Government Schemes', subtitle: 'Find active farmer support programs and benefits' },
      voice: { title: 'Voice Assistant', subtitle: 'Ask farming questions in your local language' },
      query: { title: 'Help Desk', subtitle: 'Share farm queries and get guided support' }
    },
    kannada: {
      dashboard: { title: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', subtitle: 'ದೈನಂದಿನ ಕೃಷಿ ಮಾಹಿತಿ ಮತ್ತು ತ್ವರಿತ ಕಾರ್ಯಗಳು' },
      diagnosis: { title: 'ಬೆಳೆ ರೋಗ ಪರೀಕ್ಷೆ', subtitle: 'ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ ಸಮಸ್ಯೆಯನ್ನು ಬೇಗ ಗುರುತಿಸಿ' },
      market: { title: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು', subtitle: 'ವಿವಿಧ ಮಾರುಕಟ್ಟೆಗಳ ಬೆಲೆ ಮತ್ತು ಪ್ರವೃತ್ತಿ ನೋಡಿ' },
      schemes: { title: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', subtitle: 'ರೈತರಿಗೆ ಲಭ್ಯವಿರುವ ನೆರವು ಯೋಜನೆಗಳನ್ನು ಕಂಡುಹಿಡಿಯಿರಿ' },
      voice: { title: 'ಧ್ವನಿ ಸಹಾಯಕ', subtitle: 'ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ' },
      query: { title: 'ಸಹಾಯ ಕೇಂದ್ರ', subtitle: 'ಪ್ರಶ್ನೆ ಕಳುಹಿಸಿ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ' }
    }
  };
  const languageContent = tabLabels[language] ?? tabLabels.english;
  const currentTabContent = languageContent[activeTab] ?? languageContent.dashboard;

  const renderActiveComponent = () => {
    try {
      switch (activeTab) {
        case 'dashboard':
          return <Dashboard language={language} farmerName={farmerName} />;
        case 'diagnosis':
          return <CropDiagnosis language={language} />;
        case 'market':
          return <MarketPrices language={language} />;
        case 'schemes':
          return <GovernmentSchemes language={language} />;
        case 'voice':
          return <VoiceAssistant language={language} />;
        case 'query':
          return <QueryForm language={language} />;
        default:
          return <Dashboard language={language} farmerName={farmerName} />;
      }
    } catch (error) {
      console.error('Component render error:', error);
      return (
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
          <h2 className="text-red-800 font-semibold">Something went wrong</h2>
          <p className="text-red-600">Please refresh the page or try again.</p>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50">
      <div className="max-w-7xl mx-auto">
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-green-100 shadow-sm">
          <div className="px-4 py-4 md:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">🌱</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-green-800">Project Kisan</h1>
                <p className="text-sm md:text-base text-green-700">
                  {language === 'english' ? 'Smart guidance for better farming decisions' : 'ಉತ್ತಮ ಕೃಷಿ ನಿರ್ಧಾರಗಳಿಗೆ ಸ್ಮಾರ್ಟ್ ಮಾರ್ಗದರ್ಶನ'}
                </p>
              </div>
            </div>
            <LanguageToggle language={language} setLanguage={setLanguage} />
          </div>
        </header>

        <main className="px-4 py-6 md:px-6 pb-28">
          <section className="bg-white rounded-2xl border border-green-100 p-5 shadow-sm mb-6">
            <h2 className="text-lg md:text-xl font-bold text-gray-800">{currentTabContent.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{currentTabContent.subtitle}</p>
          </section>
          <section className="bg-white/60 rounded-2xl p-1">
            {renderActiveComponent()}
          </section>
        </main>

        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} language={language} />
      </div>
    </div>
  );
}

export default App;