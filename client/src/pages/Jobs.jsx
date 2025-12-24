import React, { useState, useEffect } from 'react';
import { Search, Filter, Briefcase, MapPin } from 'lucide-react';
import api from '../services/api';
import JobCard from '../components/JobCard';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        location: '',
        type: '',
        experience: ''
    });
    const [selectedJob, setSelectedJob] = useState(null);
    const [dataSource, setDataSource] = useState('unknown'); // 'real' or 'mock'

    useEffect(() => {
        fetchRecommendations();
    }, []); // Only on mount - no keystroke triggers!

    const fetchRecommendations = async () => {
        setLoading(true);
        try {
            const res = await api.get('/jobs/recommendations');
            setJobs(res.data.recommendations || []);
            setDataSource(res.data.source || 'unknown');
        } catch (err) {
            console.error('Failed to fetch recommendations:', err);
            // Fallback: fetch all jobs if no resume found
            if (err.response?.status === 404) {
                fetchAllJobs();
            }
        } finally {
            setLoading(false);
        }
    };

    const fetchAllJobs = async () => {
        try {
            const res = await api.get('/jobs/search');
            setJobs(res.data.jobs || []);
            setDataSource(res.data.source || 'unknown');
        } catch (err) {
            console.error('Failed to fetch jobs:', err);
        }
    };

    const handleSearch = async () => {
        // Only called on button click or Enter key - NOT on every keystroke!
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (searchQuery) params.append('q', searchQuery);
            if (filters.location) params.append('location', filters.location);
            if (filters.type) params.append('type', filters.type);
            if (filters.experience) params.append('experience', filters.experience);

            const res = await api.get(`/jobs/search?${params.toString()}`);
            setJobs(res.data.jobs || []);
            setDataSource(res.data.source || 'unknown');
        } catch (err) {
            console.error('Search failed:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleJobClick = (job) => {
        setSelectedJob(job);
    };

    const closeModal = () => {
        setSelectedJob(null);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-400">Finding perfect matches for you...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Job Recommendations</h1>
                        {/* Data Source Badge */}
                        {dataSource === 'real' && (
                            <span className="px-3 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 text-xs font-semibold rounded-full">
                                🌐 Live Jobs
                            </span>
                        )}
                        {dataSource === 'mock' && (
                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full">
                                📝 Sample Jobs
                            </span>
                        )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        {jobs.length} opportunities matched to your profile
                    </p>
                </div>
            </div>

            {/* Search & Filters */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-200">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {/* Search Bar */}
                    <div className="md:col-span-2 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search jobs or companies..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-700 dark:text-white"
                        />
                    </div>

                    {/* Location Filter */}
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Location"
                            value={filters.location}
                            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-700 dark:text-white"
                        />
                    </div>

                    {/* Type Filter */}
                    <select
                        value={filters.type}
                        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">All Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                    </select>

                    {/* Experience Filter */}
                    <select
                        value={filters.experience}
                        onChange={(e) => setFilters({ ...filters, experience: e.target.value })}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-700 dark:text-white"
                    >
                        <option value="">All Levels</option>
                        <option value="Entry">Entry</option>
                        <option value="Mid">Mid-Level</option>
                        <option value="Senior">Senior</option>
                    </select>
                </div>

                <div className="mt-4 flex gap-3">
                    <button
                        onClick={handleSearch}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                        Search
                    </button>
                    <button
                        onClick={() => {
                            setSearchQuery('');
                            setFilters({ location: '', type: '', experience: '' });
                            fetchRecommendations();
                        }}
                        className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                    >
                        Clear
                    </button>
                </div>
            </div>

            {/* Job Grid */}
            {jobs.length === 0 ? (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                    <Briefcase className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No jobs found</h3>
                    <p className="text-gray-600 dark:text-gray-400">Try adjusting your filters or upload a resume to get personalized recommendations.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job) => (
                        <JobCard key={job.id} job={job} onClick={handleJobClick} />
                    ))}
                </div>
            )}

            {/* Job Details Modal */}
            {selectedJob && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
                    onClick={closeModal}
                >
                    <div
                        className="bg-white dark:bg-gray-800 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{selectedJob.title}</h2>
                                <p className="text-lg text-gray-600 dark:text-gray-400">{selectedJob.company}</p>
                            </div>
                            <button
                                onClick={closeModal}
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl"
                            >
                                ×
                            </button>
                        </div>

                        {/* Match Score */}
                        {selectedJob.matchScore !== undefined && (
                            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-gray-900 dark:text-white">Match Score</span>
                                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{selectedJob.matchScore}%</span>
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedJob.matchReason}</p>
                            </div>
                        )}

                        {/* Details */}
                        <div className="space-y-4 mb-6">
                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                <MapPin className="w-5 h-5" />
                                <span>{selectedJob.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                <Briefcase className="w-5 h-5" />
                                <span>{selectedJob.type} • {selectedJob.experience} Level</span>
                            </div>
                            <div>
                                <span className="text-2xl font-bold text-gray-900 dark:text-white">{selectedJob.salary}</span>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Job Description</h3>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{selectedJob.description}</p>
                        </div>

                        {/* Skills */}
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Required Skills</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {selectedJob.matchedSkills && selectedJob.matchedSkills.length > 0 && (
                                    <div>
                                        <h4 className="text-sm font-semibold text-green-600 dark:text-green-400 mb-2">✓ Your Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedJob.matchedSkills.map((skill, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 rounded-md text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {selectedJob.missingSkills && selectedJob.missingSkills.length > 0 && (
                                    <div>
                                        <h4 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">To Learn</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedJob.missingSkills.map((skill, idx) => (
                                                <span key={idx} className="px-2 py-1 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 rounded-md text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Apply Button */}
                        <button
                            onClick={() => window.open(selectedJob.url, '_blank')}
                            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                        >
                            Apply Now
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Jobs;
