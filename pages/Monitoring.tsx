
import React from 'react';
import { MOCK_SUBMISSIONS, MOCK_USERS } from '../constants';
import { Submission } from '../types';

const SubmissionCard: React.FC<{ submission: Submission }> = ({ submission }) => {
  const user = MOCK_USERS.find(u => u.id === submission.userId);
  if (!user) return null;

  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <img src={user.profilePhotoUrl} alt={user.firstName} className="w-10 h-10 rounded-full mr-4" />
          <div>
            <p className="font-semibold text-white">{user.firstName} {user.lastName}</p>
            <p className="text-sm text-slate-400">{user.team}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">{new Date(submission.timestamp).toLocaleString()}</p>
          <p className="font-bold text-emerald-400">{submission.totalPoints} Points</p>
        </div>
      </div>
      <div className="space-y-3">
        {submission.answers.map(answer => (
          <div key={answer.questionId} className="text-sm">
            <p className="font-medium text-slate-400">Q{answer.questionId.substring(1)}</p>
            <p className="text-slate-200 bg-slate-700 p-2 rounded-md whitespace-pre-wrap">{String(answer.value)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Monitoring: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">Real-time Monitoring</h1>
      <p className="text-slate-400 mb-6">Viewing submissions for today, {new Date().toLocaleDateString()}.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_SUBMISSIONS.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(sub => (
          <SubmissionCard key={sub.id} submission={sub} />
        ))}
      </div>
    </div>
  );
};

export default Monitoring;
