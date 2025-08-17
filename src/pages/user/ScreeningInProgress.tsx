import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, PlayCircle, CheckCircle } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';
import { useAuth } from '../../contexts/AuthContext';

const ScreeningInProgress = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [videoPlayed, setVideoPlayed] = useState(false);
  const { user } = useAuth();
  const totalSteps = 3;

  useEffect(() => {
    if (currentStep < totalSteps) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  const handleFinish = () => {
    navigate('/results/1');
  };

  const handlePlayVideo = () => {
    setVideoPlayed(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Welcome to our fun adventure!</h1>
            <p className="mt-2 text-lg text-gray-600">
              Let's watch a fun video together, {user?.childName || 'little one'}!
            </p>
          </div>
          
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Screening in Progress...</h2>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-600 bg-primary-100">
                    Step {currentStep} of {totalSteps}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-primary-600">
                    {Math.round((currentStep / totalSteps) * 100)}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-primary-100">
                <div 
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }} 
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-500 transition-all duration-500"
                ></div>
              </div>
            </div>
          </div>
          
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Watch this fun video with your child</h2>
            <div className="relative rounded-lg overflow-hidden bg-gray-900 aspect-video">
              {!videoPlayed ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <button 
                    onClick={handlePlayVideo}
                    className="text-white hover:text-primary-300 transition-colors"
                    aria-label="Play video"
                  >
                    <PlayCircle className="h-20 w-20" />
                  </button>
                </div>
              ) : (
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/Scrq15ikvmw?autoplay=1"
                  title="Screening Video"
                  frameBorder="0"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              )}
            </div>
            
            {videoPlayed && (
              <div className="mt-4 flex items-center text-green-600">
                <CheckCircle className="h-5 w-5 mr-2" />
                <span>Video is playing</span>
              </div>
            )}
          </div>
          
          <div className="card mb-8 bg-gradient-to-r from-blue-50 to-purple-50">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">During the video:</h2>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="flex-shrink-0 h-5 w-5 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-2">1</span>
                <span>Make sure your child can see the screen clearly</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-5 w-5 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-2">2</span>
                <span>Let them watch naturally without too much guidance</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 h-5 w-5 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-2">3</span>
                <span>Stay nearby to provide comfort if needed</span>
              </li>
            </ul>
          </div>
          
          <div className="text-center">
            <button
              onClick={handleFinish}
              className="btn btn-secondary text-lg px-8 py-4"
            >
              <Play className="mr-2 h-5 w-5" />
              Submit
            </button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ScreeningInProgress;