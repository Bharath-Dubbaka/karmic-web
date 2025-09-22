import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
   return (
      <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
         <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pl-0 md:pl-10">
               {/* Company Info */}
               <div className="md:col-span-1">
                  <div className="flex items-center mb-4">
                     <span className="text-2xl font-bold text-gray-900 dark:text-white">
                        karmi<span className="text-orange-500">k</span>
                     </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                     From idea to deployment in 48 hours.
                  </p>

                  {/* Newsletter Signup */}
                  <div className="mb-6">
                     <h3 className="text-gray-900 dark:text-white font-medium mb-2">
                        Don't miss a beat.
                     </h3>
                     <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Subscribe to our newsletter.
                     </p>
                     <div className="flex">
                        <input
                           type="email"
                           placeholder="johndoe@karmik.net"
                           className="flex-1 px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-l-full focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-orange-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        />
                        <button className="bg-gray-900 dark:bg-gray-900 text-white px-6 py-2 rounded-r-full hover:bg-gray-800 dark:hover:bg-black transition-colors">
                           Submit
                        </button>
                     </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex space-x-4">
                     <a
                        href="#"
                        className="text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                     >
                        <svg
                           className="h-5 w-5"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                     </a>
                     <a
                        href="#"
                        className="text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                     >
                        <svg
                           className="h-5 w-5"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                     </a>
                     <a
                        href="#"
                        className="text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                     >
                        <svg
                           className="h-5 w-5"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                        </svg>
                     </a>
                     <a
                        href="#"
                        className="text-gray-400 dark:text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                     >
                        <svg
                           className="h-5 w-5"
                           fill="currentColor"
                           viewBox="0 0 24 24"
                        >
                           <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                     </a>
                  </div>
               </div>

               {/* Services Column */}
               <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
                     Services
                  </h3>
                  <ul className="space-y-3">
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Apply as a Talent
                        </a>
                     </li>
                     <li>
                        <Link
                           to="/about"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           For Companies
                        </Link>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           For Freelancers
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Software Development
                        </a>
                     </li>
                     <li>
                        <Link
                           to="/about"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           About Karmik
                        </Link>
                     </li>
                     <li>
                        <Link
                           to="/contact"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Contact
                        </Link>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Ambassador Program
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           AI Enabled Products
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Reports
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Alternatives
                        </a>
                     </li>
                  </ul>
               </div>

               {/* Solutions Column */}
               <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
                     Solutions
                  </h3>
                  <ul className="space-y-3">
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Hire Developers
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Hire Designers
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Hire Product Managers
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Hire Software Engineers
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           FAQs
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Glossary
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           SaaS Landing Pages
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Interviews
                        </a>
                     </li>
                  </ul>
               </div>

               {/* Additional Links Column */}
               {/* <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
                     Resources
                  </h3>
                  <ul className="space-y-3">
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Blog
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Case Studies
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Documentation
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           API Reference
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Community
                        </a>
                     </li>
                     <li>
                        <a
                           href="#"
                           className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white underline transition-colors"
                        >
                           Support
                        </a>
                     </li>
                  </ul>
               </div> */}
            </div>

            {/* Bottom Footer */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center">
               <p className="text-gray-500 dark:text-gray-400 text-sm">
                  © 2025 Karmik Technologies Private Limited, All rights
                  reserved
               </p>
               <div className="flex space-x-6 mt-4 md:mt-0">
                  <a
                     href="#"
                     className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white text-sm underline transition-colors"
                  >
                     Privacy Policy
                  </a>
                  <a
                     href="#"
                     className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white text-sm underline transition-colors"
                  >
                     Terms of Service
                  </a>
                  <a
                     href="#"
                     className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white text-sm underline transition-colors"
                  >
                     Public Notice
                  </a>
               </div>
            </div>
         </div>
      </footer>
   );
};

export default Footer;
