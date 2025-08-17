import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Share2, BookOpen, Users, Gamepad2, Mic, Eye, Activity } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

// Mock therapy plan data based on ISAA results
const mockTherapyPlan = {
  childName: 'Arjun',
  assessmentDate: '2025-02-15',
  isaaScore: 85,
  category: 'Mild Autism',
  aiInsights: {
    facialAnalysis: 'Shows good emotional expression with some areas for development',
    eyeTracking: 'Demonstrates typical visual attention patterns',
    voiceAnalysis: 'Clear speech with opportunities for prosody improvement',
    movementPatterns: 'Good motor coordination with minimal repetitive behaviors'
  },
  strengths: [
    'Excellent attention to detail',
    'Strong visual processing abilities',
    'Good memory for patterns and routines',
    'Honest and direct communication style'
  ],
  recommendations: {
    social: [
      {
        title: 'Social Stories Practice',
        description: 'Create simple stories about social situations to help understand social cues',
        frequency: '15 minutes daily',
        materials: 'Picture books, social story apps'
      },
      {
        title: 'Turn-Taking Games',
        description: 'Practice taking turns through board games and interactive activities',
        frequency: '20 minutes, 3 times per week',
        materials: 'Simple board games, card games'
      }
    ],
    communication: [
      {
        title: 'Expressive Language Activities',
        description: 'Use visual supports to encourage verbal expression and conversation',
        frequency: '30 minutes daily',
        materials: 'Picture cards, communication apps'
      },
      {
        title: 'Prosody Practice',
        description: 'Practice voice modulation through singing and rhythm activities',
        frequency: '15 minutes daily',
        materials: 'Music, rhythm instruments'
      }
    ],
    sensory: [
      {
        title: 'Sensory Integration Play',
        description: 'Provide various textures and sensory experiences in a controlled way',
        frequency: '20 minutes daily',
        materials: 'Sensory bins, textured materials'
      },
      {
        title: 'Calming Strategies',
        description: 'Teach self-regulation techniques for overwhelming situations',
        frequency: 'As needed',
        materials: 'Weighted blanket, noise-canceling headphones'
      }
    ],
    motor: [
      {
        title: 'Fine Motor Skills',
        description: 'Activities to improve hand-eye coordination and dexterity',
        frequency: '15 minutes daily',
        materials: 'Puzzles, building blocks, art supplies'
      },
      {
        title: 'Gross Motor Activities',
        description: 'Physical activities to improve coordination and body awareness',
        frequency: '30 minutes daily',
        materials: 'Balance beam, trampoline, obstacle course materials'
      }
    ]
  },
  professionalReferrals: [
    'Developmental Pediatrician for comprehensive evaluation',
    'Speech-Language Pathologist for communication support',
    'Occupational Therapist for sensory and motor skills'
  ],
  resources: [
    {
      title: 'Action for Autism India',
      description: 'Comprehensive resources and support for families',
      link: 'https://www.autism-india.org'
    },
    {
      title: 'The National Trust',
      description: 'Government resources and support services',
      link: 'https://www.thenationaltrust.gov.in'
    }
  ]
};

const TherapyPlan = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    alert('Therapy plan downloaded! (This is a demo)');
  };

  const handleShare = () => {
    // In a real app, this would open sharing options
    alert('Sharing options would appear here (This is a demo)');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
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

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white py-8">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Personalized Therapy Plan</h1>
            <p className="mt-2 text-lg text-gray-600">
              Tailored recommendations for {mockTherapyPlan.childName}'s unique journey
            </p>
          </div>
          
          {/* Assessment Summary */}
          <div className="card mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">{mockTherapyPlan.childName}'s Assessment</h2>
                <p className="text-gray-600">Completed on {mockTherapyPlan.assessmentDate}</p>
              </div>
              <div className="mt-4 sm:mt-0 flex gap-3">
                <button onClick={handleDownload} className="btn btn-outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </button>
                <button onClick={handleShare} className="btn btn-primary">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">ISAA Score</h3>
                <div className={`inline-flex items-center px-4 py-2 rounded-lg border-2 ${getCategoryColor(mockTherapyPlan.category)}`}>
                  <span className="text-lg font-bold mr-2">{mockTherapyPlan.isaaScore}</span>
                  <span className="font-medium">{mockTherapyPlan.category}</span>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">AI Analysis Summary</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>✓ Facial expressions analyzed</p>
                  <p>✓ Eye tracking patterns recorded</p>
                  <p>✓ Voice characteristics assessed</p>
                  <p>✓ Movement patterns observed</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Strengths Section */}
          <div className="card mb-8 bg-green-50 border-green-200">
            <h2 className="text-xl font-semibold text-green-800 mb-4">Your Child's Strengths</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockTherapyPlan.strengths.map((strength, index) => (
                <div key={index} className="flex items-center bg-white p-3 rounded-lg">
                  <div className="flex-shrink-0 h-8 w-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <span className="text-gray-800">{strength}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Tabs Navigation */}
          <div className="card mb-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                {[
                  { id: 'overview', label: 'Overview', icon: <BookOpen className="h-4 w-4" /> },
                  { id: 'social', label: 'Social Skills', icon: <Users className="h-4 w-4" /> },
                  { id: 'communication', label: 'Communication', icon: <Mic className="h-4 w-4" /> },
                  { id: 'sensory', label: 'Sensory', icon: <Eye className="h-4 w-4" /> },
                  { id: 'motor', label: 'Motor Skills', icon: <Activity className="h-4 w-4" /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.icon}
                    <span className="ml-2">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
            
            <div className="mt-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">AI Insights</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800">Facial Analysis</h4>
                        <p className="text-sm text-blue-700 mt-1">{mockTherapyPlan.aiInsights.facialAnalysis}</p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-medium text-green-800">Eye Tracking</h4>
                        <p className="text-sm text-green-700 mt-1">{mockTherapyPlan.aiInsights.eyeTracking}</p>
                      </div>
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <h4 className="font-medium text-purple-800">Voice Analysis</h4>
                        <p className="text-sm text-purple-700 mt-1">{mockTherapyPlan.aiInsights.voiceAnalysis}</p>
                      </div>
                      <div className="p-4 bg-orange-50 rounded-lg">
                        <h4 className="font-medium text-orange-800">Movement Patterns</h4>
                        <p className="text-sm text-orange-700 mt-1">{mockTherapyPlan.aiInsights.movementPatterns}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Professional Referrals</h3>
                    <ul className="space-y-2">
                      {mockTherapyPlan.professionalReferrals.map((referral, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                          {referral}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              
              {activeTab !== 'overview' && (
                <div className="space-y-4">
                  {mockTherapyPlan.recommendations[activeTab as keyof typeof mockTherapyPlan.recommendations]?.map((activity, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-800">{activity.title}</h4>
                        <span className="text-sm text-primary-600 bg-primary-50 px-2 py-1 rounded">
                          {activity.frequency}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{activity.description}</p>
                      <div className="text-sm text-gray-500">
                        <span className="font-medium">Materials needed:</span> {activity.materials}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          {/* Resources */}
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Helpful Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockTherapyPlan.resources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-medium text-gray-800">{resource.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{resource.description}</p>
                  <span className="text-sm text-primary-600 mt-2 inline-block">Visit website →</span>
                </a>
              ))}
            </div>
          </div>
          
          {/* Next Steps */}
          <div className="text-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn btn-primary text-lg px-8 py-4"
            >
              Return to Dashboard
            </button>
            <p className="mt-4 text-sm text-gray-500">
              Your therapy plan has been saved to your account for future reference
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default TherapyPlan;