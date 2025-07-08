import React, { useState } from 'react';
import { Mic, MicOff, Volume2, MessageSquare, Play, Pause } from 'lucide-react';

interface VoiceAssistantProps {
  language: string;
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ language }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const content = {
    english: {
      title: 'Voice Assistant',
      subtitle: 'Ask questions about farming using your voice',
      startListening: 'Start Listening',
      stopListening: 'Stop Listening',
      processing: 'Processing your question...',
      askQuestion: 'Ask a question about farming',
      voiceInstructions: 'Tap the microphone and speak your question in English or Kannada',
      transcript: 'What you said:',
      response: 'Assistant Response:',
      tryAgain: 'Try Again',
      clearChat: 'Clear Chat',
      examples: 'Example Questions',
      playResponse: 'Play Response',
      pauseResponse: 'Pause Response'
    },
    kannada: {
      title: 'ಧ್ವನಿ ಸಹಾಯಕ',
      subtitle: 'ನಿಮ್ಮ ಧ್ವನಿ ಬಳಸಿ ಕೃಷಿ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ',
      startListening: 'ಆಲಿಸಲು ಪ್ರಾರಂಭಿಸಿ',
      stopListening: 'ಆಲಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      processing: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...',
      askQuestion: 'ಕೃಷಿ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ',
      voiceInstructions: 'ಮೈಕ್ರೋಫೋನ್ ಅನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಅಥವಾ ಕನ್ನಡದಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಮಾತನಾಡಿ',
      transcript: 'ನೀವು ಹೇಳಿದ್ದು:',
      response: 'ಸಹಾಯಕ ಪ್ರತಿಕ್ರಿಯೆ:',
      tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
      clearChat: 'ಚಾಟ್ ಅನ್ನು ಸಾಫ್ ಮಾಡಿ',
      examples: 'ಉದಾಹರಣೆ ಪ್ರಶ್ನೆಗಳು',
      playResponse: 'ಪ್ರತಿಕ್ರಿಯೆ ಪ್ಲೇ ಮಾಡಿ',
      pauseResponse: 'ಪ್ರತಿಕ್ರಿಯೆ ವಿರಾಮ'
    }
  };

  const currentContent = content[language as keyof typeof content];

  const exampleQuestions = [
    {
      english: "What's the best time to plant tomatoes?",
      kannada: "ಟೊಮೇಟೊ ಬೆಳೆಯಲು ಉತ್ತಮ ಸಮಯ ಯಾವುದು?"
    },
    {
      english: "How to protect crops from pests?",
      kannada: "ಕೀಟಗಳಿಂದ ಬೆಳೆಗಳನ್ನು ಹೇಗೆ ರಕ್ಷಿಸುವುದು?"
    },
    {
      english: "What are the symptoms of leaf blight?",
      kannada: "ಎಲೆ ಬ್ಲೈಟ್ ನ ಲಕ್ಷಣಗಳು ಯಾವುವು?"
    },
    {
      english: "How much water does rice need?",
      kannada: "ಅಕ್ಕಿಗೆ ಎಷ್ಟು ನೀರು ಬೇಕಾಗುತ್ತದೆ?"
    }
  ];

  const handleStartListening = () => {
    setIsListening(true);
    setTranscript('');
    setResponse('');
    
    // Simulate speech recognition
    setTimeout(() => {
      setTranscript("What's the best fertilizer for tomato plants?");
      setIsListening(false);
      setIsProcessing(true);
      
      // Simulate AI processing
      setTimeout(() => {
        setResponse("For tomato plants, I recommend using a balanced fertilizer with NPK ratio of 10-10-10 during the growing season. Apply compost or well-rotted manure before planting. During flowering, switch to a low-nitrogen, high-phosphorus fertilizer to encourage fruit development. Water-soluble fertilizers work well for container growing.");
        setIsProcessing(false);
      }, 2000);
    }, 3000);
  };

  const handleStopListening = () => {
    setIsListening(false);
  };

  const handleClearChat = () => {
    setTranscript('');
    setResponse('');
    setIsProcessing(false);
  };

  const handleExampleQuestion = (question: string) => {
    setTranscript(question);
    setIsProcessing(true);
    
    setTimeout(() => {
      setResponse("This is a sample response to your question. In a real implementation, this would be connected to an AI service that provides accurate farming advice based on your specific question and location.");
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{currentContent.title}</h1>
        <p className="text-gray-600">{currentContent.subtitle}</p>
      </div>

      {/* Voice Controls */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-green-100">
        <div className="text-center">
          <div className="mb-6">
            <button
              onClick={isListening ? handleStopListening : handleStartListening}
              className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                isListening 
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                  : 'bg-green-500 hover:bg-green-600'
              }`}
            >
              {isListening ? (
                <MicOff className="text-white" size={32} />
              ) : (
                <Mic className="text-white" size={32} />
              )}
            </button>
          </div>
          
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {isListening ? currentContent.stopListening : currentContent.startListening}
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            {currentContent.voiceInstructions}
          </p>
          
          {isListening && (
            <div className="flex justify-center space-x-1">
              <div className="w-2 h-8 bg-green-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-6 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-10 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
              <div className="w-2 h-4 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
              <div className="w-2 h-8 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
            </div>
          )}
        </div>
      </div>

      {/* Processing */}
      {isProcessing && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-orange-100">
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
              <MessageSquare className="text-orange-600" size={24} />
            </div>
            <p className="text-gray-600">{currentContent.processing}</p>
          </div>
        </div>
      )}

      {/* Transcript */}
      {transcript && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-blue-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <Mic className="mr-2 text-blue-600" size={20} />
            {currentContent.transcript}
          </h3>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-gray-700">{transcript}</p>
          </div>
        </div>
      )}

      {/* Response */}
      {response && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-green-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center">
              <MessageSquare className="mr-2 text-green-600" size={20} />
              {currentContent.response}
            </h3>
            <button className="text-green-600 hover:text-green-800 transition-colors">
              <Volume2 size={20} />
            </button>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-gray-700">{response}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {(transcript || response) && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <div className="flex space-x-3">
            <button
              onClick={handleStartListening}
              className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              {currentContent.tryAgain}
            </button>
            <button
              onClick={handleClearChat}
              className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              {currentContent.clearChat}
            </button>
          </div>
        </div>
      )}

      {/* Example Questions */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{currentContent.examples}</h3>
        <div className="space-y-3">
          {exampleQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => handleExampleQuestion(language === 'kannada' ? question.kannada : question.english)}
              className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <p className="text-gray-700">
                {language === 'kannada' ? question.kannada : question.english}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;