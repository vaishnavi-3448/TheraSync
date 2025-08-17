import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, AlertCircle, ChevronRight, BookOpen, Users } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

// Mock result data
const mockResultData = {
  id: '1',
  childName: 'Arjun',
  date: '2025-02-15',
  simpleResults: {
    summary: 'Some patterns were noted that may be worth discussing with a specialist.',
    observations: [
      {
        title: 'Social Interaction',
        description: 'Some unique interaction patterns observed',
        recommendation: 'Consider discussing with a developmental specialist'
      },
      {
        title: 'Visual Tracking',
        description: 'Typical visual tracking patterns shown',
        recommendation: 'Continue encouraging visual engagement through play'
      }
    ]
  },
  detailedResults: {
    summary: 'Screening indicates some patterns that align with early indicators worth professional evaluation.',
    categories: [
      {
        title: 'Facial Pattern Analysis',
        score: 0.68,
        interpretation: 'Some atypical facial expressions detected during emotional stimuli',
        recommendation: 'Further evaluation recommended'
      },
      {
        title: 'Eye Movement Analysis',
        score: 0.42,
        interpretation: 'Eye tracking patterns show some differences from typical baselines',
        recommendation: 'Consider follow-up assessment'
      },
      {
        title: 'Attention Patterns',
        score: 0.31,
        interpretation: 'Attention patterns mostly within typical ranges',
        recommendation: 'No specific action needed'
      }
    ]
  }
};

const ScreeningResults = () => {
  const { id } = useParams<{ id: string }>();
  const [viewType, setViewType] = useState<'simple' | 'detailed'>('simple');
  
  // Format date to display in a more friendly way
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Thank You for Participating!</h1>
            <p className="mt-2 text-lg text-gray-600">
              Here are the results from {mockResultData.childName}'s screening on {formatDate(mockResultData.date)}
            </p>
          </div>
          
          {/* View toggle */}
          <div className="card mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Screening Results</h2>
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                    viewType === 'simple'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setViewType('simple')}
                >
                  Simple View
                </button>
                <button
                  type="button"
                  className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                    viewType === 'detailed'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setViewType('detailed')}
                >
                  Detailed View
                </button>
              </div>
            </div>
            
            {/* Simple View */}
            {viewType === 'simple' && (
              <div>
                <div className="p-4 mb-4 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-lg text-blue-800">{mockResultData.simpleResults.summary}</p>
                </div>
                
                <div className="space-y-4">
                  {mockResultData.simpleResults.observations.map((obs, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h3 className="font-medium text-lg text-gray-800 mb-2">{obs.title}</h3>
                      <p className="text-gray-600 mb-3">{obs.description}</p>
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        </div>
                        <p className="ml-3 text-sm text-gray-600">
                          <span className="font-medium text-gray-800">Recommendation:</span> {obs.recommendation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Detailed View */}
            {viewType === 'detailed' && (
              <div>
                <div className="p-4 mb-4 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-lg text-blue-800">{mockResultData.detailedResults.summary}</p>
                </div>
                
                <div className="space-y-4">
                  {mockResultData.detailedResults.categories.map((category, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h3 className="font-medium text-lg text-gray-800 mb-2">{category.title}</h3>
                      <div className="flex items-center mb-3">
                        <span className="text-sm text-gray-600 mr-2">Indicator Score:</span>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div 
                            className={`h-2.5 rounded-full ${
                              category.score > 0.66 
                                ? 'bg-yellow-500' 
                                : category.score > 0.33 
                                ? 'bg-blue-500' 
                                : 'bg-green-500'
                            }`}
                            style={{ width: `${category.score * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-3">{category.interpretation}</p>
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          {category.score > 0.5 ? (
                            <AlertCircle className="h-5 w-5 text-yellow-500" />
                          ) : (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          )}
                        </div>
                        <p className="ml-3 text-sm text-gray-600">
                          <span className="font-medium text-gray-800">Recommendation:</span> {category.recommendation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
              <h3 className="font-medium text-orange-800">Important Note</h3>
              <p className="mt-1 text-sm text-orange-700">
                This screening provides observations only and is not a diagnosis. Always consult with healthcare professionals
                for proper evaluation and diagnosis.
              </p>
            </div>
          </div>
          
          {/* Next steps */}
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Next Steps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="#" className="flex items-center p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 bg-primary-100 rounded-full p-2">
                  <Users className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="font-medium text-gray-800">Find a Specialist</h3>
                  <p className="text-sm text-gray-500">Connect with healthcare professionals in your area</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </a>
              
              <a href="#" className="flex items-center p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                <div className="flex-shrink-0 bg-primary-100 rounded-full p-2">
                  <BookOpen className="h-6 w-6 text-primary-600" />
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="font-medium text-gray-800">Learn More</h3>
                  <p className="text-sm text-gray-500">Educational resources for parents</p>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </a>
            </div>
          </div>
          
          {/* Back to dashboard */}
          <div className="text-center">
            <Link to="/dashboard" className="btn btn-primary">
              Return to Dashboard
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ScreeningResults;