import React from 'react';
import { Home, Camera, TrendingUp, Building, Mic, MessageSquare } from 'lucide-react';

interface NavigationProps {
  activeTab: 'dashboard' | 'diagnosis' | 'market' | 'schemes' | 'voice' | 'query';
  setActiveTab: (tab: 'dashboard' | 'diagnosis' | 'market' | 'schemes' | 'voice' | 'query') => void;
  language: 'english' | 'kannada';
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab, language }) => {
  const navItems: Array<{
    id: NavigationProps['activeTab'];
    icon: React.ComponentType<{ size?: number; className?: string }>;
    label: { english: string; kannada: string };
  }> = [
    { id: 'dashboard', icon: Home, label: { english: 'Home', kannada: 'ಮುಖ್ಯ' } },
    { id: 'diagnosis', icon: Camera, label: { english: 'Diagnose', kannada: 'ರೋಗ ಪರೀಕ್ಷೆ' } },
    { id: 'market', icon: TrendingUp, label: { english: 'Market', kannada: 'ಮಾರುಕಟ್ಟೆ' } },
    { id: 'schemes', icon: Building, label: { english: 'Schemes', kannada: 'ಯೋಜನೆಗಳು' } },
    { id: 'voice', icon: Mic, label: { english: 'Voice', kannada: 'ಧ್ವನಿ' } },
    { id: 'query', icon: MessageSquare, label: { english: 'Query', kannada: 'ಪ್ರಶ್ನೆ' } }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-100 px-4 py-2 shadow-lg">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-around items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-green-500 text-white transform scale-105' 
                    : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                }`}
              >
                <Icon size={20} className="mb-1" />
                <span className="text-xs font-medium">
                  {item.label[language]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;