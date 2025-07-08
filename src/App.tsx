import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import CropDiagnosis from './components/CropDiagnosis';
import MarketPrices from './components/MarketPrices';
import GovernmentSchemes from './components/GovernmentSchemes';
import VoiceAssistant from './components/VoiceAssistant';
import QueryForm from './components/QueryForm';
import LanguageToggle from './components/LanguageToggle';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [language, setLanguage] = useState('english');
  const [farmerName] = useState('');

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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      <div className="max-w-7xl mx-auto">
        <header className="bg-white shadow-sm border-b border-green-100">
          <div className="px-4 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">🌱</span>
              </div>
              <h1 className="text-2xl font-bold text-green-800">Project Kisan</h1>
            </div>
            <LanguageToggle language={language} setLanguage={setLanguage} />
          </div>
        </header>

        <main className="px-4 py-6">
          {renderActiveComponent()}
        </main>

        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} language={language} />
      </div>
    </div>
  );
}

export default App;