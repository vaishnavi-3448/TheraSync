import { Link } from 'react-router-dom';
import { Play, Clock, ChevronRight, FileText } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';
import { useAuth } from '../../contexts/AuthContext';

// Mock data for past screenings
const mockPastScreenings = [
  {
    id: '1',
    date: '2025-02-15',
    childName: 'Arjun',
    status: 'completed',
  },
  {
    id: '2',
    date: '2025-01-30',
    childName: 'Arjun',
    status: 'completed',
  },
];

const UserDashboard = () => {
  const { user } = useAuth();
  
  // Format date to display in a more friendly way
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow bg-gradient-to-b from-blue-50 to-white">
        <div className="kid-friendly-container">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Welcome to our fun adventure!</h1>
            <p className="mt-2 text-xl text-gray-600">
              Let's explore and learn more about your child together.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <Link to="/start-screening" className="card bg-gradient-to-br from-primary-50 to-primary-100 border-2 border-primary-200 hover:shadow-lg transition-shadow group">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <Play className="h-6 w-6 text-primary-500 mr-2" />
                    <h2 className="text-xl font-semibold text-primary-700">Start AI Screening</h2>
                  </div>
                  <p className="text-primary-600">Begin a comprehensive AI-powered screening with environment setup.</p>
                </div>
                <ChevronRight className="h-6 w-6 text-primary-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
            
            <Link to="/past-screenings" className="card bg-gradient-to-br from-secondary-50 to-secondary-100 border-2 border-secondary-200 hover:shadow-lg transition-shadow group">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <Clock className="h-6 w-6 text-secondary-500 mr-2" />
                    <h2 className="text-xl font-semibold text-secondary-700">View Past Screenings</h2>
                  </div>
                  <p className="text-secondary-600">Access previous screening results.</p>
                </div>
                <ChevronRight className="h-6 w-6 text-secondary-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
          
          {mockPastScreenings.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Screenings</h2>
              <div className="card">
                <ul className="divide-y divide-gray-200">
                  {mockPastScreenings.map((screening) => (
                    <li key={screening.id} className="py-4 first:pt-0 last:pb-0">
                      <Link to={`/results/${screening.id}`} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors">
                        <div>
                          <p className="font-medium text-gray-800">{screening.childName}</p>
                          <p className="text-sm text-gray-500">{formatDate(screening.date)}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          
          <div className="mt-12 card bg-gradient-to-r from-blue-50 to-purple-50">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Did you know?</h2>
            <p className="text-gray-600">
              Early screening can help identify developmental patterns that may benefit from additional support. 
              The activities your child engages with during screening are designed to be enjoyable and non-stressful.
            </p>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default UserDashboard;