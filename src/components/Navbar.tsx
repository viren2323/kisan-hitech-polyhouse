import { Link, useLocation } from 'react-router-dom';
import { Sprout } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <Sprout className="h-8 w-8 text-green-600 group-hover:text-green-700 transition-colors" />
            <span className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors">
              Kisan Hitech Polyhouse
            </span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'text-green-600 bg-green-50'
                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/about')
                  ? 'text-green-600 bg-green-50'
                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/contact')
                  ? 'text-green-600 bg-green-50'
                  : 'text-gray-700 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="md:hidden flex space-x-4">
            <Link
              to="/"
              className={`px-2 py-1 text-xs font-medium ${
                isActive('/') ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`px-2 py-1 text-xs font-medium ${
                isActive('/about') ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`px-2 py-1 text-xs font-medium ${
                isActive('/contact') ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
