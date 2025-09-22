import React, { useState } from "react";
import { Menu, X, ArrowRight, ChevronDown, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [isCompaniesDropdownOpen, setIsCompaniesDropdownOpen] =
      useState(false);
   const [isTalentDropdownOpen, setIsTalentDropdownOpen] = useState(false);
   const { isDark, toggleTheme } = useTheme();

   return (
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
               {/* Logo */}
               <Link to="/" className="flex items-center">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                     karmi
                     <span className="text-orange-500 font-extrabold">k</span>
                  </span>
               </Link>

               {/* Desktop Navigation */}
               <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
                  <Link
                     to="/about"
                     className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors text-sm xl:text-base"
                  >
                     About
                  </Link>

                  {/* For Companies Dropdown */}
                  <div className="relative">
                     <button
                        className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center text-sm xl:text-base"
                        onMouseEnter={() => setIsCompaniesDropdownOpen(true)}
                        onMouseLeave={() => setIsCompaniesDropdownOpen(false)}
                     >
                        For Companies
                        <ChevronDown className="ml-1 h-4 w-4" />
                     </button>

                     {isCompaniesDropdownOpen && (
                        <div
                           className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
                           onMouseEnter={() => setIsCompaniesDropdownOpen(true)}
                           onMouseLeave={() =>
                              setIsCompaniesDropdownOpen(false)
                           }
                        >
                           <Link
                              to="/marketing"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Marketing
                           </Link>
                           <Link
                              to="/content"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              SEO/Content
                           </Link>
                           <Link
                              to="/webdevelopment"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Web Development
                           </Link>
                           <Link
                              to="/webdesign"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Web Design
                           </Link>
                           <Link
                              to="/leadgeneration"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Lead Generation
                           </Link>
                        </div>
                     )}
                  </div>

                  {/* Careers Dropdown */}
                  <div className="relative">
                     <button
                        className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center text-sm xl:text-base"
                        onMouseEnter={() => setIsTalentDropdownOpen(true)}
                        onMouseLeave={() => setIsTalentDropdownOpen(false)}
                     >
                        Careers
                        <ChevronDown className="ml-1 h-4 w-4" />
                     </button>

                     {isTalentDropdownOpen && (
                        <div
                           className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
                           onMouseEnter={() => setIsTalentDropdownOpen(true)}
                           onMouseLeave={() => setIsTalentDropdownOpen(false)}
                        >
                           <Link
                              to="/apply"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Apply as Developer
                           </Link>
                           <Link
                              to="/apply"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Apply as Designer
                           </Link>
                           <Link
                              to="/apply"
                              className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                           >
                              Freelance Projects
                           </Link>
                        </div>
                     )}
                  </div>

                  <Link
                     to="/contact"
                     className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors text-sm xl:text-base"
                  >
                     Blog
                  </Link>
                  <Link
                     to="/testimonials"
                     className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors text-sm xl:text-base"
                  >
                     Testimonials
                  </Link>
               </nav>

               {/* Theme Toggle, CTA Button and Mobile Menu */}
               <div className="flex items-center space-x-2 sm:space-x-4">
                  {/* Theme Toggle Button */}
                  <button
                     onClick={toggleTheme}
                     className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                     aria-label="Toggle theme"
                  >
                     {isDark ? (
                        <Sun className="h-4 w-4 sm:h-5 sm:w-5" />
                     ) : (
                        <Moon className="h-4 w-4 sm:h-5 sm:w-5" />
                     )}
                  </button>

                  <Link
                     to="/contact"
                     className="hidden md:inline-flex bg-gray-900 dark:bg-gray-800 text-white px-4 py-2 sm:px-6 sm:py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors items-center text-sm sm:text-base"
                  >
                     Contact us
                  </Link>

                  {/* Mobile menu button */}
                  <button
                     className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                     onClick={() => setIsMenuOpen(!isMenuOpen)}
                  >
                     {isMenuOpen ? (
                        <X className="h-5 w-5 sm:h-6 sm:w-6" />
                     ) : (
                        <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                     )}
                  </button>
               </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
               <div className="lg:hidden py-4 border-t border-gray-100 dark:border-gray-800">
                  <nav className="flex flex-col space-y-4">
                     <Link
                        to="/about"
                        className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                     >
                        About
                     </Link>

                     {/* Mobile Companies Section */}
                     <div className="space-y-2">
                        <span className="text-gray-800 dark:text-gray-200 font-medium">
                           For Companies
                        </span>
                        <div className="pl-4 space-y-2">
                           <Link
                              to="/marketing"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Marketing
                           </Link>
                           <Link
                              to="/content"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              SEO/Content
                           </Link>
                           <Link
                              to="/webdevelopment"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Web Development
                           </Link>
                           <Link
                              to="/webdesign"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Web Design
                           </Link>
                           <Link
                              to="/leadgeneration"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Lead Generation
                           </Link>
                        </div>
                     </div>

                     {/* Mobile Talent Section */}
                     <div className="space-y-2">
                        <span className="text-gray-800 dark:text-gray-200 font-medium">
                           Careers
                        </span>
                        <div className="pl-4 space-y-2">
                           <Link
                              to="/apply"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Apply as Developer
                           </Link>
                           <Link
                              to="/apply"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Apply as Designer
                           </Link>
                           <Link
                              to="/apply"
                              className="block text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                           >
                              Freelance Projects
                           </Link>
                        </div>
                     </div>

                     <Link
                        to="/contact"
                        className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                     >
                        Blog
                     </Link>
                     <Link
                        to="/testimonials"
                        className="text-gray-600 dark:text-blue-400 hover:text-gray-900 dark:hover:text-blue-300 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                     >
                        Testimonials
                     </Link>

                     <Link
                        to="/contact"
                        className="bg-gray-900 dark:bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-800 dark:hover:bg-gray-700 transition-colors flex items-center justify-center"
                        onClick={() => setIsMenuOpen(false)}
                     >
                        Contact us
                     </Link>
                  </nav>
               </div>
            )}
         </div>
      </header>
   );
};

export default Header;
