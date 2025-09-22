import { ArrowRight } from "lucide-react";
import { BackgroundLines } from "./ui/background-lines";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";



const Hero = () => {
   const companies = [
      "Microsoft",
      "Google",
      "Amazon",
      "Meta",
      "Apple",
      "Netflix",
      "Spotify",
      "Uber",
   ];

   return (
      <section className="bg-gradient-to-b from-gray-50 to-white dark:bg-gray-900 min-h-screen flex flex-col">
         <div className="flex-1 flex items-center">
            <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
               <BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
                  <div className="max-w-7xl mx-auto text-center">
                     <h1
                        className={`bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 text-2xl md:text-4xl lg:text-7xl font-haffer py-2 md:py-10 relative z-20 font-bold tracking-tight leading-tight`}
                     >
                        Software Solutions That Actually <br />
                        Understand Business?
                        <span className="block text-4xl md:text-5xl lg:text-6xl mt-4">
                           Yes, We Exist.
                        </span>
                     </h1>

                     <p
                        className={`max-w-4xl mx-auto text-sm md:text-lg text-neutral-400 text-center mb-12 relative z-20`}
                     >
                        Engineers-turned-consultants helping you build scalable
                        software, optimize processes, and drive digital
                        transformation
                     </p>

                     <button
                        className={`bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors flex items-center justify-center mx-auto mb-16 relative z-20`}
                     >
                        Start Building <ArrowRight className="ml-2 h-5 w-5" />
                     </button>
                  </div>
               </BackgroundLines>


               {/* Company Logos */}
               <div className="border-t border-gray-200 dark:border-gray-800 pt-12">
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center justify-center opacity-60">
                     {companies.map((company, index) => (
                        <div key={index} className="text-center">
                           <div className="text-sm font-medium text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                              {company}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>

         {/* How Subscription Works Section */}
         <div className="border-t border-gray-200 dark:border-gray-800 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
               <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  How Subscription Works
               </h2>
               <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                  Simple steps to get your favorite meals delivered fresh and on
                  time
               </p>
            </div>
         </div>
      </section>
   );
};

export default Hero;
