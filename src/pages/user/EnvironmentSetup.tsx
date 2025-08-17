import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Mic, Sun, CheckCircle, AlertTriangle, Volume2 } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

const EnvironmentSetup = () => {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null);
  
  const [cameraReady, setCameraReady] = useState(false);
  const [microphoneReady, setMicrophoneReady] = useState(false);
  const [lightingGood, setLightingGood] = useState(false);
  const [noiseLevel, setNoiseLevel] = useState(0);
  const [isTestingMic, setIsTestingMic] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: false 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        setCameraReady(true);
        setStream(mediaStream);
        
        // Check lighting after camera starts
        setTimeout(checkLighting, 1000);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please ensure camera permissions are granted.');
    }
  };

  const checkLighting = () => {
    if (!videoRef.current) return;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    
    ctx.drawImage(videoRef.current, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let brightness = 0;
    for (let i = 0; i < data.length; i += 4) {
      brightness += (data[i] + data[i + 1] + data[i + 2]) / 3;
    }
    brightness = brightness / (data.length / 4);
    
    // Consider lighting good if brightness is between 80-200 (out of 255)
    setLightingGood(brightness > 80 && brightness < 200);
  };

  const testMicrophone = async () => {
    setIsTestingMic(true);
    
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(audioStream);
      
      microphoneRef.current.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      const checkNoise = () => {
        if (!analyserRef.current) return;
        
        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / bufferLength;
        setNoiseLevel(average);
        
        // Consider microphone ready if noise level is reasonable (not too high)
        if (average < 50) {
          setMicrophoneReady(true);
        }
        
        if (isTestingMic) {
          requestAnimationFrame(checkNoise);
        }
      };
      
      checkNoise();
      
      // Stop testing after 3 seconds
      setTimeout(() => {
        setIsTestingMic(false);
        audioStream.getTracks().forEach(track => track.stop());
        if (audioContextRef.current) {
          audioContextRef.current.close();
        }
      }, 3000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      setIsTestingMic(false);
      alert('Unable to access microphone. Please ensure microphone permissions are granted.');
    }
  };

  const allChecksComplete = cameraReady && microphoneReady && lightingGood;

  const handleContinue = () => {
    if (allChecksComplete) {
      navigate('/ai-screening');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Let's Set Up Your Space!</h1>
            <p className="mt-2 text-lg text-gray-600">
              We'll help you create the perfect environment for your child's screening
            </p>
          </div>
          
          {/* Setup Instructions */}
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Setup Checklist</h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Sun className="h-5 w-5 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-800">Find a quiet room</h3>
                  <p className="text-gray-600">Choose a space with minimal background noise and distractions</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Sun className="h-5 w-5 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-800">Face a window for good light</h3>
                  <p className="text-gray-600">Natural light works best - avoid harsh shadows on your child's face</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Sun className="h-5 w-5 text-primary-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-800">Clear toys and distractions</h3>
                  <p className="text-gray-600">Remove toys or objects from the background that might distract your child</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Environment Tests */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Camera Test */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Camera Test</h3>
                {cameraReady ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <Camera className="h-6 w-6 text-gray-400" />
                )}
              </div>
              
              <div className="relative rounded-lg overflow-hidden bg-gray-200 aspect-video mb-4">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />
                {!cameraReady && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 text-white">
                    <div className="text-center p-4">
                      <Camera className="h-8 w-8 mx-auto mb-2" />
                      <p>Camera not started</p>
                    </div>
                  </div>
                )}
              </div>
              
              <button
                onClick={startCamera}
                disabled={cameraReady}
                className="btn btn-primary w-full"
              >
                {cameraReady ? 'Camera Ready!' : 'Start Camera'}
              </button>
              
              {/* Lighting Check */}
              {cameraReady && (
                <div className="mt-4 p-3 rounded-lg border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Lighting Check</span>
                    {lightingGood ? (
                      <div className="flex items-center text-green-600">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        <span className="text-sm">Good</span>
                      </div>
                    ) : (
                      <div className="flex items-center text-yellow-600">
                        <AlertTriangle className="h-4 w-4 mr-1" />
                        <span className="text-sm">Adjust lighting</span>
                      </div>
                    )}
                  </div>
                  {!lightingGood && (
                    <p className="text-xs text-gray-500 mt-1">
                      Try facing a window or turning on more lights
                    </p>
                  )}
                </div>
              )}
            </div>
            
            {/* Microphone Test */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Microphone Test</h3>
                {microphoneReady ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <Mic className="h-6 w-6 text-gray-400" />
                )}
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Background Noise Level</span>
                  <span className="text-sm text-gray-500">{Math.round(noiseLevel)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      noiseLevel < 30 ? 'bg-green-500' : 
                      noiseLevel < 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${Math.min(noiseLevel * 2, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Quiet</span>
                  <span>Loud</span>
                </div>
              </div>
              
              <button
                onClick={testMicrophone}
                disabled={isTestingMic || microphoneReady}
                className="btn btn-primary w-full"
              >
                {isTestingMic ? (
                  <>
                    <Volume2 className="mr-2 h-4 w-4 animate-pulse" />
                    Testing...
                  </>
                ) : microphoneReady ? (
                  'Microphone Ready!'
                ) : (
                  'Test Microphone'
                )}
              </button>
              
              {noiseLevel > 50 && isTestingMic && (
                <div className="mt-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div className="flex items-center text-yellow-800">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">Too noisy</span>
                  </div>
                  <p className="text-xs text-yellow-700 mt-1">
                    Please find a quieter location or reduce background noise
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {/* Continue Button */}
          <div className="text-center">
            <button
              onClick={handleContinue}
              disabled={!allChecksComplete}
              className="btn btn-secondary text-lg px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {allChecksComplete ? 'Continue to Screening' : 'Complete All Checks First'}
            </button>
            
            {!allChecksComplete && (
              <p className="mt-4 text-sm text-gray-500">
                Please complete all environment checks before continuing
              </p>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default EnvironmentSetup;