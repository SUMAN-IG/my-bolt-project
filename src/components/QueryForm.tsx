import React, { useState } from 'react';
import { Send, User, Phone, Crop, MessageSquare, CheckCircle, Mic } from 'lucide-react';

interface QueryFormProps {
  language: string;
}

const QueryForm: React.FC<QueryFormProps> = ({ language }) => {
  const [formData, setFormData] = useState({
    farmerName: '',
    phone: '',
    cropType: '',
    query: '',
    queryType: 'text'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const content = {
    english: {
      title: 'Submit Your Query',
      subtitle: 'Get expert advice from agricultural specialists',
      farmerName: 'Farmer Name',
      phone: 'Phone Number',
      cropType: 'Crop Type',
      query: 'Your Question',
      queryType: 'Query Type',
      textQuery: 'Text Query',
      voiceQuery: 'Voice Query',
      submitBtn: 'Submit Query',
      submitting: 'Submitting...',
      successTitle: 'Query Submitted Successfully!',
      successMessage: 'Our agricultural experts will review your query and respond within 24 hours.',
      submitAnother: 'Submit Another Query',
      requiredField: 'This field is required',
      phonePlaceholder: 'Enter 10-digit phone number',
      cropPlaceholder: 'e.g., Rice, Wheat, Tomato',
      queryPlaceholder: 'Describe your farming question or problem in detail...',
      voiceInstructions: 'Click the microphone to record your question'
    },
    kannada: {
      title: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸಲ್ಲಿಸಿ',
      subtitle: 'ಕೃಷಿ ತಜ್ಞರಿಂದ ಪರಿಣಿತ ಸಲಹೆ ಪಡೆಯಿರಿ',
      farmerName: 'ರೈತರ ಹೆಸರು',
      phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      cropType: 'ಬೆಳೆಯ ಪ್ರಕಾರ',
      query: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ',
      queryType: 'ಪ್ರಶ್ನೆಯ ಪ್ರಕಾರ',
      textQuery: 'ಪಠ್ಯ ಪ್ರಶ್ನೆ',
      voiceQuery: 'ಧ್ವನಿ ಪ್ರಶ್ನೆ',
      submitBtn: 'ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ',
      submitting: 'ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...',
      successTitle: 'ಪ್ರಶ್ನೆ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ!',
      successMessage: 'ನಮ್ಮ ಕೃಷಿ ತಜ್ಞರು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ 24 ಗಂಟೆಗಳಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಾರೆ.',
      submitAnother: 'ಇನ್ನೊಂದು ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ',
      requiredField: 'ಈ ಕ್ಷೇತ್ರವು ಅಗತ್ಯವಿದೆ',
      phonePlaceholder: '10-ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
      cropPlaceholder: 'ಉದಾ: ಅಕ್ಕಿ, ಗೋಧಿ, ಟೊಮೇಟೊ',
      queryPlaceholder: 'ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆ ಅಥವಾ ಸಮಸ್ಯೆಯನ್ನು ವಿವರವಾಗಿ ವಿವರಿಸಿ...',
      voiceInstructions: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಲು ಮೈಕ್ರೋಫೋನ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ'
    }
  };

  const currentContent = content[language as keyof typeof content] || content.english;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      setTimeout(() => {
        setFormData({
          farmerName: '',
          phone: '',
          cropType: '',
          query: '',
          queryType: 'text'
        });
      }, 2000);
    }, 2000);
  };

  const handleVoiceRecording = () => {
    setFormData(prev => ({
      ...prev,
      query: 'My tomato plants are showing yellow leaves and the fruits are getting spots. What could be the problem and how can I treat it?'
    }));
  };

  if (submitted) {
    return (
      <div className="pb-20">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">{currentContent.successTitle}</h2>
          <p className="text-gray-600 mb-6">{currentContent.successMessage}</p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            {currentContent.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{currentContent.title}</h1>
        <p className="text-gray-600">{currentContent.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label htmlFor="farmerName" className="block text-sm font-medium text-gray-700 mb-2">
            <User className="inline mr-2" size={16} />
            {currentContent.farmerName} *
          </label>
          <input
            type="text"
            id="farmerName"
            name="farmerName"
            value={formData.farmerName}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={currentContent.farmerName}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            <Phone className="inline mr-2" size={16} />
            {currentContent.phone} *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            pattern="[0-9]{10}"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={currentContent.phonePlaceholder}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label htmlFor="cropType" className="block text-sm font-medium text-gray-700 mb-2">
            <Crop className="inline mr-2" size={16} />
            {currentContent.cropType} *
          </label>
          <input
            type="text"
            id="cropType"
            name="cropType"
            value={formData.cropType}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder={currentContent.cropPlaceholder}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MessageSquare className="inline mr-2" size={16} />
            {currentContent.queryType}
          </label>
          <div className="flex space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="queryType"
                value="text"
                checked={formData.queryType === 'text'}
                onChange={handleInputChange}
                className="mr-2"
              />
              {currentContent.textQuery}
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="queryType"
                value="voice"
                checked={formData.queryType === 'voice'}
                onChange={handleInputChange}
                className="mr-2"
              />
              {currentContent.voiceQuery}
            </label>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-2">
            <MessageSquare className="inline mr-2" size={16} />
            {currentContent.query} *
          </label>
          
          {formData.queryType === 'text' ? (
            <textarea
              id="query"
              name="query"
              value={formData.query}
              onChange={handleInputChange}
              required
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder={currentContent.queryPlaceholder}
            />
          ) : (
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={handleVoiceRecording}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center"
                >
                  <Mic className="mr-2" size={16} />
                  Record
                </button>
                <p className="text-sm text-gray-600">{currentContent.voiceInstructions}</p>
              </div>
              {formData.query && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">{formData.query}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 rounded-lg font-medium transition-colors flex items-center justify-center ${
              isSubmitting 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                {currentContent.submitting}
              </>
            ) : (
              <>
                <Send className="mr-2" size={20} />
                {currentContent.submitBtn}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default QueryForm;