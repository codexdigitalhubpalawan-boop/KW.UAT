
import React, { useState } from 'react';
import { User, Role, Module } from '../types';
import { MOCK_USERS, MOCK_SUBMISSIONS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Page } from '../components/layout/AppLayout';
import { MonitoringIcon, UATIcon } from '../components/icons';

interface DashboardProps {
  user: User;
  setCurrentPage: (page: Page) => void;
  selectModule: (module: Module) => void;
}

// FIX: Changed JSX.Element to React.ReactElement to resolve issue with JSX namespace not being found.
const DashboardCard: React.FC<{ title: string; value: string; icon: React.ReactElement }> = ({ title, value, icon }) => (
  <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
    <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-full">
      {icon}
    </div>
  </div>
);

const AttendanceChart = () => {
    const data = [
        { name: 'Present', value: MOCK_USERS.length - 1 },
        { name: 'Absent', value: 1 },
    ];
    const COLORS = ['#10b981', '#ef4444'];
    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 h-80">
            <h3 className="font-semibold text-lg mb-4 text-white">Today's Attendance</h3>
            <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie data={data} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}/>
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

const SubmissionsChart = () => {
    const data = [
        { name: 'Mon', submissions: 3 },
        { name: 'Tue', submissions: 2 },
        { name: 'Wed', submissions: 4 },
        { name: 'Thu', submissions: 3 },
        { name: 'Fri', submissions: 5 },
        { name: 'Sat', submissions: 1 },
        { name: 'Sun', submissions: 0 },
    ];
    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 h-80">
            <h3 className="font-semibold text-lg mb-4 text-white">Weekly Submissions</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" tick={{ fill: '#94a3b8' }}/>
                    <YAxis tick={{ fill: '#94a3b8' }}/>
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}/>
                    <Legend />
                    <Bar dataKey="submissions" fill="#10b981" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

const UserPerformanceChart = () => {
    const userScores = MOCK_USERS
        .filter(user => user.role !== Role.ADMIN) // Exclude admin from performance chart
        .map(user => {
            const userSubmissions = MOCK_SUBMISSIONS.filter(sub => sub.userId === user.id);
            const totalScore = userSubmissions.reduce((acc, sub) => acc + sub.totalPoints, 0);
            return {
                name: `${user.firstName} ${user.lastName.charAt(0)}.`,
                score: totalScore
            };
        })
        .filter(user => user.score > 0)
        .sort((a, b) => b.score - a.score);

    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 h-80">
            <h3 className="font-semibold text-lg mb-4 text-white">User Performance Ranking (KPIs)</h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userScores} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis type="number" tick={{ fill: '#94a3b8' }} />
                    <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8' }} width={80} />
                    <Tooltip 
                        cursor={{fill: 'rgba(16, 185, 129, 0.1)'}}
                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    />
                    <Bar dataKey="score" fill="#10b981" name="Total Score" background={{ fill: '#334155' }} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

const RecentActivity: React.FC = () => {
    return (
        <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 h-full">
            <h3 className="font-semibold text-lg mb-4 text-white">Recent Submissions</h3>
            <ul className="space-y-4">
                {MOCK_SUBMISSIONS.slice(0, 5).map(sub => {
                    const user = MOCK_USERS.find(u => u.id === sub.userId);
                    return user ? (
                        <li key={sub.id} className="flex items-center space-x-4">
                            <img src={user.profilePhotoUrl} alt={user.firstName} className="w-10 h-10 rounded-full"/>
                            <div>
                                <p className="font-medium text-white">{user.firstName} {user.lastName}</p>
                                <p className="text-sm text-slate-400">Submitted UAT - {new Date(sub.timestamp).toLocaleTimeString()}</p>
                            </div>
                        </li>
                    ) : null;
                })}
            </ul>
        </div>
    )
}

const AdminDashboard: React.FC = () => (
    <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <DashboardCard title="Total Users" value={MOCK_USERS.length.toString()} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.282-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.282.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
            <DashboardCard title="Daily Submissions" value={MOCK_SUBMISSIONS.filter(s => new Date(s.timestamp).toDateString() === new Date().toDateString()).length.toString()} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>} />
            <DashboardCard title="Attendance Today" value={`${MOCK_USERS.length - 1} / ${MOCK_USERS.length}`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
                 <SubmissionsChart />
            </div>
            <div className="lg:col-span-2">
                 <AttendanceChart />
            </div>
            <div className="lg:col-span-3">
                <UserPerformanceChart />
            </div>
            <div className="lg:col-span-2">
                <RecentActivity />
            </div>
        </div>
    </>
);

const UserDashboard: React.FC<{user: User; selectModule: (module: Module) => void;}> = ({user, selectModule}) => {
    const [isClockedIn, setIsClockedIn] = useState(false);
    const [clockInTime, setClockInTime] = useState<Date | null>(null);

    const handleClockIn = () => {
        setIsClockedIn(true);
        setClockInTime(new Date());
    };

    const handleClockOut = () => {
        // In a real app, you would record this time.
        setIsClockedIn(false);
    };

    // FIX: Explicitly type the icon prop to indicate it accepts a className.
    // This helps TypeScript's type inference for React.cloneElement.
    const ModuleCard: React.FC<{title: string; description: string; icon: React.ReactElement<{ className?: string }>, onClick: () => void}> = ({title, description, icon, onClick}) => (
        <div onClick={onClick} className="bg-slate-800 p-6 rounded-lg border border-slate-700 cursor-pointer hover:border-emerald-500 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-center mb-3">
                {React.cloneElement(icon, { className: 'w-7 h-7 mr-4 text-emerald-400' })}
                <h3 className="font-bold text-xl text-emerald-400">{title}</h3>
            </div>
            <p className="text-slate-400 pl-11">{description}</p>
        </div>
    );
    
    return (
        <div>
            <h2 className="text-2xl font-semibold text-white mb-4">Welcome back, {user.firstName}!</h2>
            
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 mb-6">
                <div className="flex flex-col sm:flex-row items-center justify-between">
                    <div className="mb-4 sm:mb-0 text-center sm:text-left">
                        <h3 className="font-semibold text-lg text-white">
                            {isClockedIn ? "You are clocked in." : "Ready to start your day?"}
                        </h3>
                        {isClockedIn && clockInTime && (
                            <p className="text-slate-400 mt-1">
                                Clocked in at: {clockInTime.toLocaleTimeString()}
                            </p>
                        )}
                    </div>
                    {!isClockedIn ? (
                         <button onClick={handleClockIn} className="w-full sm:w-auto px-6 py-2 font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 focus:outline-none transition-colors">
                            Clock In
                        </button>
                    ) : (
                         <button onClick={handleClockOut} className="w-full sm:w-auto px-6 py-2 font-semibold text-white bg-rose-600 rounded-md hover:bg-rose-500 focus:outline-none transition-colors">
                            Clock Out
                        </button>
                    )}
                </div>
            </div>

            <p className="text-slate-400 mb-4">Please select a module to complete your daily report:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ModuleCard title="UAT" description="Track your daily user activity and tasks." icon={<UATIcon />} onClick={() => selectModule(Module.UAT)} />
                <ModuleCard title="MONITORING" description="You daily monitoring activity and task." icon={<MonitoringIcon />} onClick={() => selectModule(Module.MONITORING)} />
            </div>
        </div>
    );
};

const Dashboard: React.FC<DashboardProps> = ({ user, setCurrentPage, selectModule }) => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>
      {user.role === Role.ADMIN ? <AdminDashboard /> : <UserDashboard user={user} selectModule={selectModule} />}
    </div>
  );
};

export default Dashboard;
