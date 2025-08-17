import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, Search } from 'lucide-react';
import Header from '../../components/user/Header';
import Footer from '../../components/user/Footer';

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
  {
    id: '3',
    date: '2024-12-10',
    childName: 'Arjun',
    status: 'completed',
  },
];

const PastScreenings = () => {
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
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Past Screenings</h1>
            <p className="mt-2 text-lg text-gray-600">
              View and access all previous screening results.
            </p>
          </div>
          
          {/* Search and filter */}
          <div className="card mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="input pl-10"
                  placeholder="Search by name or date"
                />
              </div>
              <div className="sm:w-1/3">
                <select className="input">
                  <option value="">All Time</option>
                  <option value="last30">Last 30 Days</option>
                  <option value="last90">Last 90 Days</option>
                  <option value="last365">Last Year</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Screenings list */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Screening History</h2>
            
            {mockPastScreenings.length > 0 ? (
              <ul className="divide-y divide-gray-200">
                {mockPastScreenings.map((screening) => (
                  <li key={screening.id} className="py-4 first:pt-0 last:pb-0">
                    <Link 
                      to={`/results/${screening.id}`} 
                      className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 mr-4">
                          <Calendar className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{screening.childName}</p>
                          <p className="text-sm text-gray-500">{formatDate(screening.date)}</p>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No screenings found.</p>
              </div>
            )}
          </div>
          
          {/* Start new screening button */}
          <div className="text-center mt-8">
            <Link to="/start-screening" className="btn btn-primary">
              Start New Screening
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PastScreenings;