import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { Camera, Sun, CheckCircle, AlertTriangle } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';
import { useAuth } from '../../contexts/AuthContext';

const StartScreening = () => {
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [photoTaken, setPhotoTaken] = useState(false);
  const [photoData, setPhotoData] = useState<string | null>(null);
  const { user } = useAuth();
  
  const capturePhoto = () => {
    if (webcamRef.current) {
      const photo = webcamRef.current.getScreenshot();
      setPhotoData(photo);
      setPhotoTaken(true);
    }
  };

  const retakePhoto = () => {
    setPhotoData(null);
    setPhotoTaken(false);
  };
  
  const handleStartScreening = () => {
    if (!photoTaken) {
      setErrorMessage('Please take a photo before proceeding.');
      return;
    }
    navigate('/screening-in-progress');
  };
  
  const handleUserMedia = () => {
    setCameraReady(true);
    setErrorMessage('');
  };
  
  const handleUserMediaError = () => {
    setCameraReady(false);
    setErrorMessage('Unable to access camera. Please make sure camera permissions are granted and try again.');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Let's Get Ready!</h1>
            <p className="mt-2 text-lg text-gray-600">
              First, let's take a photo of {user?.childName || 'your child'} before we start the screening.
            </p>
          </div>
          
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Tips for a good photo:</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Camera className="h-5 w-5 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-800">Center your child's face</h3>
                  <p className="text-gray-600">Make sure your child is looking directly at the camera.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Sun className="h-5 w-5 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-800">Good lighting is important</h3>
                  <p className="text-gray-600">Natural light works best. Avoid shadows on the face.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Take a Photo</h2>
            
            {errorMessage && (
              <div className="rounded-md bg-red-50 p-4 mb-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertTriangle className="h-5 w-5 text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">{errorMessage}</h3>
                  </div>
                </div>
              </div>
            )}
            
            <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video">
              {!photoTaken ? (
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{
                    facingMode: "user"
                  }}
                  onUserMedia={handleUserMedia}
                  onUserMediaError={handleUserMediaError}
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={photoData || ''} 
                  alt="Captured photo" 
                  className="w-full h-full object-cover"
                />
              )}
              
              {!cameraReady && !errorMessage && !photoTaken && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 text-white">
                  <div className="text-center p-4">
                    <Camera className="h-8 w-8 mx-auto mb-2" />
                    <p>Accessing camera...</p>
                  </div>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex justify-center">
              {!photoTaken ? (
                <button
                  onClick={capturePhoto}
                  disabled={!cameraReady}
                  className="btn btn-primary"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Take Photo
                </button>
              ) : (
                <div className="space-x-4">
                  <button
                    onClick={retakePhoto}
                    className="btn btn-outline"
                  >
                    Retake Photo
                  </button>
                  <button
                    onClick={handleStartScreening}
                    className="btn btn-primary"
                  >
                    Continue to Screening
                  </button>
                </div>
              )}
            </div>
          </div>
          
          <div className="card mb-8 bg-gradient-to-r from-blue-50 to-purple-50">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">What happens next?</h2>
            <p className="text-gray-600 mb-4">
              After taking the photo, your child will watch a short, engaging video while our system observes their natural responses.
              The entire process takes just a few minutes and is designed to be enjoyable for children.
            </p>
            <p className="text-gray-600">
              You can stay with your child throughout the screening to help them feel comfortable.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default StartScreening;