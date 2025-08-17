import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Loader2, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Footer from '../../components/user/Footer';

const RegisterPage = () => {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();
  
  // Parent information
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+91 ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Child information
  const [childName, setChildName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('');
  
  // Additional information
  const [concerns, setConcerns] = useState('');
  
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [registrationComplete, setRegistrationComplete] = useState(false);

  // Calculate age from date of birth
  const calculateAge = (dob: string) => {
    if (!dob) return '';
    
    const birthDate = new Date(dob);
    const today = new Date();
    
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return `${age} years`;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      // Validate parent information
      if (!parentName || !email || !phoneNumber || !password || !confirmPassword) {
        setError('Please fill in all fields.');
        return;
      }
      
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      
      if (!phoneNumber.startsWith('+91 ')) {
        setError('Phone number must start with +91 (Indian format).');
        return;
      }
      
      setError('');
      setCurrentStep(2);
    } else if (currentStep === 2) {
      // Validate child information
      if (!childName || !dateOfBirth || !gender) {
        setError('Please fill in all required fields.');
        return;
      }
      
      setError('');
      setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(currentStep - 1);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // Format the data for registration
      const userData = {
        parentName,
        email,
        phoneNumber,
        password,
        childInfo: {
          name: childName,
          dateOfBirth,
          gender,
        },
        additionalInfo: {
          concerns,
        }
      };

      await register(userData);
      setRegistrationComplete(true);
      
      // Redirect to login page after 2 seconds
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError('Registration failed. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white">
      <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-lg">
          {registrationComplete ? (
            <div className="text-center py-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
              <h2 className="mt-4 text-2xl font-bold text-gray-800">Registered successfully :)</h2>
              <p className="mt-2 text-gray-600">Redirecting to login page...</p>
            </div>
          ) : (
            <>
              <div className="text-center">
                <div className="flex justify-center">
                  <Star className="h-12 w-12 text-primary-500" />
                </div>
                <h1 className="mt-2 text-3xl font-extrabold text-primary-700">TheraSync</h1>
                <h2 className="mt-1 text-lg font-medium text-gray-600">Create your account</h2>
              </div>
              
              {/* Progress indicator */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${currentStep >= 1 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      1
                    </div>
                    <span className="text-xs mt-1">Parent Info</span>
                  </div>
                  <div className={`h-1 flex-1 mx-2 ${currentStep >= 2 ? 'bg-primary-500' : 'bg-gray-200'}`}></div>
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${currentStep >= 2 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      2
                    </div>
                    <span className="text-xs mt-1">Child Info</span>
                  </div>
                  <div className={`h-1 flex-1 mx-2 ${currentStep >= 3 ? 'bg-primary-500' : 'bg-gray-200'}`}></div>
                  <div className="flex flex-col items-center">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${currentStep >= 3 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      3
                    </div>
                    <span className="text-xs mt-1">Additional</span>
                  </div>
                </div>
              </div>
              
              {error && (
                <div className="rounded-md bg-red-50 p-4 mt-4">
                  <div className="flex">
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">{error}</h3>
                    </div>
                  </div>
                </div>
              )}
              
              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                {/* Step 1: Parent Information */}
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-800">Parent Information</h3>
                    
                    <div>
                      <label htmlFor="parentName" className="block text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        required
                        className="input mt-1"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="input mt-1"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
                        Phone Number (Indian format)
                      </label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        required
                        className="input mt-1"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                      </label>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        className="input mt-1"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                        Confirm Password
                      </label>
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        required
                        className="input mt-1"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>
                )}
                
                {/* Step 2: Child Information */}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-800">Child Information</h3>
                    
                    <div>
                      <label htmlFor="childName" className="block text-sm font-medium text-gray-700">
                        Child's Name
                      </label>
                      <input
                        id="childName"
                        name="childName"
                        type="text"
                        required
                        className="input mt-1"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                        Date of Birth (DD/MM/YYYY)
                      </label>
                      <input
                        id="dateOfBirth"
                        name="dateOfBirth"
                        type="date"
                        required
                        className="input mt-1"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                      />
                    </div>
                    
                    {dateOfBirth && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Age
                        </label>
                        <p className="input mt-1 bg-gray-50">
                          {calculateAge(dateOfBirth)}
                        </p>
                      </div>
                    )}
                    
                    <div>
                      <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                        Gender
                      </label>
                      <select
                        id="gender"
                        name="gender"
                        required
                        className="input mt-1"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                )}
                
                {/* Step 3: Additional Information */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium text-gray-800">Additional Information</h3>
                    
                    <div>
                      <label htmlFor="concerns" className="block text-sm font-medium text-gray-700">
                        Specific Concerns (Optional)
                      </label>
                      <textarea
                        id="concerns"
                        name="concerns"
                        rows={3}
                        className="input mt-1"
                        placeholder="Please share any specific concerns or observations about your child's development that led you to seek screening."
                        value={concerns}
                        onChange={(e) => setConcerns(e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="btn btn-outline"
                    >
                      Back
                    </button>
                  )}
                  
                  {currentStep < 3 && (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="btn btn-primary"
                    >
                      Next
                    </button>
                  )}
                  
                  {currentStep === 3 && (
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn btn-secondary"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                          Registering...
                        </>
                      ) : 'Complete Registration'}
                    </button>
                  )}
                </div>
              </form>
              
              <div className="text-center mt-4">
                <p className="text-sm text-gray-600">
                  Already have an account?{' '}
                  <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
                    Sign in
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default RegisterPage;