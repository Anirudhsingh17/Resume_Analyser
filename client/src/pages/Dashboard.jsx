import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { BarChart, Clock, Award } from 'lucide-react';
import clsx from 'clsx';
import ScoreChart from '../components/ScoreChart';

const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [dashboardRes, historyRes] = await Promise.all([
                    api.get('/analysis/dashboard'),
                    api.get('/analysis/history')
                ]);
                setStats(dashboardRes.data);
                setHistory(historyRes.data);
            } catch (err) {
                console.error("Failed to load dashboard data", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <div className="text-center mt-20 dark:text-gray-300">Loading...</div>;

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* ... existing cards ... */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center transition-colors duration-200">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-primary dark:text-blue-400 mr-4">
                        <Award className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Latest ATS Score</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats?.latestScore || 0}</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center transition-colors duration-200">
                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400 mr-4">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Resumes Analyzed</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">{history.length}</p>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex items-center transition-colors duration-200">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400 mr-4">
                        <BarChart className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Average Score</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">
                            {history.length > 0
                                ? Math.round(history.reduce((a, b) => a + b.atsScore, 0) / history.length)
                                : 0
                            }
                        </p>
                    </div>
                </div>
            </div>

            {/* Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <ScoreChart history={history} />
                </div>
                {/* Potential missing skills or other widget here later */}
            </div>

            {/* History Table */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors duration-200">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white">Recent Analysis History</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">File Name</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ATS Score</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {history.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">No resumes processed yet.</td>
                                </tr>
                            ) : (
                                history.map((item) => (
                                    <tr
                                        key={item._id}
                                        onClick={async () => {
                                            try {
                                                const res = await api.get(`/analysis/${item._id}`);
                                                const resume = res.data;

                                                // Navigate to Analysis page with the loaded data
                                                navigate('/analysis', {
                                                    state: {
                                                        analysisData: {
                                                            analysis: resume.analysis,
                                                            ats: { atsScore: resume.atsScore }
                                                        },
                                                        parsedData: {
                                                            name: resume.name,
                                                            email: resume.email,
                                                            phone: resume.phone,
                                                            skills: resume.skills,
                                                            experience: resume.experience,
                                                            education: resume.education,
                                                            rawText: resume.rawText || ''
                                                        }
                                                    }
                                                });
                                            } catch (err) {
                                                console.error('Failed to load resume:', err);
                                                alert('Failed to load analysis');
                                            }
                                        }}
                                        className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
                                    >
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{item.fileName}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            <span className={clsx(
                                                "px-2 py-1 rounded-full text-xs font-semibold",
                                                item.atsScore >= 70 ? "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" :
                                                    item.atsScore >= 50 ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300" : "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300"
                                            )}>
                                                {item.atsScore}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">Analyzed</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
