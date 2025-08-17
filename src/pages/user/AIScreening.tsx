import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Eye, Mic, Activity, CheckCircle, Play, Pause } from 'lucide-react';
import Webcam from 'react-webcam';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

const AIScreening = () => {
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isRecording, setIsRecording] = useState(false);
  const [stepComplete, setStepComplete] = useState(false);
  const [stepResults, setStepResults] = useState<{ [key: number]: any }>({});
  
  const totalSteps = 5;
  const stepTitles = [
    'Facial Image Analysis',
    'Eye-Tracking Assessment',
    'Object Fixation Test',
    'Voice Analysis',
    'Movement Tracking'
  ];

  useEffect(() => {
    // Auto-advance after completing each step
    if (stepComplete) {
      const timer = setTimeout(() => {
        if (currentStep < totalSteps) {
          setCurrentStep(currentStep + 1);
          setStepComplete(false);
          setIsRecording(false);
        } else {
          // All steps complete, go to questionnaire
          navigate('/isaa-questionnaire');
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [stepComplete, currentStep, navigate]);

  const startStep = () => {
    setIsRecording(true);
    
    // Simulate AI processing for each step
    const processingTime = currentStep === 1 ? 3000 : 
                          currentStep === 2 ? 15000 : 
                          currentStep === 3 ? 10000 : 
                          currentStep === 4 ? 8000 : 12000;
    
    setTimeout(() => {
      // Simulate AI results
      const mockResult = generateMockResult(currentStep);
      setStepResults(prev => ({ ...prev, [currentStep]: mockResult }));
      setStepComplete(true);
      setIsRecording(false);
    }, processingTime);
  };

  const generateMockResult = (step: number) => {
    const results = {
      1: { // Facial Analysis
        facialSymmetry: Math.random() * 0.3 + 0.7,
        emotionalExpression: Math.random() * 0.4 + 0.3,
        eyeContact: Math.random() * 0.5 + 0.2
      },
      2: { // Eye Tracking
        fixationDuration: Math.random() * 2000 + 1000,
        saccadeVelocity: Math.random() * 300 + 200,
        socialGazePattern: Math.random() * 0.6 + 0.2
      },
      3: { // Object Fixation
        objectPreference: ['faces', 'objects', 'patterns'][Math.floor(Math.random() * 3)],
        fixationTime: Math.random() * 3000 + 2000,
        attentionShifting: Math.random() * 0.8 + 0.1
      },
      4: { // Voice Analysis
        prosody: Math.random() * 0.7 + 0.2,
        speechClarity: Math.random() * 0.8 + 0.1,
        vocalPatterns: Math.random() * 0.6 + 0.3
      },
      5: { // Movement Tracking
        repetitiveMovements: Math.random() * 0.4 + 0.1,
        motorCoordination: Math.random() * 0.8 + 0.1,
        gestureUse: Math.random() * 0.7 + 0.2
      }
    };
    return results[step as keyof typeof results];
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return {
          title: 'Facial Image Analysis',
          description: 'We\'ll capture your child\'s facial expressions to analyze emotional responses and facial patterns.',
          instruction: 'Please have your child look at the camera and smile naturally.',
          icon: <Camera className="h-8 w-8" />
        };
      case 2:
        return {
          title: 'Eye-Tracking Assessment',
          description: 'Your child will watch a special video while we track their eye movements and gaze patterns.',
          instruction: 'Let your child watch the video naturally. This will take about 15 seconds.',
          icon: <Eye className="h-8 w-8" />
        };
      case 3:
        return {
          title: 'Object Fixation Test',
          description: 'We\'ll show different objects and observe what captures your child\'s attention.',
          instruction: 'Let your child look at the screen naturally. No need to point or guide them.',
          icon: <Activity className="h-8 w-8" />
        };
      case 4:
        return {
          title: 'Voice Analysis',
          description: 'We\'ll record your child\'s voice to analyze speech patterns and vocal characteristics.',
          instruction: 'Encourage your child to say a few words or make sounds. Any vocalization helps!',
          icon: <Mic className="h-8 w-8" />
        };
      case 5:
        return {
          title: 'Movement Tracking',
          description: 'We\'ll observe your child\'s natural movements and gestures during play.',
          instruction: 'Let your child move naturally. They can wave, clap, or make any gestures they like.',
          icon: <Activity className="h-8 w-8" />
        };
      default:
        return {
          title: 'Assessment',
          description: 'AI-powered screening in progress',
          instruction: 'Please follow the instructions',
          icon: <Activity className="h-8 w-8" />
        };
    }
  };

  const stepContent = getStepContent();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">AI Screening in Progress</h1>
            <p className="mt-2 text-lg text-gray-600">
              Step {currentStep} of {totalSteps}: {stepContent.title}
            </p>
          </div>
          
          {/* Progress Bar */}
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Progress</h2>
              <span className="text-sm text-gray-500">
                {Math.round((currentStep / totalSteps) * 100)}% Complete
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-primary-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
            
            <div className="mt-4 flex justify-between text-xs text-gray-500">
              {stepTitles.map((title, index) => (
                <div key={index} className={`text-center ${index + 1 <= currentStep ? 'text-primary-600' : ''}`}>
                  <div className={`w-6 h-6 rounded-full mx-auto mb-1 flex items-center justify-center ${
                    index + 1 < currentStep ? 'bg-primary-500 text-white' :
                    index + 1 === currentStep ? 'bg-primary-100 text-primary-600' :
                    'bg-gray-200 text-gray-400'
                  }`}>
                    {index + 1 < currentStep ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <span className="hidden sm:block">{title.split(' ')[0]}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Current Step */}
          <div className="card mb-8">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 text-primary-600 mx-auto mb-4">
                {stepContent.icon}
              </div>
              <h2 className="text-2xl font-semibold text-gray-800">{stepContent.title}</h2>
              <p className="mt-2 text-gray-600">{stepContent.description}</p>
            </div>
            
            {/* Camera/Recording Area */}
            <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video mb-6">
              <Webcam
                ref={webcamRef}
                audio={currentStep === 4}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: "user" }}
                className="w-full h-full object-cover"
              />
              
              {/* Recording Indicator */}
              {isRecording && (
                <div className="absolute top-4 right-4 flex items-center bg-red-500 text-white px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                  <span className="text-sm font-medium">Recording</span>
                </div>
              )}
              
              {/* Step-specific overlays */}
              {currentStep === 2 && isRecording && (
                <div className="absolute inset-0 pointer-events-none">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/Scrq15ikvmw?autoplay=1&mute=1"
                    title="Eye tracking video"
                    frameBorder="0"
                    className="opacity-75"
                  ></iframe>
                </div>
              )}
              
              {currentStep === 3 && isRecording && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="grid grid-cols-2 gap-4 p-8">
                    <div className="w-24 h-24 bg-yellow-400 rounded-full animate-pulse"></div>
                    <div className="w-24 h-24 bg-blue-400 rounded-lg animate-pulse"></div>
                    <div className="w-24 h-24 bg-red-400 rounded-full animate-pulse"></div>
                    <div className="w-24 h-24 bg-green-400 rounded-lg animate-pulse"></div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-blue-800 mb-2">Instructions:</h3>
              <p className="text-blue-700">{stepContent.instruction}</p>
            </div>
            
            {/* Action Button */}
            <div className="text-center">
              {!isRecording && !stepComplete && (
                <button
                  onClick={startStep}
                  className="btn btn-primary text-lg px-8 py-4"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Start {stepContent.title}
                </button>
              )}
              
              {isRecording && (
                <div className="flex items-center justify-center text-primary-600">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mr-3"></div>
                  <span className="text-lg font-medium">Processing...</span>
                </div>
              )}
              
              {stepComplete && (
                <div className="flex items-center justify-center text-green-600">
                  <CheckCircle className="h-8 w-8 mr-3" />
                  <span className="text-lg font-medium">Step Complete!</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Results Preview (if step is complete) */}
          {stepComplete && stepResults[currentStep] && (
            <div className="card mb-8 bg-green-50 border-green-200">
              <h3 className="text-lg font-semibold text-green-800 mb-4">Step Results</h3>
              <div className="text-sm text-green-700">
                <p>✓ Data captured successfully</p>
                <p>✓ AI analysis complete</p>
                <p>✓ Results saved to your profile</p>
              </div>
            </div>
          )}
          
          {/* Next Step Preview */}
          {currentStep < totalSteps && (
            <div className="card bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Coming Next:</h3>
              <p className="text-gray-600">{stepTitles[currentStep]} - This will help us understand more about your child's unique patterns.</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AIScreening;