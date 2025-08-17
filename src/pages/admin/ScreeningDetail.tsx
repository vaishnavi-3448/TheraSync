import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Eye, AlertCircle, CheckCircle, Save } from 'lucide-react';
import AdminHeader from '../../components/admin/AdminHeader';
import AdminSidebar from '../../components/admin/AdminSidebar';

// Mock data for screening details
const mockScreeningData = {
  id: 'scr-1',
  userId: 'user-1',
  parentName: 'Priya Mehta',
  parentEmail: 'priya@example.com',
  parentPhone: '+91 9876543210',
  childName: 'Arjun',
  childAge: '4 years',
  childGender: 'Male',
  date: '2025-02-15',
  duration: '3 minutes 42 seconds',
  status: 'completed',
  models: [
    {
      name: 'Facial Pattern Analysis',
      score: 0.68,
      interpretation: 'Some atypical facial expressions detected during emotional stimuli',
      confidence: 0.87,
      imagePlaceholder: 'https://images.pexels.com/photos/4350099/pexels-photo-4350099.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      name: 'Eye Movement Analysis',
      score: 0.42,
      interpretation: 'Eye tracking patterns show some differences from typical baselines',
      confidence: 0.79,
      imagePlaceholder: 'https://images.pexels.com/photos/6517182/pexels-photo-6517182.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ],
  notes: 'Parent reported concerns about social interaction. Child was engaged throughout the screening process.'
};

const ScreeningDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notes, setNotes] = useState(mockScreeningData.notes);
  const [isSaved, setIsSaved] = useState(true);
  
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  // Format date to display in a more friendly way
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
    setIsSaved(false);
  };
  
  const saveNotes = () => {
    // In a real app, this would save to the backend
    setIsSaved(true);
  };
  
  // Get status indicator
  const getStatusIndicator = (value: number) => {
    if (value > 0.6) {
      return (
        <div className="flex items-center">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 mr-2">
            High
          </span>
          <span>{value.toFixed(2)}</span>
        </div>
      );
    } else if (value > 0.4) {
      return (
        <div className="flex items-center">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-2">
            Medium
          </span>
          <span>{value.toFixed(2)}</span>
        </div>
      );
    } else {
      return (
        <div className="flex items-center">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-2">
            Low
          </span>
          <span>{value.toFixed(2)}</span>
        </div>
      );
    }
  };

  return (
    <div className="admin-container">
      <AdminSidebar isOpen={isSidebarOpen} />
      
      <div className="admin-content">
        <AdminHeader toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="mb-4">
              <Link to="/admin/screenings" className="inline-flex items-center text-indigo-600 hover:text-indigo-900">
                <ArrowLeft className="h-5 w-5 mr-1" />
                Back to Screenings
              </Link>
            </div>
            
            <h1 className="text-2xl font-semibold text-gray-900">Screening Details</h1>
            
            {/* Summary Card */}
            <div className="mt-4 admin-card">
              <div className="sm:flex sm:justify-between">
                <div>
                  <h2 className="text-lg font-medium text-gray-900">Screening #{id}</h2>
                  <p className="mt-1 text-sm text-gray-500">Conducted on {formatDate(mockScreeningData.date)}</p>
                </div>
                <div className="mt-4 sm:mt-0">
                  {mockScreeningData.status === 'completed' ? (
                    <div className="flex items-center text-green-600">
                      <CheckCircle className="h-5 w-5 mr-1" />
                      <span>Completed</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-red-600">
                      <AlertCircle className="h-5 w-5 mr-1" />
                      <span>Error</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="mt-6 border-t border-gray-200 pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-base font-medium text-gray-900">Parent Information</h3>
                  <dl className="mt-2 text-sm text-gray-600">
                    <div className="mt-1">
                      <dt className="inline font-medium text-gray-900">Name:</dt>
                      <dd className="inline ml-1">{mockScreeningData.parentName}</dd>
                    </div>
                    <div className="mt-1">
                      <dt className="inline font-medium text-gray-900">Email:</dt>
                      <dd className="inline ml-1">{mockScreeningData.parentEmail}</dd>
                    </div>
                    <div className="mt-1">
                      <dt className="inline font-medium text-gray-900">Phone:</dt>
                      <dd className="inline ml-1">{mockScreeningData.parentPhone}</dd>
                    </div>
                  </dl>
                </div>
                
                <div>
                  <h3 className="text-base font-medium text-gray-900">Child Information</h3>
                  <dl className="mt-2 text-sm text-gray-600">
                    <div className="mt-1">
                      <dt className="inline font-medium text-gray-900">Name:</dt>
                      <dd className="inline ml-1">{mockScreeningData.childName}</dd>
                    </div>
                    <div className="mt-1">
                      <dt className="inline font-medium text-gray-900">Age:</dt>
                      <dd className="inline ml-1">{mockScreeningData.childAge}</dd>
                    </div>
                    <div className="mt-1">
                      <dt className="inline font-medium text-gray-900">Gender:</dt>
                      <dd className="inline ml-1">{mockScreeningData.childGender}</dd>
                    </div>
                  </dl>
                </div>
              </div>
              
              <div className="mt-6 border-t border-gray-200 pt-6">
                <h3 className="text-base font-medium text-gray-900">Screening Details</h3>
                <dl className="mt-2 text-sm text-gray-600 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <dt className="font-medium text-gray-900">Date & Time:</dt>
                    <dd>{formatDate(mockScreeningData.date)}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-gray-900">Duration:</dt>
                    <dd>{mockScreeningData.duration}</dd>
                  </div>
                </dl>
              </div>
            </div>
            
            {/* Model Results */}
            <div className="mt-6">
              <h2 className="text-lg font-medium text-gray-900">Model Results</h2>
              
              <div className="mt-2 grid grid-cols-1 gap-4">
                {mockScreeningData.models.map((model, index) => (
                  <div key={index} className="admin-card">
                    <div className="sm:flex sm:justify-between">
                      <div>
                        <h3 className="text-base font-medium text-gray-900">{model.name}</h3>
                        <p className="mt-1 text-sm text-gray-500">Confidence: {model.confidence.toFixed(2)}</p>
                      </div>
                      <div className="mt-2 sm:mt-0">
                        {getStatusIndicator(model.score)}
                      </div>
                    </div>
                    
                    <div className="mt-4 sm:grid sm:grid-cols-2 sm:gap-6">
                      <div>
                        <img 
                          src={model.imagePlaceholder} 
                          alt={`${model.name} visualization`}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <div className="mt-2 flex justify-center">
                          <button className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-900">
                            <Eye className="h-4 w-4 mr-1" />
                            View Full Size
                          </button>
                        </div>
                      </div>
                      
                      <div className="mt-4 sm:mt-0">
                        <h4 className="text-sm font-medium text-gray-900">Interpretation:</h4>
                        <p className="mt-1 text-sm text-gray-600">{model.interpretation}</p>
                        
                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-900">Raw Data:</h4>
                          <div className="mt-1 rounded-md bg-gray-50 p-4 overflow-auto max-h-32 text-xs font-mono">
                            {"{\n"}
                            {`  "model": "${model.name}",\n`}
                            {`  "score": ${model.score},\n`}
                            {`  "confidence": ${model.confidence},\n`}
                            {`  "timeStamp": "${new Date().toISOString()}",\n`}
                            {`  "frameCount": 342,\n`}
                            {`  "processingTime": "1.23s"\n`}
                            {"}"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Notes Section */}
            <div className="mt-6 admin-card">
              <div className="sm:flex sm:justify-between">
                <h2 className="text-lg font-medium text-gray-900">Notes</h2>
                <button
                  onClick={saveNotes}
                  disabled={isSaved}
                  className={`mt-2 sm:mt-0 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md ${
                    isSaved
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
                  }`}
                >
                  <Save className="h-4 w-4 mr-1" />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>
              
              <div className="mt-4">
                <textarea
                  rows={4}
                  className="input"
                  value={notes}
                  onChange={handleNotesChange}
                  placeholder="Enter notes about this screening..."
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScreeningDetail;