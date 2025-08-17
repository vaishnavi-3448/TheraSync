import { createContext, useContext, useState, useEffect } from 'react';

// Define user type
type User = {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
};

// Define auth context type
type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
};

// Create context with default values
const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: async () => {},
  register: async () => {},
  logout: () => {},
  isLoading: true,
});

// Auth provider component
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for stored user on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem('therasync_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  // Mock login function
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let mockUser: User;
    
    // Mock user based on email for testing purposes
    if (email === 'admin@therasync.com') {
      mockUser = {
        id: 'admin-1',
        name: 'Admin User',
        email: 'admin@therasync.com',
        role: 'admin',
      };
    } else {
      mockUser = {
        id: 'user-1',
        name: 'Parent User',
        email: email,
        role: 'user',
      };
    }
    
    // Store user in localStorage
    localStorage.setItem('therasync_user', JSON.stringify(mockUser));
    setUser(mockUser);
    setIsLoading(false);
  };

  // Mock register function
  const register = async (userData: any) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create mock user (but don't log them in automatically)
    const mockUser = {
      id: `user-${Math.floor(Math.random() * 1000)}`,
      name: userData.parentName,
      email: userData.email,
      role: 'user' as const,
    };
    
    // In a real app, this would be saved to a database
    console.log('Registered user:', mockUser);
    
    setIsLoading(false);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('therasync_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => useContext(AuthContext);