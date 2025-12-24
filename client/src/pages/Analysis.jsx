import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, AlertTriangle, Briefcase, Zap, List, Download, Upload, FileText, X } from 'lucide-react';
import api from '../services/api';
import { useReactToPrint } from 'react-to-print';

const Analysis = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const componentRef = useRef(null);

    // State passed from upload or loaded (if we implemented fetching by ID)
    const [analysisData, setAnalysisData] = useState(location.state?.analysisData || null);
    const [parsedData, setParsedData] = useState(location.state?.parsedData || null);

    // Upload states
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState('');
    const [dragActive, setDragActive] = useState(false);

    const [jdText, setJdText] = useState('');
    const [jdMatchResult, setJdMatchResult] = useState(null);
    const [suggestions, setSuggestions] = useState(null);
    const [loadingSuggestions, setLoadingSuggestions] = useState(false);

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
        documentTitle: `Resume_Analysis_${parsedData?.name || 'Report'}`,
    });

    // File upload handlers
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        validateAndSetFile(file);
    };

    const validateAndSetFile = (file) => {
        if (!file) return;

        // Validate file type
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!validTypes.includes(file.type)) {
            setUploadError('Please upload a PDF or DOCX file');
            setSelectedFile(null);
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            setUploadError('File size must be less than 5MB');
            setSelectedFile(null);
            return;
        }

        setUploadError('');
        setSelectedFile(file);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const file = e.dataTransfer.files?.[0];
        validateAndSetFile(file);
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            setUploadError('Please select a file first');
            return;
        }

        setUploading(true);
        setUploadError('');

        try {
            // Step 1: Parse the resume
            const formData = new FormData();
            formData.append('resume', selectedFile);

            const parseResponse = await api.post('/resume/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            const parsed = parseResponse.data;

            // Step 2: Analyze the parsed resume
            const analyzeResponse = await api.post('/analysis/analyze', {
                text: parsed.rawText,
                parsedData: {
                    ...parsed,
                    fileName: selectedFile.name
                }
            });

            // Update state with results
            setParsedData({
                ...parsed,
                fileName: selectedFile.name
            });
            setAnalysisData(analyzeResponse.data);

        } catch (error) {
            console.error('Upload error:', error);
            setUploadError(
                error.response?.data?.error ||
                error.response?.data?.details ||
                'Failed to analyze resume. Please try again.'
            );
        } finally {
            setUploading(false);
        }
    };

    const handleReset = () => {
        setAnalysisData(null);
        setParsedData(null);
        setSelectedFile(null);
        setUploadError('');
        setJdMatchResult(null);
        setSuggestions(null);
    };

    // Show upload form if no analysis data
    if (!analysisData) {
        return (
            <div className="max-w-4xl mx-auto">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700 transition-colors">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4">
                            <Upload className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Analyze Your Resume
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Upload your resume to get AI-powered insights and ATS compatibility scores
                        </p>
                    </div>

                    {/* Drag and Drop Zone */}
                    <div
                        className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${dragActive
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/50'
                            }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            id="resume-upload"
                            className="hidden"
                            accept=".pdf,.docx"
                            onChange={handleFileChange}
                            disabled={uploading}
                        />

                        {selectedFile ? (
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-3 px-6 py-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <FileText className="w-6 h-6 text-blue-600" />
                                    <span className="font-medium text-gray-900 dark:text-white">
                                        {selectedFile.name}
                                    </span>
                                    <button
                                        onClick={() => setSelectedFile(null)}
                                        className="ml-2 text-gray-400 hover:text-red-500 transition-colors"
                                        disabled={uploading}
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {(selectedFile.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full">
                                    <Upload className="w-10 h-10 text-gray-400" />
                                </div>
                                <div>
                                    <label
                                        htmlFor="resume-upload"
                                        className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg cursor-pointer hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
                                    >
                                        Choose File
                                    </label>
                                    <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                                        or drag and drop your resume here
                                    </p>
                                </div>
                                <p className="text-xs text-gray-400 dark:text-gray-500">
                                    Supported formats: PDF, DOCX (Max 5MB)
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Error Message */}
                    {uploadError && (
                        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-red-800 dark:text-red-200">{uploadError}</p>
                        </div>
                    )}

                    {/* Upload Button */}
                    {selectedFile && (
                        <button
                            onClick={handleUpload}
                            disabled={uploading}
                            className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {uploading ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Analyzing Resume...
                                </>
                            ) : (
                                <>
                                    <Zap className="w-5 h-5" />
                                    Analyze Resume
                                </>
                            )}
                        </button>
                    )}

                    {/* Info Cards */}
                    <div className="grid md:grid-cols-3 gap-4 mt-8">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                            <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-1">
                                AI-Powered Analysis
                            </h3>
                            <p className="text-sm text-blue-700 dark:text-blue-300">
                                Get instant feedback on your resume content
                            </p>
                        </div>
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
                            <h3 className="font-semibold text-purple-900 dark:text-purple-200 mb-1">
                                ATS Compatibility
                            </h3>
                            <p className="text-sm text-purple-700 dark:text-purple-300">
                                Check how well your resume passes ATS systems
                            </p>
                        </div>
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
                            <h3 className="font-semibold text-green-900 dark:text-green-200 mb-1">
                                Actionable Tips
                            </h3>
                            <p className="text-sm text-green-700 dark:text-green-300">
                                Receive specific suggestions to improve
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const { analysis, ats } = analysisData;

    const handleGetSuggestions = async () => {
        setLoadingSuggestions(true);
        try {
            const res = await api.post('/analysis/suggestions', { text: parsedData.rawText });
            setSuggestions(res.data.improvements);
        } catch (err) {
            console.error(err);
            alert("Failed to get suggestions");
        } finally {
            setLoadingSuggestions(false);
        }
    };

    const handleMatchJD = async () => {
        if (!jdText) return;
        try {
            const res = await api.post('/analysis/match-jd', {
                resumeText: parsedData.rawText,
                jdText
            });
            setJdMatchResult(res.data);
        } catch (err) {
            console.error(err);
            alert("Failed to match JD");
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Download Button */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analysis Report</h1>
                <div className="flex gap-3">
                    <button
                        onClick={handleReset}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium shadow-md"
                    >
                        <Upload className="w-4 h-4" />
                        Analyze Another Resume
                    </button>
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md"
                    >
                        <Download className="w-4 h-4" />
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Printable Content */}
            <div ref={componentRef} className="print:bg-white print:p-8">
                {/* Header / ATS Score */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Resume Analysis Report</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{parsedData.name} | {parsedData.email}</p>
                        <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg text-blue-800 dark:text-blue-200">
                            <h3 className="font-semibold mb-1">Professional Summary</h3>
                            <p className="text-sm">{analysis.summary}</p>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center transition-colors duration-200">
                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">ATS Score</h3>
                        <div className="relative w-32 h-32 flex items-center justify-center">
                            {/* Simple CSS Circle or Gauge placeholder */}
                            <div className="absolute inset-0 rounded-full border-8 border-gray-100 dark:border-gray-700"></div>
                            <div
                                className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent animate-spin-slow"
                                style={{
                                    strokeDasharray: 251,
                                    strokeDashoffset: 251 - (251 * ats.atsScore) / 100
                                }}
                            >
                                {/* SVG Gauge Implementation is cleaner, but keeping simple for now */}
                            </div>
                            <span className="text-4xl font-bold text-primary dark:text-blue-400">{ats.atsScore}</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">out of 100</p>
                    </div>
                </div>

                {/* Skills & Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <Zap className="w-5 h-5 text-yellow-500 mr-2" /> Skills Identified
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <span className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 tracking-wider">Technical</span>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {analysis.skillCategories.technical.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm text-gray-700 dark:text-gray-200">{skill}</span>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <span className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 tracking-wider">Soft Skills</span>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {analysis.skillCategories.soft.map(skill => (
                                        <span key={skill} className="px-2 py-1 bg-green-50 dark:bg-green-900/30 rounded-md text-sm text-green-700 dark:text-green-300">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <Briefcase className="w-5 h-5 text-blue-500 mr-2" /> Experience Feedback
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                            {analysis.experienceFeedback}
                        </p>
                    </div>
                </div>

                {/* Actions: Suggestions & JD Match */}
                <div className="grid grid-cols-1 gap-6">
                    {/* Suggestions Section */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-800 dark:text-white flex items-center">
                                <List className="w-5 h-5 text-purple-500 mr-2" /> Improvement Suggestions
                            </h3>
                            {!suggestions && (
                                <button
                                    onClick={handleGetSuggestions}
                                    disabled={loadingSuggestions}
                                    className="px-4 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-purple-300"
                                >
                                    {loadingSuggestions ? "Generating..." : "Get AI Suggestions"}
                                </button>
                            )}
                        </div>

                        {suggestions && (
                            <div className="space-y-4">
                                {suggestions.map((item, idx) => (
                                    <div key={idx} className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-100 dark:border-yellow-900/30">
                                        <div className="mb-2">
                                            <span className="text-xs font-bold text-red-500 uppercase">Original</span>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 line-through">{item.original}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs font-bold text-green-600 uppercase">Suggested</span>
                                            <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">{item.suggested}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* JD Match Section */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Job Description Match
                        </h3>
                        <div className="flex flex-col md:flex-row gap-4">
                            <textarea
                                className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                rows="4"
                                placeholder="Paste Job Description here..."
                                value={jdText}
                                onChange={(e) => setJdText(e.target.value)}
                            />
                            <button
                                onClick={handleMatchJD}
                                disabled={!jdText}
                                className="px-6 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 font-medium h-auto py-2 md:py-0"
                            >
                                Check Match
                            </button>
                        </div>

                        {jdMatchResult && (
                            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
                                <div className="flex items-center space-x-4 mb-4">
                                    <span className="text-3xl font-bold text-gray-900 dark:text-white">{jdMatchResult.matchPercentage}%</span>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Match Score</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="text-xs font-bold text-green-600 uppercase mb-2">Matched Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {jdMatchResult.matchedSkills.map(s => (
                                                <span key={s} className="px-2 py-1 bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 text-xs rounded-full">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-red-500 uppercase mb-2">Missing Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {jdMatchResult.missingSkills.map(s => (
                                                <span key={s} className="px-2 py-1 bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 text-xs rounded-full">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analysis;
