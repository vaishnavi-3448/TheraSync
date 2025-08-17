import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

// ISAA Questions organized by domains
const isaaQuestions = {
  'Domain 1: Social Relationship and Reciprocity': [
    'Does the child have poor eye contact?',
    'Does the child lack a social smile?',
    'Does the child remain aloof and withdrawn?',
    'Does the child fail to reach out to other people?',
    'Is the child unable to relate to people?',
    'Is the child unable to respond to social or environmental cues?',
    'Does the child engage in solitary and repetitive play activities?',
    'Is the child unable to take turns in social interaction?',
    'Does the child fail to maintain peer relationships?'
  ],
  'Domain 2: Emotional Responsiveness': [
    'Does the child show inappropriate emotional responses (e.g., laughing when scolded)?',
    'Does the child show exaggerated emotions (e.g., excessive fear or anxiety)?',
    'Does the child engage in self-stimulating emotions (e.g., talking to self)?',
    'Does the child lack fear of danger?',
    'Is the child often excited or agitated for no apparent reason?'
  ],
  'Domain 3: Speech, Language and Communication': [
    'Has the child acquired speech and then lost it?',
    'Does the child have difficulty using non-verbal gestures to communicate?',
    'Does the child engage in stereotyped and repetitive use of language?',
    'Does the child engage in echolalic speech (repeats what others say)?',
    'Does the child produce infantile squeals or unusual noises?',
    'Is the child unable to initiate or sustain conversations?',
    'Does the child use jargon or meaningless words?',
    'Does the child reverse pronouns (e.g., says "you" instead of "I")?',
    'Is the child unable to understand the real meaning or intent behind communication?'
  ],
  'Domain 4: Behaviour Patterns': [
    'Does the child engage in stereotyped and repetitive motor mannerisms (e.g., hand flapping)?',
    'Does the child show attachment to inanimate objects (e.g., bottle, string)?',
    'Does the child show hyperactivity or restlessness?',
    'Does the child exhibit aggressive behavior (e.g., hitting, pinching)?',
    'Does the child throw temper tantrums?',
    'Does the child engage in self-injurious behavior (e.g., biting self)?',
    'Does the child insist on sameness and resist change?'
  ],
  'Domain 5: Sensory Aspects': [
    'Is the child unusually sensitive to sensory stimuli (sound, light, touch)?',
    'Does the child stare into space for long periods?',
    'Does the child have difficulty tracking moving objects?',
    'Does the child show unusual vision (e.g., looking at small details or from corners of eyes)?',
    'Is the child insensitive to pain?',
    'Does the child respond unusually to objects (e.g., smelling, tasting, touching)?'
  ],
  'Domain 6: Cognitive Component': [
    'Does the child show inconsistent attention and concentration?',
    'Does the child show delayed response time to instructions?',
    'Does the child have unusual memory (e.g., remembers old events, dates)?',
    'Does the child show savant abilities (e.g., advanced math, music skills)?'
  ]
};

const responseOptions = [
  { label: 'Rarely (Up to 20%)', value: 1 },
  { label: 'Sometimes (21–40%)', value: 2 },
  { label: 'Frequently (41–60%)', value: 3 },
  { label: 'Mostly (61–80%)', value: 4 },
  { label: 'Always (81–100%)', value: 5 }
];

const ISAAQuestionnaire = () => {
  const navigate = useNavigate();
  const domains = Object.keys(isaaQuestions);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [diagnosis, setDiagnosis] = useState('');

  // Get current domain questions
  const currentDomain = domains[currentStep];
  const currentQuestions = isaaQuestions[currentDomain as keyof typeof isaaQuestions];
  
  // Calculate question numbers for current domain
  const getQuestionNumber = (domainIndex: number, questionIndex: number) => {
    let questionNumber = 1;
    for (let i = 0; i < domainIndex; i++) {
      const domain = domains[i];
      questionNumber += isaaQuestions[domain as keyof typeof isaaQuestions].length;
    }
    return questionNumber + questionIndex;
  };

  const handleAnswerChange = (questionIndex: number, value: number) => {
    const globalQuestionIndex = getQuestionNumber(currentStep, questionIndex);
    setAnswers(prev => ({
      ...prev,
      [globalQuestionIndex]: value
    }));
  };

  const isStepComplete = () => {
    for (let i = 0; i < currentQuestions.length; i++) {
      const globalQuestionIndex = getQuestionNumber(currentStep, i);
      if (!answers[globalQuestionIndex]) {
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep < domains.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate results
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateResults = () => {
    const total = Object.values(answers).reduce((sum, score) => sum + score, 0);
    setTotalScore(total);
    
    let diagnosisResult = '';
    if (total < 70) {
      diagnosisResult = 'No Autism';
    } else if (total >= 70 && total <= 106) {
      diagnosisResult = 'Mild Autism';
    } else if (total >= 107 && total <= 153) {
      diagnosisResult = 'Moderate Autism';
    } else {
      diagnosisResult = 'Severe Autism';
    }
    
    setDiagnosis(diagnosisResult);
    setShowResults(true);
  };

  const handleRetakeTest = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResults(false);
    setTotalScore(0);
    setDiagnosis('');
  };

  const getResultColor = (diagnosis: string) => {
    switch (diagnosis) {
      case 'No Autism':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Mild Autism':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Moderate Autism':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Severe Autism':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
          <div className="kid-friendly-container">
            <div className="text-center mb-8">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-800">ISAA Assessment Complete</h1>
              <p className="mt-2 text-lg text-gray-600">
                Thank you for completing the questionnaire
              </p>
            </div>
            
            <div className="card mb-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Assessment Results</h2>
              
              <div className={`p-6 rounded-lg border-2 mb-6 ${getResultColor(diagnosis)}`}>
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">Your child's score is: {totalScore}</h3>
                  <p className="text-lg font-semibold mb-2">This indicates: {diagnosis}</p>
                </div>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-orange-800 mb-2">Important Note</h4>
                <p className="text-orange-700 text-sm">
                  Please note that this is only a screening tool. This assessment provides preliminary insights 
                  and should not be considered a formal diagnosis. We strongly recommend consulting with a 
                  qualified healthcare professional or developmental specialist for a comprehensive evaluation 
                  and formal diagnosis.
                </p>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-blue-800 mb-2">Score Interpretation</h4>
                <div className="text-sm text-blue-700 space-y-1">
                  <p><strong>Score &lt; 70:</strong> No Autism</p>
                  <p><strong>Score 70–106:</strong> Mild Autism</p>
                  <p><strong>Score 107–153:</strong> Moderate Autism</p>
                  <p><strong>Score &gt; 153:</strong> Severe Autism</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleRetakeTest}
                  className="btn btn-outline"
                >
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Retake Test
                </button>
                <button
                  onClick={() => navigate('/therapy-plan')}
                  className="btn btn-primary"
                >
                  View Therapy Plan
                </button>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">ISAA Autism Detection Questionnaire</h1>
            <p className="mt-2 text-lg text-gray-600">
              Indian Scale for Assessment of Autism
            </p>
          </div>
          
          {/* Progress indicator */}
          <div className="card mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Step {currentStep + 1} of {domains.length}
              </h2>
              <span className="text-sm text-gray-500">
                {Math.round(((currentStep + 1) / domains.length) * 100)}% Complete
              </span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / domains.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          {/* Current domain questions */}
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">{currentDomain}</h2>
            
            <div className="space-y-6">
              {currentQuestions.map((question, questionIndex) => {
                const globalQuestionIndex = getQuestionNumber(currentStep, questionIndex);
                return (
                  <div key={questionIndex} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <h3 className="text-base font-medium text-gray-800 mb-4">
                      {globalQuestionIndex}. {question}
                    </h3>
                    
                    <div className="space-y-2">
                      {responseOptions.map((option) => (
                        <label key={option.value} className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name={`question-${globalQuestionIndex}`}
                            value={option.value}
                            checked={answers[globalQuestionIndex] === option.value}
                            onChange={() => handleAnswerChange(questionIndex, option.value)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                          />
                          <span className="ml-3 text-sm text-gray-700">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Navigation buttons */}
          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="mr-2 h-5 w-5" />
              Previous
            </button>
            
            <button
              onClick={handleNext}
              disabled={!isStepComplete()}
              className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {currentStep === domains.length - 1 ? 'Calculate Results' : 'Next'}
              {currentStep !== domains.length - 1 && <ChevronRight className="ml-2 h-5 w-5" />}
            </button>
          </div>
          
          {!isStepComplete() && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                Please answer all questions to continue
              </p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ISAAQuestionnaire;