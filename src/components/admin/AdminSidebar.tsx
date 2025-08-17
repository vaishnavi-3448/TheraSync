import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Star, 
  Settings, 
  BarChart 
} from 'lucide-react';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
}

const SidebarItem = ({ to, icon, label, isActive }: SidebarItemProps) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-3 text-sm font-medium rounded-md ${
      isActive
        ? 'bg-primary-50 text-primary-700'
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <div className="mr-3">{icon}</div>
    <span>{label}</span>
  </Link>
);

const AdminSidebar = ({ isOpen }: { isOpen: boolean }) => {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className={`admin-sidebar transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          <Star className="h-8 w-8 text-primary-500" />
          <span className="ml-2 text-xl font-bold text-primary-700">TheraSync</span>
        </div>
      </div>
      <div className="p-4">
        <nav className="space-y-1">
          <SidebarItem
            to="/admin"
            icon={<LayoutDashboard className="h-5 w-5" />}
            label="Dashboard"
            isActive={isActive('/admin')}
          />
          <SidebarItem
            to="/admin/users"
            icon={<Users className="h-5 w-5" />}
            label="User Management"
            isActive={isActive('/admin/users')}
          />
          <SidebarItem
            to="/admin/screenings"
            icon={<FileText className="h-5 w-5" />}
            label="Screenings Log"
            isActive={isActive('/admin/screenings') || location.pathname.startsWith('/admin/screenings/')}
          />
          <SidebarItem
            to="#"
            icon={<BarChart className="h-5 w-5" />}
            label="Model Performance"
            isActive={false}
          />
          <SidebarItem
            to="#"
            icon={<Settings className="h-5 w-5" />}
            label="Settings"
            isActive={false}
          />
        </nav>
      </div>
    </aside>
  );
};

export default AdminSidebar;