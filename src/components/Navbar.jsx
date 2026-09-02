import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, LogOut, User, Menu, X, ChevronRight, Shield } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, signOut } = useAuth();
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

  return (
    <header className="sticky top-0 z-50 bg-[#070d1e]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors">
              <Activity className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-100 text-lg tracking-tight leading-none group-hover:text-cyan-300 transition-colors">
                EEG-HNAT
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
                Medical AI Research Platform
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <Link
              to="/"
              className={`transition-colors hover:text-cyan-400 ${
                isActive('/') ? 'text-cyan-400 font-semibold' : 'text-slate-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`transition-colors hover:text-cyan-400 ${
                isActive('/about') ? 'text-cyan-400 font-semibold' : 'text-slate-300'
              }`}
            >
              About
            </Link>

            {isAuthenticated && (
              <Link
                to="/detect"
                className={`transition-colors hover:text-cyan-400 ${
                  location.pathname.startsWith('/detect') || location.pathname.startsWith('/detection')
                    ? 'text-cyan-400 font-semibold'
                    : 'text-slate-300'
                }`}
              >
                Analysis Pipeline
              </Link>
            )}
          </nav>

          {/* User Auth / CTA Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-800/70 border border-slate-700/60 text-xs text-slate-200">
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="font-medium text-slate-300">{user?.name || 'Researcher'}</span>
                </div>
                <button
                  onClick={signOut}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDetectClick}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-md shadow-cyan-500/10 flex items-center space-x-1.5"
                >
                  <span>Detect Sleep Apnea</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/signin"
                  className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="px-3.5 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200 hover:border-slate-500 hover:bg-slate-800/50 transition-all"
                >
                  Sign Up
                </Link>
                <button
                  onClick={handleDetectClick}
                  className="px-4 py-2 text-sm font-medium rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-md shadow-cyan-500/10 flex items-center space-x-1.5"
                >
                  <span>Detect Sleep Apnea</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800 space-y-3">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800"
            >
              Home
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:bg-slate-800"
            >
              About
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/detect"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-cyan-400 hover:bg-slate-800"
                >
                  Analysis Pipeline
                </Link>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between px-3">
                  <span className="text-sm text-slate-300">{user?.name}</span>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="text-xs text-rose-400 font-medium"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <div className="pt-2 border-t border-slate-800 space-y-2 px-1">
                <Link
                  to="/signin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 text-sm font-medium rounded-lg border border-slate-700 text-slate-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 text-sm font-medium rounded-lg bg-slate-800 text-slate-100"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleDetectClick();
              }}
              className="w-full text-center px-4 py-2.5 text-sm font-medium rounded-lg bg-cyan-500 text-slate-950"
            >
              Detect Sleep Apnea
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
