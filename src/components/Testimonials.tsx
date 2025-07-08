import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialsProps {
  language: string;
}

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const content = {
    english: {
      title: 'Farmer Success Stories',
      subtitle: 'See how Project Kisan is helping farmers across India',
      testimonials: [
        {
          name: 'Rajesh Kumar',
          location: 'Hassan, Karnataka',
          crop: 'Rice Farmer',
          quote: 'Project Kisan helped me identify leaf blight in my rice crop early. The AI diagnosis saved my entire harvest!',
          rating: 5,
          savings: '₹45,000 saved'
        },
        {
          name: 'Sunita Devi',
          location: 'Mysore, Karnataka', 
          crop: 'Vegetable Farmer',
          quote: 'The market price feature helps me sell my tomatoes at the best rates. I increased my profit by 30% this season.',
          rating: 5,
          savings: '30% profit increase'
        },
        {
          name: 'Manjunath Gowda',
          location: 'Mandya, Karnataka',
          crop: 'Sugarcane Farmer',
          quote: 'Voice assistant in Kannada made it so easy to get farming advice. No more language barriers!',
          rating: 5,
          savings: 'Time saved daily'
        },
        {
          name: 'Lakshmi Narasimha',
          location: 'Belgaum, Karnataka',
          crop: 'Cotton Farmer',
          quote: 'Government schemes section helped me get irrigation subsidy worth ₹2 lakhs. Amazing support!',
          rating: 5,
          savings: '₹2,00,000 subsidy'
        }
      ]
    },
    kannada: {
      title: 'ರೈತರ ಯಶೋಗಾಥೆಗಳು',
      subtitle: 'ಪ್ರೋಜೆಕ್ಟ್ ಕಿಸಾನ್ ಭಾರತದಾದ್ಯಂತ ರೈತರಿಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತಿದೆ ಎಂಬುದನ್ನು ನೋಡಿ',
      testimonials: [
        {
          name: 'ರಾಜೇಶ್ ಕುಮಾರ್',
          location: 'ಹಾಸನ, ಕರ್ನಾಟಕ',
          crop: 'ಅಕ್ಕಿ ರೈತ',
          quote: 'ಪ್ರೋಜೆಕ್ಟ್ ಕಿಸಾನ್ ನನ್ನ ಅಕ್ಕಿ ಬೆಳೆಯಲ್ಲಿ ಎಲೆ ಬ್ಲೈಟ್ ಅನ್ನು ಬೇಗನೇ ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡಿತು. AI ರೋಗ ಪರೀಕ್ಷೆ ನನ್ನ ಸಂಪೂರ್ಣ ಸುಗ್ಗಿಯನ್ನು ಉಳಿಸಿತು!',
          rating: 5,
          savings: '₹45,000 ಉಳಿತಾಯ'
        },
        {
          name: 'ಸುನೀತಾ ದೇವಿ',
          location: 'ಮೈಸೂರು, ಕರ್ನಾಟಕ',
          crop: 'ತರಕಾರಿ ರೈತ',
          quote: 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ವೈಶಿಷ್ಟ್ಯವು ನನ್ನ ಟೊಮೇಟೊಗಳನ್ನು ಅತ್ಯುತ್ತಮ ದರದಲ್ಲಿ ಮಾರಾಟ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಈ ಋತುವಿನಲ್ಲಿ ನಾನು ನನ್ನ ಲಾಭವನ್ನು 30% ಹೆಚ್ಚಿಸಿದೆ.',
          rating: 5,
          savings: '30% ಲಾಭ ಹೆಚ್ಚಳ'
        },
        {
          name: 'ಮಂಜುನಾಥ್ ಗೌಡ',
          location: 'ಮಂಡ್ಯ, ಕರ್ನಾಟಕ',
          crop: 'ಕಬ್ಬು ರೈತ',
          quote: 'ಕನ್ನಡದಲ್ಲಿ ಧ್ವನಿ ಸಹಾಯಕ ಕೃಷಿ ಸಲಹೆ ಪಡೆಯುವುದನ್ನು ತುಂಬಾ ಸುಲಭಗೊಳಿಸಿತು. ಇನ್ನು ಭಾಷಾ ತಡೆಗೋಡೆಗಳಿಲ್ಲ!',
          rating: 5,
          savings: 'ದೈನಂದಿನ ಸಮಯ ಉಳಿತಾಯ'
        },
        {
          name: 'ಲಕ್ಷ್ಮೀ ನರಸಿಂಹ',
          location: 'ಬೆಳಗಾವಿ, ಕರ್ನಾಟಕ',
          crop: 'ಹತ್ತಿ ರೈತ',
          quote: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ವಿಭಾಗವು ನನಗೆ ₹2 ಲಕ್ಷ ಮೌಲ್ಯದ ನೀರಾವರಿ ಸಬ್ಸಿಡಿ ಪಡೆಯಲು ಸಹಾಯ ಮಾಡಿತು. ಅದ್ಭುತ ಬೆಂಬಲ!',
          rating: 5,
          savings: '₹2,00,000 ಸಬ್ಸಿಡಿ'
        }
      ]
    }
  };

  const currentContent = content[language as keyof typeof content] || content.english;

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % currentContent.testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + currentContent.testimonials.length) % currentContent.testimonials.length);
  };

  const testimonial = currentContent.testimonials[currentTestimonial];

  const generateAvatar = (name: string) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-red-500'];
    const colorIndex = name.length % colors.length;
    return { initials, color: colors[colorIndex] };
  };

  const avatar = generateAvatar(testimonial.name);

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <Quote className="mr-2 text-green-500" size={20} />
            {currentContent.title}
          </h3>
          <p className="text-sm text-gray-600">{currentContent.subtitle}</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={prevTestimonial}
            className="p-2 bg-white rounded-full shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft size={16} className="text-gray-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="p-2 bg-white rounded-full shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <ChevronRight size={16} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className={`w-16 h-16 rounded-full ${avatar.color} flex items-center justify-center text-white font-bold text-lg border-2 border-green-200`}>
              {avatar.initials}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
                <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1">
                  {testimonial.crop}
                </span>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium text-green-600">{testimonial.savings}</span>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500 relative">
              <Quote className="absolute top-2 left-2 text-green-300" size={20} />
              <p className="text-gray-700 italic pl-6">{testimonial.quote}</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-4 space-x-2">
          {currentContent.testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentTestimonial ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;