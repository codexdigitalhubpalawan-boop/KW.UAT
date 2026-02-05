
import React, { useState, useRef, useEffect } from 'react';
import { User, Role } from '../../types';
import { ChevronDownIcon, LogoutIcon, MenuIcon, SwitchUserIcon } from '../icons';
import { Page } from './AppLayout';

interface HeaderProps {
  user: User;
  logout: () => void;
  toggleSidebar: () => void;
  setCurrentPage: (page: Page) => void;
  switchUserRole: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, logout, toggleSidebar, setCurrentPage, switchUserRole }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-slate-800 border-b border-slate-700">
      <div className="flex items-center">
        <button onClick={toggleSidebar} className="text-slate-400 focus:outline-none md:hidden">
          <MenuIcon />
        </button>
        <div className="relative mx-4 md:mx-0">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
             <svg className="w-5 h-5 text-slate-500" viewBox="0 0 24 24" fill="none">
              <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </span>

          <input className="w-full py-2 pl-10 pr-4 text-slate-300 bg-slate-700 border border-transparent rounded-md focus:border-emerald-500 focus:ring-emerald-500 focus:ring-opacity-40 focus:outline-none" type="text" placeholder="Search" />
        </div>
      </div>

      <div className="flex items-center">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center text-sm font-medium text-slate-300 hover:text-white focus:outline-none transition-colors duration-200"
          >
            <img className="w-8 h-8 rounded-full object-cover mr-3" src={user.profilePhotoUrl} alt="User" />
            <span className="hidden md:inline">{user.firstName} {user.lastName}</span>
            <ChevronDownIcon className="ml-1 w-5 h-5" />
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 z-10 border border-slate-700">
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('Profile'); setDropdownOpen(false); }} className="block px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white">Profile</a>
              <a href="#" onClick={(e) => { e.preventDefault(); switchUserRole(); setDropdownOpen(false); }} className="flex items-center px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white">
                <SwitchUserIcon className="w-4 h-4 mr-2" />
                {user.role === Role.ADMIN ? 'Switch to User View' : 'Switch to Admin View'}
              </a>
              <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} className="flex items-center px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white">
                <LogoutIcon className="w-4 h-4 mr-2" />
                Sign out
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
