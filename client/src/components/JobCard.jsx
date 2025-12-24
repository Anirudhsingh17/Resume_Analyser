import React from 'react';
import { Briefcase, MapPin, Clock, Bookmark } from 'lucide-react';

const JobCard = ({ job, onClick }) => {
    // Determine match score color
    const getMatchColor = (score) => {
        if (score >= 80) return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
        if (score >= 60) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
        if (score >= 40) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300';
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    };

    const formatPostedDate = (days) => {
        if (days === 0) return 'Today';
        if (days === 1) return 'Yesterday';
        if (days < 7) return `${days} days ago`;
        if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
        return `${Math.floor(days / 30)} months ago`;
    };

    return (
        <div
            onClick={() => onClick(job)}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer group"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {job.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 font-medium">{job.company}</p>
                </div>

                {/* Match Score Badge */}
                {job.matchScore !== undefined && (
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${getMatchColor(job.matchScore)}`}>
                        {job.matchScore}% Match
                    </div>
                )}
            </div>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    <span>{job.type}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatPostedDate(job.postedDaysAgo || 0)}</span>
                </div>
            </div>

            {/* Skills */}
            <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                    {job.skills && job.skills.slice(0, 4).map((skill, idx) => {
                        const isMatched = job.matchedSkills && job.matchedSkills.some(
                            ms => ms.toLowerCase() === skill.toLowerCase()
                        );

                        return (
                            <span
                                key={idx}
                                className={`px-2 py-1 rounded-md text-xs font-medium ${isMatched
                                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
                                        : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                                    }`}
                            >
                                {skill}
                            </span>
                        );
                    })}
                    {job.skills && job.skills.length > 4 && (
                        <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                            +{job.skills.length - 4} more
                        </span>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {job.salary}
                </span>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        // Handle bookmark
                    }}
                    className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                    <Bookmark className="w-5 h-5" />
                </button>
            </div>

            {/* Match Reason (if available) */}
            {job.matchReason && (
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400 italic">
                    {job.matchReason}
                </p>
            )}
        </div>
    );
};

export default JobCard;
