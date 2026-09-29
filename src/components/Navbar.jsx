import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Activity, Menu, X, ChevronRight, User, LogOut, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleDetectClick = () => {
    if (isAuthenticated) {
      navigate('/detect');
    } else {
      navigate('/signin', { state: { from: { pathname: '/detect' } } });
    }
  };

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#070d1e]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-lg bg-[#1e3a8a] dark:bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-800 transition-colors">
              <Activity className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-[#0f172a] dark:text-white text-lg tracking-tight leading-none group-hover:text-[#1e3a8a] dark:group-hover:text-cyan-400 transition-colors">
                EEG-HNAT
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider uppercase pt-0.5">
                Sleep Apnea Framework
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <Link
              to="/"
              className={`transition-colors hover:text-[#1e3a8a] dark:hover:text-cyan-400 ${
                isActive('/') ? 'text-[#1e3a8a] dark:text-cyan-400 font-bold border-b-2 border-[#1e3a8a] dark:border-cyan-400 pb-1' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`transition-colors hover:text-[#1e3a8a] dark:hover:text-cyan-400 ${
                isActive('/about') ? 'text-[#1e3a8a] dark:text-cyan-400 font-bold border-b-2 border-[#1e3a8a] dark:border-cyan-400 pb-1' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              About
            </Link>
            <Link
              to="/detect"
              className={`transition-colors hover:text-[#1e3a8a] dark:hover:text-cyan-400 ${
                isActive('/detect') ? 'text-[#1e3a8a] dark:text-cyan-400 font-bold border-b-2 border-[#1e3a8a] dark:border-cyan-400 pb-1' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              EEG Analysis
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-3 pl-2 border-l border-slate-200 dark:border-slate-800">
                <div className="flex items-center space-x-2 text-xs font-medium text-[#1e3a8a] dark:text-cyan-300 bg-blue-50 dark:bg-cyan-950/60 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-cyan-800/60">
                  <User className="w-3.5 h-3.5 text-[#1e3a8a] dark:text-cyan-400" />
                  <span>{user?.name || 'Researcher'}</span>
                </div>
                <button
                  onClick={handleSignOut}
                  title="Sign Out"
                  className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/signin"
                className={`transition-colors hover:text-[#1e3a8a] dark:hover:text-cyan-400 ${
                  isActive('/signin') ? 'text-[#1e3a8a] dark:text-cyan-400 font-bold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Sign In
              </Link>
            )}

            {/* Light / Dark Mode Explicit Segmented Pill */}
            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/80 shadow-inner">
              <button
                onClick={() => setTheme('light')}
                type="button"
                className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  theme === 'light'
                    ? 'bg-white text-[#1e3a8a] shadow-sm border border-slate-200'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="Switch to Light Mode"
              >
                <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-amber-500 fill-amber-400' : 'text-slate-400'}`} />
                <span>Light</span>
              </button>
              <button
                onClick={() => setTheme('dark')}
                type="button"
                className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  theme === 'dark'
                    ? 'bg-blue-600 text-white shadow-sm border border-blue-500'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
                title="Switch to Dark Mode"
              >
                <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-cyan-300 fill-cyan-300' : 'text-slate-400'}`} />
                <span>Dark</span>
              </button>
            </div>
          </nav>

          {/* CTA Action - Navy Blue Button */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={handleDetectClick}
              className="px-4 py-2 text-sm font-bold rounded-lg bg-[#1e3a8a] hover:bg-blue-800 text-white transition-all shadow-sm flex items-center space-x-1.5"
            >
              <span>Detect Sleep Apnea</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu & Theme Controls */}
          <div className="md:hidden flex items-center space-x-2">
            <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setTheme('light')}
                className={`p-1.5 rounded-md ${theme === 'light' ? 'bg-white text-[#1e3a8a] shadow-sm' : 'text-slate-400'}`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`p-1.5 rounded-md ${theme === 'dark' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400'}`}
              >
                <Moon className="w-4 h-4 text-cyan-300" />
              </button>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 space-y-3 bg-white dark:bg-[#070d1e]">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              About
            </Link>
            <Link
              to="/detect"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              EEG Analysis
            </Link>
            
            {isAuthenticated ? (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="px-3 text-xs text-[#1e3a8a] dark:text-cyan-300 font-medium">
                  Signed in as: <strong>{user?.name}</strong>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleSignOut();
                  }}
                  className="w-full text-left px-3 py-2 rounded-md text-base font-semibold text-rose-600 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/signin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDetectClick();
              }}
              className="w-full text-center px-4 py-2.5 text-sm font-bold rounded-lg bg-[#1e3a8a] text-white"
            >
              Detect Sleep Apnea
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
