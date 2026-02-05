
import React from 'react';
import { User, Role } from '../types';
import { MOCK_USERS } from '../constants';

interface TeamProps {
    currentUser: User;
}

const UserCard: React.FC<{ user: User, isAdminView: boolean }> = ({ user, isAdminView }) => (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center transform hover:-translate-y-1 transition-transform duration-200">
        <img src={user.profilePhotoUrl} alt={user.firstName} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-700"/>
        <h3 className="text-xl font-bold text-white">{user.firstName} {user.lastName}</h3>
        <p className="text-emerald-400 font-medium">{user.team}</p>
        <p className="text-slate-400 text-sm mt-1">{user.email}</p>
        {isAdminView && (
            <div className="mt-4">
                {user.role === Role.ADMIN ? (
                    <button className="text-xs font-bold bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">Admin</button>
                ) : (
                     <button className="text-xs font-bold bg-slate-600 text-slate-300 px-3 py-1 rounded-full">User</button>
                )}
            </div>
        )}
         {isAdminView && user.role !== Role.ADMIN && (
             <div className="mt-4 flex justify-center space-x-2">
                 <button className="text-xs px-3 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-md">Make Admin</button>
                 <button className="text-xs px-3 py-1 bg-red-600 hover:bg-red-500 rounded-md">Remove</button>
             </div>
         )}
    </div>
)

const Team: React.FC<TeamProps> = ({ currentUser }) => {
    const isAdmin = currentUser.role === Role.ADMIN;
    
    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white">Team Members</h1>
                    <p className="text-slate-400 mt-1">Manage and view profiles of all team members.</p>
                </div>
                {isAdmin && (
                    <button className="mt-4 md:mt-0 px-4 py-2 font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 focus:outline-none">
                        Add New User
                    </button>
                )}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {MOCK_USERS.map(user => (
                    <UserCard key={user.id} user={user} isAdminView={isAdmin} />
                ))}
            </div>
        </div>
    );
};

export default Team;
