
import React from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants';

interface MessagesProps {
  currentUser: User;
}

const Messages: React.FC<MessagesProps> = ({ currentUser }) => {
  const otherUsers = MOCK_USERS.filter(u => u.id !== currentUser.id);
  const selectedUser = otherUsers[0];

  return (
    <div>
        <h1 className="text-3xl font-bold text-white mb-6">Messages</h1>
        <div className="flex flex-col md:flex-row h-[calc(100vh-200px)] bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
            {/* User List Sidebar */}
            <div className="w-full md:w-1/3 border-b md:border-b-0 md:border-r border-slate-700 overflow-y-auto shrink-0 h-48 md:h-full">
                <div className="p-4">
                    <input type="text" placeholder="Search users..." className="w-full px-3 py-2 text-slate-300 bg-slate-700 rounded-md focus:outline-none"/>
                </div>
                <ul>
                    {otherUsers.map(user => (
                        <li key={user.id} className={`flex items-center p-4 cursor-pointer hover:bg-slate-700 ${selectedUser.id === user.id ? 'bg-slate-700' : ''}`}>
                            <img src={user.profilePhotoUrl} alt={user.firstName} className="w-10 h-10 rounded-full mr-3"/>
                            <div>
                                <p className="font-semibold text-white">{user.firstName} {user.lastName}</p>
                                <p className="text-sm text-slate-400">Last message placeholder...</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            {/* Chat Window */}
            <div className="w-full md:w-2/3 flex flex-col flex-1">
                {/* Chat Header */}
                <div className="flex items-center p-4 border-b border-slate-700">
                     <img src={selectedUser.profilePhotoUrl} alt={selectedUser.firstName} className="w-10 h-10 rounded-full mr-3"/>
                     <h2 className="text-xl font-bold text-white">{selectedUser.firstName} {selectedUser.lastName}</h2>
                </div>

                {/* Messages Area */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {/* Mock Messages */}
                    <div className="flex justify-end">
                        <div className="bg-emerald-600 text-white p-3 rounded-lg max-w-xs">
                           Hey! Did you see the latest project update?
                        </div>
                    </div>
                    <div className="flex justify-start">
                        <div className="bg-slate-700 text-slate-200 p-3 rounded-lg max-w-xs">
                           Yeah, I just saw it. Looks great!
                        </div>
                    </div>
                     <div className="flex justify-end">
                        <div className="bg-emerald-600 text-white p-3 rounded-lg max-w-xs">
                           Awesome. Let's sync up tomorrow morning.
                        </div>
                    </div>
                     <div className="flex justify-start">
                        <div className="bg-slate-700 text-slate-200 p-3 rounded-lg max-w-xs">
                           Sounds good.
                        </div>
                    </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-slate-700">
                    <div className="relative">
                        <input type="text" placeholder="Type a message..." className="w-full pl-4 pr-12 py-3 text-slate-300 bg-slate-700 rounded-full focus:outline-none"/>
                        <button className="absolute inset-y-0 right-0 flex items-center justify-center w-12 h-12 text-white bg-emerald-600 rounded-full hover:bg-emerald-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Messages;
