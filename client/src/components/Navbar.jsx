import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { FileText, LogOut, User, Moon, Sun } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800 transition-colors duration-200">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center space-x-2 text-primary font-bold text-xl dark:text-blue-400">
                    <FileText className="w-6 h-6" />
                    <span>ResumeAnalyzer</span>
                </Link>

                <div className="flex items-center space-x-6">
                    <button
                        onClick={toggleTheme}
                        className="p-2 mr-2 text-gray-500 hover:text-primary transition-colors focus:outline-none"
                        aria-label="Toggle Dark Mode"
                    >
                        {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
                    </button>
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-blue-400 transition-colors font-medium">
                                Dashboard
                            </Link>
                            <Link to="/jobs" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-blue-400 transition-colors font-medium">
                                Jobs
                            </Link>
                            <div className="flex items-center space-x-3">
                                <span className="text-sm text-gray-500 hidden md:block">
                                    Hello, {user?.username}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-primary transition-colors font-medium dark:text-gray-300 dark:hover:text-blue-400">
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
