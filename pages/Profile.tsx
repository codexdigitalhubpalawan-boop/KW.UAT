
import React from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

const ProfileField: React.FC<{ label: string; value?: string }> = ({ label, value }) => (
    <div>
        <label className="block text-sm font-medium text-slate-400">{label}</label>
        <input 
            type="text" 
            value={value || ''} 
            readOnly 
            className="mt-1 w-full px-3 py-2 text-slate-200 bg-slate-700 border border-slate-600 rounded-md cursor-not-allowed"
        />
    </div>
);

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">My Profile</h1>
      
      <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
          <div className="flex flex-col md:flex-row items-center">
              <div className="relative mb-6 md:mb-0 md:mr-8">
                  <img src={user.profilePhotoUrl} alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-emerald-500" />
                  <button className="absolute bottom-0 right-0 bg-slate-600 p-2 rounded-full hover:bg-slate-500 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>
                  </button>
              </div>
              <div className="text-center md:text-left">
                  <h2 className="text-3xl font-bold text-white">{user.firstName} {user.lastName}</h2>
                  <p className="text-lg text-emerald-400">{user.role}</p>
                  <p className="text-slate-400">{user.team} Team</p>
              </div>
          </div>

          <div className="border-t border-slate-700 my-8"></div>
          
          <h3 className="text-xl font-semibold text-white mb-6">Personal Information</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProfileField label="First Name" value={user.firstName} />
              <ProfileField label="Last Name" value={user.lastName} />
              <ProfileField label="Username" value={user.username} />
              <ProfileField label="Email Address" value={user.email} />
              <ProfileField label="Birthday" value={new Date(user.birthday).toLocaleDateString()} />
              <div className="md:col-span-2">
                <ProfileField label="Address" value={user.address} />
              </div>
          </div>
          
          <div className="mt-8">
              <button className="px-6 py-2 font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 focus:outline-none">
                  Edit Profile
              </button>
          </div>
      </div>
    </div>
  );
};

export default Profile;
