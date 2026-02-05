
import React, { useState } from 'react';
import { User, Role, Question, QuestionType, Answer, Module } from '../types';
import { MOCK_QUESTIONNAIRE } from '../constants';

interface UATProps {
  user: User;
  module: Module | null;
}

const QuestionnaireForm: React.FC<{module: Module | null}> = ({ module }) => {
    const [answers, setAnswers] = useState<Answer[]>([]);

    if (!module) {
        return (
            <div className="bg-slate-800 p-8 rounded-lg border border-slate-700 text-center">
                <h2 className="text-2xl font-bold text-white mb-4">No Module Selected</h2>
                <p className="text-slate-400">Please go back to the dashboard and select either UAT or Monitoring to proceed.</p>
            </div>
        );
    }
    
    const questionsForModule = MOCK_QUESTIONNAIRE.filter(q => q.module === module);

    const handleAnswerChange = (questionId: string, value: string | File) => {
        setAnswers(prev => {
            const existingAnswerIndex = prev.findIndex(a => a.questionId === questionId);
            if(existingAnswerIndex > -1) {
                const newAnswers = [...prev];
                newAnswers[existingAnswerIndex] = { questionId, value };
                return newAnswers;
            }
            return [...prev, { questionId, value }];
        });
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the 'answers' state to your backend
        console.log(`Submitting ${module} answers:`, answers);
        alert(`Your daily ${module} report has been submitted successfully!`);
    }

    const renderQuestionInput = (question: Question) => {
        switch (question.type) {
            case QuestionType.TEXT:
                return <textarea rows={3} onChange={(e) => handleAnswerChange(question.id, e.target.value)} className="w-full mt-2 px-3 py-2 text-slate-200 bg-slate-700 border border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Your answer..."></textarea>
            case QuestionType.URL:
                return <input type="url" onChange={(e) => handleAnswerChange(question.id, e.target.value)} className="w-full mt-2 px-3 py-2 text-slate-200 bg-slate-700 border border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="https://..." />
            case QuestionType.SCREENSHOT:
                return <input type="file" accept="image/*" onChange={(e) => e.target.files && handleAnswerChange(question.id, e.target.files[0])} className="w-full mt-2 text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"/>
            default:
                return null;
        }
    }

    return (
        <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Daily {module} Questionnaire - {new Date().toLocaleDateString()}</h2>
            <div className="space-y-6">
                {questionsForModule.map((q, index) => (
                    <div key={q.id}>
                        <label className="block text-md font-medium text-slate-300">
                            {index + 1}. {q.text}
                        </label>
                        {renderQuestionInput(q)}
                    </div>
                ))}
            </div>
            <div className="mt-8">
                <button type="submit" className="w-full md:w-auto px-6 py-3 font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500 transition-colors">
                    Submit Today's Report
                </button>
            </div>
        </form>
    );
};

const AdminUATView: React.FC<{ module: Module | null }> = ({ module }) => {
    // In a real app, this state would be managed with API calls
    const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONNAIRE);

    const filteredQuestions = module ? questions.filter(q => q.module === module) : questions;
    const title = module ? `Manage ${module} Questions` : "Manage All Questionnaires";

    return (
        <div className="bg-slate-800 p-8 rounded-lg border border-slate-700">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">{title}</h2>
                 <button className="px-4 py-2 font-semibold text-white bg-emerald-600 rounded-md hover:bg-emerald-500 focus:outline-none">
                    Add Question
                </button>
            </div>
            <div className="space-y-4">
                {filteredQuestions.length > 0 ? filteredQuestions.map(q => (
                    <div key={q.id} className="bg-slate-700 p-4 rounded-md flex justify-between items-center">
                        <div>
                            <p className="font-medium text-white">{q.text}</p>
                            <p className="text-sm text-slate-400 capitalize">Module: {q.module.toLowerCase()} | Type: {q.type} | Points: {q.points}</p>
                        </div>
                        <div className="space-x-2">
                             <button className="text-slate-400 hover:text-white">Edit</button>
                             <button className="text-red-500 hover:text-red-400">Delete</button>
                        </div>
                    </div>
                )) : (
                    <p className="text-slate-400 text-center py-4">No questions found for this module. Select a category or add a new question.</p>
                )}
            </div>
        </div>
    )
}

const UAT: React.FC<UATProps> = ({ user, module }) => {
  const pageTitle = user.role === Role.ADMIN
    ? "Questionnaire Management"
    : module
    ? `${module} Questionnaire`
    : "UAT (User Activity Tracker)";

  return (
    <div>
        <h1 className="text-3xl font-bold text-white mb-6">{pageTitle}</h1>
        {user.role === Role.ADMIN ? <AdminUATView module={module} /> : <QuestionnaireForm module={module} />}
    </div>
  );
};

export default UAT;
