
import React, { useState } from 'react';
import { User, Role, Module } from '../../types';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from '../../pages/Dashboard';
import UAT from '../../pages/UAT';
import Monitoring from '../../pages/Monitoring';
import Team from '../../pages/Team';
import Messages from '../../pages/Messages';
import Profile from '../../pages/Profile';

interface AppLayoutProps {
  user: User;
  logout: () => void;
  switchUserRole: () => void;
}

export type Page = 'Dashboard' | 'UAT' | 'Monitoring' | 'Team' | 'Messages' | 'Profile';

const AppLayout: React.FC<AppLayoutProps> = ({ user, logout, switchUserRole }) => {
  const [currentPage, setCurrentPage] = useState<Page>('Dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);

  const selectModuleAndNavigate = (module: Module, page: Page) => {
    setSelectedModule(module);
    setCurrentPage(page);
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    // When navigating away from a module-specific page, clear the module selection
    if (page !== 'UAT') {
      setSelectedModule(null);
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard user={user} setCurrentPage={setCurrentPage} selectModule={(module) => selectModuleAndNavigate(module, 'UAT')} />;
      case 'UAT':
        return <UAT user={user} module={selectedModule} />;
      case 'Monitoring':
        return user.role === Role.ADMIN ? <Monitoring /> : <div className="p-8">Access Denied</div>;
      case 'Team':
        return <Team currentUser={user} />;
      case 'Messages':
        return <Messages currentUser={user} />;
      case 'Profile':
        return <Profile user={user} />;
      default:
        return <Dashboard user={user} setCurrentPage={setCurrentPage} selectModule={(module) => selectModuleAndNavigate(module, 'UAT')} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar
        user={user}
        currentPage={currentPage}
        setCurrentPage={handlePageChange}
        isSidebarOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
        selectedModule={selectedModule}
        selectModuleAndNavigate={selectModuleAndNavigate}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} logout={logout} toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} setCurrentPage={setCurrentPage} switchUserRole={switchUserRole} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-900">
          <div className="container mx-auto px-6 py-8">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
