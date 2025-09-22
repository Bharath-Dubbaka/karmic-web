import React, { useState } from "react";
import { Menu, X, ArrowRight, ChevronDown, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   const { isDark, toggleTheme } = useTheme();

   return (
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
               {/* Logo */}
               <Link to="/" className="flex items-center">
                  <span className="text-5xl font-bold text-gray-900 dark:text-white">
                     karmi<span className="text-orange-500 font-extrabold">c</span>
                  </span>
               </Link>

               {/* Desktop Navigation */}
               <nav className="hidden md:flex items-center space-x-8">
                  <Link
                     to="/about"
                     className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                  >
                     About
                  </Link>

                  <Link
                     to="/contact"
                     className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                  >
                     Blog
                  </Link>
                  <Link
                     to="/about"
                     className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                  >
                     Testimonials
                  </Link>
               </nav>

               {/* Theme Toggle, CTA Button and Mobile Menu */}
               <div className="flex items-center space-x-4">
                  {/* Theme Toggle Button */}
                  <button
                     // onClick={toggleTheme}
                     className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                     aria-label="Toggle theme"
                  >
                     {isDark ? (
                        <Sun className="h-5 w-5" />
                     ) : (
                        <Moon className="h-5 w-5" />
                     )}
                  </button>

                  <Link
                     to="/contact"
                     className="hidden md:inline-flex bg-gray-900 dark:bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors items-center"
                  >
                     Contact us
                  </Link>
                  {/* Mobile menu button */}
                  <button
                     className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                     onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                     {isMenuOpen ? (
                        <X className="h-6 w-6" />
                     ) : (
                        <Menu className="h-6 w-6" />
                     )}
                  </button>
               </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
               <div className="md:hidden py-4 border-t border-gray-100 dark:border-gray-800">
                  <nav className="flex flex-col space-y-4">
                     <Link
                        to="/about"
                        className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                     >
                        For Companies
                     </Link>
                     <Link
                        to="/about"
                        className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                     >
                        For Talent
                     </Link>
                     <Link
                        to="/about"
                        className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                     >
                        About
                     </Link>
                     <Link
                        to="/contact"
                        className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                     >
                        Blog
                     </Link>
                     <button className="bg-gray-900 dark:bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors flex items-center justify-center">
                        Start Hiring <ArrowRight className="ml-2 h-4 w-4" />
                     </button>
                  </nav>
               </div>
            )}
         </div>
      </header>
   );
};

export default Header;
