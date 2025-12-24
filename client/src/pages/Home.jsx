import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Upload,
    Sparkles,
    Target,
    FileCheck,
    Brain,
    TrendingUp,
    Shield,
    ChevronDown,
    Github,
    Twitter,
    Linkedin,
    Mail
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const [expandedFaq, setExpandedFaq] = useState(null);

    const features = [
        {
            icon: Brain,
            title: 'AI-Powered Rewriting',
            description: 'Get your resume rewritten by ChatGPT 4.0 with tailored prompts and fine-tuned models based on your experience and target job.'
        },
        {
            icon: Target,
            title: 'ATS Compatibility Check',
            description: 'We reverse-engineered the most popular applicant tracking systems to ensure your resume passes automated screening.'
        },
        {
            icon: Sparkles,
            title: 'Content Suggestions',
            description: 'Receive intelligent content suggestions based on the sections your resume currently has and the job you\'re applying for.'
        },
        {
            icon: FileCheck,
            title: 'Resume Summary Generation',
            description: 'Generate compelling resume summaries or objectives based on your experience to catch recruiters\' attention.'
        },
        {
            icon: TrendingUp,
            title: 'Skills Optimization',
            description: 'Get skills suggestions based on your industry and target role. Omit buzzwords, filler words, and irrelevant content.'
        },
        {
            icon: Shield,
            title: 'Keyword Analysis',
            description: 'Identify and optimize keywords connected to the job description to ensure your resume is tailored and readable.'
        }
    ];

    const faqs = [
        {
            question: 'How does the AI analysis work?',
            answer: 'Our AI uses ChatGPT 4.0 combined with custom-trained models to analyze your resume structure, content, and ATS compatibility. It provides actionable feedback on formatting, keywords, skills, and overall presentation to maximize your chances of landing interviews.'
        },
        {
            question: 'Is my data secure and private?',
            answer: 'Absolutely. We take data security seriously. Your resume is encrypted during upload and storage. We never share your personal information with third parties, and you can delete your data at any time from your dashboard.'
        },
        {
            question: 'What file formats are supported?',
            answer: 'We currently support PDF and DOCX (Microsoft Word) formats. Files must be under 5MB in size. We recommend using PDF for the best parsing accuracy.'
        },
        {
            question: 'How accurate is the ATS scoring?',
            answer: 'Our ATS compatibility checker is based on reverse-engineering the most popular applicant tracking systems used by companies. While no tool can guarantee 100% accuracy, our scoring system provides reliable insights into how well your resume will perform in automated screening.'
        },
        {
            question: 'Do I need an account to use the analyzer?',
            answer: 'You can analyze your resume once without an account. However, creating a free account allows you to save your analysis history, track improvements over time, and access personalized job recommendations.'
        }
    ];

    const toggleFaq = (index) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20 pt-20 pb-32">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute w-96 h-96 -top-48 -left-48 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
                </div>

                <div className="container max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-700 dark:text-blue-300 text-sm font-semibold mb-6">
                                <Sparkles className="w-4 h-4" />
                                Powered by ChatGPT 4.0
                            </div>

                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                                Rewrite your resume with{' '}
                                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    AI
                                </span>
                            </h1>

                            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
                                Get your resume rewritten by the world's best AI engine in combination with tailored prompts and a fine-tuned model based on your resume and the job you're applying for to save time.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-3 text-left">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                    </div>
                                    <div>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            Receive <strong>content suggestions</strong> based on the sections your resume currently has
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 text-left">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                    </div>
                                    <div>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            Generate a <strong>resume summary</strong> or objective based on your experience
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 text-left">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                    </div>
                                    <div>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            Get <strong>skills suggestions</strong> based on the industry you're applying for
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 text-left">
                                    <div className="mt-1 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-green-600"></div>
                                    </div>
                                    <div>
                                        <p className="text-gray-700 dark:text-gray-300">
                                            Omit <strong>buzzwords, filler words</strong>, and irrelevant content
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <button
                                    onClick={() => navigate('/analysis')}
                                    className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-xl shadow-blue-200 dark:shadow-blue-900/30 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                                >
                                    <Upload className="w-5 h-5" />
                                    Analyze Your Resume
                                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                                </button>
                                <button
                                    onClick={() => navigate(isAuthenticated ? '/dashboard' : '/signup')}
                                    className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-semibold rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all hover:scale-105 active:scale-95"
                                >
                                    {isAuthenticated ? 'View Dashboard' : 'Sign Up Free'}
                                </button>
                            </div>
                        </div>

                        {/* Right Content - Visual Mockup */}
                        <div className="relative hidden lg:block">
                            <div className="relative transform hover:scale-105 transition-transform duration-500">
                                {/* Glassmorphism Card */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 dark:from-gray-800/40 dark:to-gray-800/10 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-gray-700/50 shadow-2xl"></div>

                                {/* Content */}
                                <div className="relative p-8 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">ATS Score</h3>
                                        <div className="text-4xl font-extrabold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                                            94%
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-700 dark:text-gray-300 font-medium">Keywords Match</span>
                                                <span className="text-gray-900 dark:text-white font-bold">18/20</span>
                                            </div>
                                            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div className="h-full w-[90%] bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-700 dark:text-gray-300 font-medium">Format Score</span>
                                                <span className="text-gray-900 dark:text-white font-bold">Excellent</span>
                                            </div>
                                            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div className="h-full w-[95%] bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-700 dark:text-gray-300 font-medium">Skills Relevance</span>
                                                <span className="text-gray-900 dark:text-white font-bold">Strong</span>
                                            </div>
                                            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div className="h-full w-[88%] bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                                            <FileCheck className="w-5 h-5" />
                                            <span className="font-semibold">Ready for ATS systems</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white dark:bg-gray-900 transition-colors">
                <div className="container max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                            Powerful Features
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Everything you need to create a winning resume that stands out to recruiters and passes ATS screening
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className="group p-8 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                >
                                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg">
                                        <Icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50/30 dark:from-gray-900 dark:to-blue-900/10 transition-colors">
                <div className="container max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            Got questions? We've got answers
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all hover:shadow-lg"
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                                >
                                    <span className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        className={`w-5 h-5 text-gray-500 transition-transform flex-shrink-0 ${expandedFaq === index ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${expandedFaq === index ? 'max-h-96' : 'max-h-0'
                                        }`}
                                >
                                    <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700">
                                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-10"></div>

                <div className="container max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                        Ready to land your dream job?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                        Join thousands of job seekers who have improved their resumes with our AI-powered analyzer
                    </p>
                    <button
                        onClick={() => navigate('/analysis')}
                        className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition-all shadow-xl hover:scale-105 active:scale-95 inline-flex items-center gap-2"
                    >
                        <Upload className="w-5 h-5" />
                        Get Started for Free
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
                <div className="container max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        {/* Brand Column */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                                    <Sparkles className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-white">Resume AI</span>
                            </div>
                            <p className="text-gray-400 mb-6 leading-relaxed">
                                AI-powered resume analysis and optimization to help you land your dream job faster.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                                    <Github className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                                    <Mail className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Product Column */}
                        <div>
                            <h3 className="text-white font-bold text-lg mb-4">Product</h3>
                            <ul className="space-y-3">
                                <li>
                                    <button onClick={() => navigate('/')} className="hover:text-white transition-colors">
                                        Features
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => navigate('/analysis')} className="hover:text-white transition-colors">
                                        Analyze Resume
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => navigate('/jobs')} className="hover:text-white transition-colors">
                                        Job Matching
                                    </button>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Pricing
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Company Column */}
                        <div>
                            <h3 className="text-white font-bold text-lg mb-4">Company</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Blog
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Careers
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Contact
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Legal Column */}
                        <div>
                            <h3 className="text-white font-bold text-lg mb-4">Legal</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Terms of Service
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Cookie Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        GDPR
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-gray-400 text-sm">
                                © {new Date().getFullYear()} Resume AI. All rights reserved.
                            </p>
                            <p className="text-gray-400 text-sm">
                                Built with ❤️ using ChatGPT 4.0
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
