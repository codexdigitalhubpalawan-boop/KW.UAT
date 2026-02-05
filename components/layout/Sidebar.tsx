
import React, { useState, useEffect } from 'react';
import { User, Role, Module } from '../../types';
import { Page } from './AppLayout';
import { DashboardIcon, UATIcon, MonitoringIcon, TeamIcon, MessagesIcon, SettingsIcon, ChevronDownIcon } from '../icons';

interface SidebarProps {
  user: User;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (isOpen: boolean) => void;
  selectedModule: Module | null;
  selectModuleAndNavigate: (module: Module, page: Page) => void;
}

// FIX: Changed JSX.Element to React.ReactElement to resolve issue with JSX namespace not being found.
const NavLink: React.FC<{
  // FIX: Explicitly type the icon prop to indicate it accepts a className.
  // This helps TypeScript's type inference for React.cloneElement.
  icon: React.ReactElement<{ className?: string }>;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      onClick();
    }}
    className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-emerald-500 text-white'
        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`}
  >
    {React.cloneElement(icon, { className: 'w-5 h-5 mr-3' })}
    <span className="truncate">{label}</span>
  </a>
);

const Sidebar: React.FC<SidebarProps> = ({ user, currentPage, setCurrentPage, isSidebarOpen, setSidebarOpen, selectedModule, selectModuleAndNavigate }) => {
    const [isQuestionsOpen, setQuestionsOpen] = useState(false);

    useEffect(() => {
        // Automatically open the questions submenu if the user is on the UAT page
        if (currentPage === 'UAT' && user.role === Role.ADMIN) {
            setQuestionsOpen(true);
        }
    }, [currentPage, user.role]);
    
    const handleNavigation = (page: Page) => {
        setCurrentPage(page);
        if (window.innerWidth < 768) { // md breakpoint
            setSidebarOpen(false);
        }
    }

  const navLinks = [
    { page: 'Dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
    ...(user.role === Role.ADMIN ? [{ page: 'Monitoring', icon: <MonitoringIcon />, label: 'Submissions' }] : []),
    { page: 'Team', icon: <TeamIcon />, label: 'Team Members' },
    { page: 'Messages', icon: <MessagesIcon />, label: 'Messages' },
    { page: 'Profile', icon: <SettingsIcon />, label: 'My Profile' },
  ];

  return (
    <>
      <div className={`fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity md:hidden ${isSidebarOpen ? 'block' : 'hidden'}`} onClick={() => setSidebarOpen(false)}></div>
      <aside
        className={`fixed inset-y-0 left-0 z-30 flex flex-col w-64 px-4 py-8 bg-slate-800 border-r border-slate-700 transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:relative md:translate-x-0 transition-transform duration-200 ease-in-out`}
      >
        <div className="flex items-center justify-center">
            <h1 className="text-2xl font-bold text-white">KW | <span className="text-emerald-400">UAT</span></h1>
        </div>

        <div className="flex flex-col justify-between flex-1 mt-8">
            <nav className="space-y-2">
            {navLinks.slice(0, 1).map((link) => ( // Dashboard
                <NavLink
                key={link.page}
                icon={link.icon}
                label={link.label}
                isActive={currentPage === link.page}
                onClick={() => handleNavigation(link.page as Page)}
                />
            ))}
            
            {user.role === Role.ADMIN && (
                <div>
                    <button
                        onClick={() => setQuestionsOpen(!isQuestionsOpen)}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                            currentPage === 'UAT'
                            ? 'bg-slate-700 text-white'
                            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                    >
                        <div className="flex items-center">
                            <UATIcon className="w-5 h-5 mr-3" />
                            <span className="truncate">Questions</span>
                        </div>
                        <ChevronDownIcon className={`w-5 h-5 transition-transform duration-200 ${isQuestionsOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isQuestionsOpen && (
                        <div className="py-2 pl-8 space-y-1">
                            <a href="#" onClick={(e) => { e.preventDefault(); selectModuleAndNavigate(Module.UAT, 'UAT'); }} className={`block px-4 py-2 text-sm rounded-lg ${currentPage === 'UAT' && selectedModule === Module.UAT ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>UAT</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); selectModuleAndNavigate(Module.MONITORING, 'UAT'); }} className={`block px-4 py-2 text-sm rounded-lg ${currentPage === 'UAT' && selectedModule === Module.MONITORING ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>Monitoring</a>
                        </div>
                    )}
                </div>
            )}

            {navLinks.slice(1).map((link) => (
                <NavLink
                key={link.page}
                icon={link.icon}
                label={link.label}
                isActive={currentPage === link.page}
                onClick={() => handleNavigation(link.page as Page)}
                />
            ))}
            </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
