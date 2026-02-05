
import React, { useState } from 'react';
import { Team } from '../types';

interface AuthPageProps {
  login: (email: string, pass:string) => boolean;
}

const AuthPage: React.FC<AuthPageProps> = ({ login }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('admin@uat.com');
  const [password, setPassword] = useState('password123');
  
  // Registration form state
  const [regData, setRegData] = useState({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      team: Team.MONITORING
  });

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(email, password);
    if (!success) {
      setError('Invalid email or password.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      // Mock registration
      console.log('Registering user:', regData);
      alert('Registration successful! Please log in.');
      setIsLoginView(true);
  }

  const commonInputClasses = "w-full px-4 py-2 text-slate-200 bg-slate-700 border border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500";
  const commonButtonClasses = "w-full px-4 py-2 font-semibold text-white transition-colors duration-200 transform rounded-md focus:outline-none";

  const LoginView = () => (
    <form onSubmit={handleLoginSubmit}>
        <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-slate-400">Email Address</label>
            <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={commonInputClasses} 
                required 
            />
        </div>
        <div className="mb-6">
            <label className="block mb-2 text-sm font-medium text-slate-400">Password</label>
            <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={commonInputClasses} 
                required 
            />
        </div>
        {error && <p className="text-red-500 text-xs mb-4">{error}</p>}
        <button type="submit" className={`${commonButtonClasses} bg-emerald-600 hover:bg-emerald-500`}>
            Sign In
        </button>
        <div className="mt-4 text-center">
            <p className="text-sm text-slate-400">
                Don't have an account?{' '}
                <a href="#" onClick={(e) => {e.preventDefault(); setIsLoginView(false); setError('');}} className="font-medium text-emerald-400 hover:underline">
                    Register here
                </a>
            </p>
        </div>
    </form>
  );

  const RegisterView = () => (
      <form onSubmit={handleRegisterSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="First Name" onChange={(e) => setRegData({...regData, firstName: e.target.value})} className={commonInputClasses} required />
              <input type="text" placeholder="Last Name" onChange={(e) => setRegData({...regData, lastName: e.target.value})} className={commonInputClasses} required />
          </div>
          <div className="mb-4">
            <input type="email" placeholder="Email Address" onChange={(e) => setRegData({...regData, email: e.target.value})} className={commonInputClasses} required />
          </div>
          <div className="mb-4">
            <input type="password" placeholder="Password" onChange={(e) => setRegData({...regData, password: e.target.value})} className={commonInputClasses} required />
          </div>
          <div className="mb-6">
             <select onChange={(e) => setRegData({...regData, team: e.target.value as Team})} className={commonInputClasses}>
                {Object.values(Team).map(team => <option key={team} value={team}>{team}</option>)}
             </select>
          </div>
          <button type="submit" className={`${commonButtonClasses} bg-emerald-600 hover:bg-emerald-500`}>
              Create Account
          </button>
           <div className="mt-4 text-center">
            <p className="text-sm text-slate-400">
                Already have an account?{' '}
                <a href="#" onClick={(e) => {e.preventDefault(); setIsLoginView(true); setError('');}} className="font-medium text-emerald-400 hover:underline">
                    Sign in
                </a>
            </p>
        </div>
      </form>
  );

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 space-y-6 bg-slate-800 rounded-lg shadow-lg border border-slate-700">
        <h1 className="text-3xl font-bold text-center text-white">
          KW | <span className="text-emerald-400">UAT System</span>
        </h1>
        <p className="text-center text-slate-400">{isLoginView ? 'Sign in to your account' : 'Create a new account'}</p>
        
        {isLoginView ? <LoginView /> : <RegisterView />}
      </div>
    </div>
  );
};

export default AuthPage;
