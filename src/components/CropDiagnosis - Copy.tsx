import React, { useState } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface CropDiagnosisProps {
  language: string;
}

const CropDiagnosis: React.FC<CropDiagnosisProps> = ({ language }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<any>(null);

  const content = {
    english: {
      title: 'Crop Disease Diagnosis',
      subtitle: 'Upload or take a photo of your crop to get instant AI-powered diagnosis',
      uploadBtn: 'Upload Image',
      cameraBtn: 'Take Photo',
      analyzing: 'Analyzing your crop...',
      resultsTitle: 'Diagnosis Results',
      disease: 'Disease Detected',
      cause: 'Possible Cause',
      remedy: 'Recommended Treatment',
      confidence: 'Confidence Level',
      tryAgain: 'Try Another Image'
    },
    kannada: {
      title: 'ಬೆಳೆ ರೋಗ ಪರೀಕ್ಷೆ',
      subtitle: 'ತಕ್ಷಣದ AI ಶಕ್ತಿಯ ರೋಗ ಪರೀಕ್ಷೆಗಾಗಿ ನಿಮ್ಮ ಬೆಳೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ತೆಗೆಯಿರಿ',
      uploadBtn: 'ಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      cameraBtn: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
      analyzing: 'ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
      resultsTitle: 'ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶಗಳು',
      disease: 'ಪತ್ತೆಯಾದ ರೋಗ',
      cause: 'ಸಂಭಾವ್ಯ ಕಾರಣ',
      remedy: 'ಶಿಫಾರಸು ಮಾಡಲಾದ ಚಿಕಿತ್ಸೆ',
      confidence: 'ವಿಶ್ವಾಸಾರ್ಹತೆಯ ಮಟ್ಟ',
      tryAgain: 'ಇನ್ನೊಂದು ಚಿತ್ರ ಪ್ರಯತ್ನಿಸಿ'
    }
  };

  const currentContent = content[language as keyof typeof content] || content.english;

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        simulateAnalysis();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setDiagnosis(null);
    
    setTimeout(() => {
      setIsAnalyzing(false);
      setDiagnosis({
        disease: 'Leaf Blight',
        cause: 'Fungal infection due to high humidity',
        remedy: 'Apply copper-based fungicide spray every 7-10 days',
        confidence: 92
      });
    }, 3000);
  };

  return (
    <div className="pb-20">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">{currentContent.title}</h1>
        <p className="text-gray-600">{currentContent.subtitle}</p>
      </div>

      <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-green-100">
        <div className="text-center">
          {!selectedImage ? (
            <div className="border-2 border-dashed border-green-300 rounded-xl p-8 mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="text-green-600" size={32} />
              </div>
              <p className="text-gray-600 mb-4">No image selected</p>
              <div className="space-y-3">
                <label className="bg-green-500 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-green-600 transition-colors inline-block">
                  <Upload className="inline mr-2" size={20} />
                  {currentContent.uploadBtn}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                    name="image-upload"
                  />
                </label>
                <button 
                  type="button"
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors block mx-auto"
                >
                  <Camera className="inline mr-2" size={20} />
                  {currentContent.cameraBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-4">
              <img
                src={selectedImage}
                alt="Uploaded crop"
                className="max-w-full h-64 object-cover rounded-xl mx-auto"
              />
            </div>
          )}
        </div>
      </div>

      {isAnalyzing && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-orange-100">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Clock className="text-orange-600" size={32} />
            </div>
            <p className="text-gray-600 text-lg">{currentContent.analyzing}</p>
            <div className="mt-4 bg-gray-200 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>
      )}

      {diagnosis && !isAnalyzing && (
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-green-100">
          <div className="flex items-center mb-4">
            <CheckCircle className="text-green-500 mr-2" size={24} />
            <h3 className="text-lg font-semibold text-gray-800">{currentContent.resultsTitle}</h3>
          </div>
          
          <div className="space-y-4">
            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <h4 className="font-semibold text-red-800 mb-2 flex items-center">
                <AlertCircle className="mr-2" size={20} />
                {currentContent.disease}
              </h4>
              <p className="text-red-700">{diagnosis.disease}</p>
            </div>
            
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <h4 className="font-semibold text-orange-800 mb-2">{currentContent.cause}</h4>
              <p className="text-orange-700">{diagnosis.cause}</p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-800 mb-2">{currentContent.remedy}</h4>
              <p className="text-green-700">{diagnosis.remedy}</p>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">{currentContent.confidence}</h4>
              <div className="flex items-center">
                <div className="bg-blue-200 rounded-full h-2 flex-1 mr-3">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${diagnosis.confidence}%` }}
                  ></div>
                </div>
                <span className="text-blue-700 font-semibold">{diagnosis.confidence}%</span>
              </div>
            </div>
          </div>
          
          <button
            type="button"
            onClick={() => {
              setSelectedImage(null);
              setDiagnosis(null);
            }}
            className="mt-4 w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            {currentContent.tryAgain}
          </button>
        </div>
      )}
    </div>
  );
};

export default CropDiagnosis;