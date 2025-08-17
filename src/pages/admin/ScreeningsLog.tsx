import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react';
import AdminHeader from '../../components/admin/AdminHeader';
import AdminSidebar from '../../components/admin/AdminSidebar';

// Mock data for screenings
const mockScreenings = [
  { 
    id: 'scr-1', 
    userId: 'user-1', 
    parentName: 'Priya Mehta', 
    childName: 'Arjun', 
    date: '2025-02-15', 
    model1Result: 0.68,
    model2Result: 0.42,
    status: 'completed' 
  },
  { 
    id: 'scr-2', 
    userId: 'user-1', 
    parentName: 'Priya Mehta', 
    childName: 'Arjun', 
    date: '2025-01-30', 
    model1Result: 0.45,
    model2Result: 0.31,
    status: 'completed' 
  },
  { 
    id: 'scr-3', 
    userId: 'user-2', 
    parentName: 'Raj Singh', 
    childName: 'Veer', 
    date: '2025-02-10', 
    model1Result: 0.72,
    model2Result: 0.65,
    status: 'completed' 
  },
  { 
    id: 'scr-4', 
    userId: 'user-3', 
    parentName: 'Amit Kumar', 
    childName: 'Aanya', 
    date: '2025-02-08', 
    model1Result: 0.38,
    model2Result: 0.29,
    status: 'completed' 
  },
  { 
    id: 'scr-5', 
    userId: 'user-4', 
    parentName: 'Neha Patel', 
    childName: 'Ishaan', 
    date: '2025-02-05', 
    model1Result: 0.55,
    model2Result: 0.48,
    status: 'completed' 
  },
  { 
    id: 'scr-6', 
    userId: 'user-4', 
    parentName: 'Neha Patel', 
    childName: 'Ishaan', 
    date: '2025-01-25', 
    model1Result: 0.61,
    model2Result: 0.53,
    status: 'completed' 
  },
  { 
    id: 'scr-7', 
    userId: 'user-4', 
    parentName: 'Neha Patel', 
    childName: 'Riya', 
    date: '2025-01-25', 
    model1Result: 0.29,
    model2Result: 0.31,
    status: 'completed' 
  },
  { 
    id: 'scr-8', 
    userId: 'user-8', 
    parentName: 'Vikram Joshi', 
    childName: 'Rohan', 
    date: '2025-02-01', 
    model1Result: 0.82,
    model2Result: 0.71,
    status: 'completed' 
  },
  { 
    id: 'scr-9', 
    userId: 'user-9', 
    parentName: 'Meera Khan', 
    childName: 'Sara', 
    date: '2025-02-03', 
    model1Result: 0.41,
    model2Result: 0.35,
    status: 'error' 
  },
  { 
    id: 'scr-10', 
    userId: 'user-9', 
    parentName: 'Meera Khan', 
    childName: 'Sara', 
    date: '2025-02-12', 
    model1Result: 0.39,
    model2Result: 0.28,
    status: 'completed' 
  },
];

const ScreeningsLog = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');
  const screeningsPerPage = 5;
  
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  // Format date to display in a more friendly way
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  // Handle sorting
  const handleSort = (field: string) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };
  
  // Filter and sort screenings
  const filteredScreenings = mockScreenings
    .filter(screening => 
      (statusFilter === 'all' || screening.status === statusFilter) &&
      (screening.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
       screening.childName.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      const aValue = a[sortField as keyof typeof a];
      const bValue = b[sortField as keyof typeof b];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortDirection === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc'
          ? aValue - bValue
          : bValue - aValue;
      }
      
      return 0;
    });
  
  // Pagination
  const indexOfLastScreening = currentPage * screeningsPerPage;
  const indexOfFirstScreening = indexOfLastScreening - screeningsPerPage;
  const currentScreenings = filteredScreenings.slice(indexOfFirstScreening, indexOfLastScreening);
  const totalPages = Math.ceil(filteredScreenings.length / screeningsPerPage);
  
  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  
  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  // Get status indicator
  const getStatusIndicator = (status: string, value: number) => {
    if (status === 'error') {
      return (
        <div className="flex items-center text-red-600">
          <AlertCircle className="h-4 w-4 mr-1" />
          <span>Error</span>
        </div>
      );
    }
    
    if (value > 0.6) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          High
        </span>
      );
    } else if (value > 0.4) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          Medium
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Low
        </span>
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
            <h1 className="text-2xl font-semibold text-gray-900">Screenings Log</h1>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="mt-4">
              <div className="admin-card">
                {/* Search and filters */}
                <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="input pl-10"
                      placeholder="Search by parent or child name"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="sm:w-1/4">
                    <select
                      className="input"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="all">All Statuses</option>
                      <option value="completed">Completed</option>
                      <option value="error">Error</option>
                    </select>
                  </div>
                </div>
                
                {/* Screenings table */}
                <div className="overflow-x-auto">
                  <table className="admin-table">
                    <thead className="admin-thead">
                      <tr>
                        <th 
                          className="admin-th cursor-pointer"
                          onClick={() => handleSort('date')}
                        >
                          <div className="flex items-center">
                            <span>Date</span>
                            {sortField === 'date' && (
                              sortDirection === 'asc' ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="admin-th cursor-pointer"
                          onClick={() => handleSort('parentName')}
                        >
                          <div className="flex items-center">
                            <span>Parent</span>
                            {sortField === 'parentName' && (
                              sortDirection === 'asc' ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="admin-th cursor-pointer"
                          onClick={() => handleSort('childName')}
                        >
                          <div className="flex items-center">
                            <span>Child</span>
                            {sortField === 'childName' && (
                              sortDirection === 'asc' ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="admin-th cursor-pointer"
                          onClick={() => handleSort('model1Result')}
                        >
                          <div className="flex items-center">
                            <span>Model 1</span>
                            {sortField === 'model1Result' && (
                              sortDirection === 'asc' ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="admin-th cursor-pointer"
                          onClick={() => handleSort('model2Result')}
                        >
                          <div className="flex items-center">
                            <span>Model 2</span>
                            {sortField === 'model2Result' && (
                              sortDirection === 'asc' ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="admin-th cursor-pointer"
                          onClick={() => handleSort('status')}
                        >
                          <div className="flex items-center">
                            <span>Status</span>
                            {sortField === 'status' && (
                              sortDirection === 'asc' ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />
                            )}
                          </div>
                        </th>
                        <th className="admin-th">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {currentScreenings.map((screening) => (
                        <tr key={screening.id} className="hover:bg-gray-50">
                          <td className="admin-td">{formatDate(screening.date)}</td>
                          <td className="admin-td">{screening.parentName}</td>
                          <td className="admin-td">{screening.childName}</td>
                          <td className="admin-td">
                            {getStatusIndicator(screening.status, screening.model1Result)}
                          </td>
                          <td className="admin-td">
                            {getStatusIndicator(screening.status, screening.model2Result)}
                          </td>
                          <td className="admin-td">
                            {screening.status === 'completed' ? (
                              <div className="flex items-center text-green-600">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                <span>Completed</span>
                              </div>
                            ) : (
                              <div className="flex items-center text-red-600">
                                <AlertCircle className="h-4 w-4 mr-1" />
                                <span>Error</span>
                              </div>
                            )}
                          </td>
                          <td className="admin-td">
                            <Link
                              to={`/admin/screenings/${screening.id}`}
                              className="text-indigo-600 hover:text-indigo-900"
                            >
                              View
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Pagination */}
                <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 sm:px-6">
                  <div className="flex flex-1 justify-between sm:hidden">
                    <button
                      onClick={prevPage}
                      disabled={currentPage === 1}
                      className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <button
                      onClick={nextPage}
                      disabled={currentPage === totalPages}
                      className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                  <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">{indexOfFirstScreening + 1}</span> to{' '}
                        <span className="font-medium">
                          {indexOfLastScreening > filteredScreenings.length ? filteredScreenings.length : indexOfLastScreening}
                        </span>{' '}
                        of <span className="font-medium">{filteredScreenings.length}</span> results
                      </p>
                    </div>
                    <div>
                      <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                        <button
                          onClick={prevPage}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span className="sr-only">Previous</span>
                          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                              currentPage === page
                                ? 'z-10 bg-primary-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600'
                                : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0'
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                        <button
                          onClick={nextPage}
                          disabled={currentPage === totalPages}
                          className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span className="sr-only">Next</span>
                          <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScreeningsLog;