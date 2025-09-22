import { ArrowRight } from "lucide-react";
import { BackgroundLines } from "./ui/background-lines";
import { useTheme } from "../context/ThemeContext";
import React from "react";

const Hero = () => {
   const { isDark } = useTheme();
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

   // Dynamic styles based on theme
   const titleGradient = isDark
      ? "bg-gradient-to-b from-neutral-600 to-white"
      : "bg-gradient-to-b from-neutral-900 to-neutral-700";

   const descColor = isDark ? "text-neutral-400" : "text-neutral-700";
   const buttonBg = isDark
      ? "bg-gray-800 hover:bg-gray-700"
      : "bg-gray-900 hover:bg-gray-800";
   const borderColor = isDark ? "border-gray-800" : "border-gray-200";
   const companyColor = isDark
      ? "text-gray-500 hover:text-gray-300"
      : "text-gray-400 hover:text-gray-600";
   const sectionColor = isDark ? "text-white" : "text-gray-900";

   return (
      <section
         className={`${
            isDark ? "bg-gray-900" : "bg-gradient-to-b from-gray-50 to-white"
         } min-h-screen flex flex-col`}
      >
         <div className="flex-1 flex items-center">
            <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 py-8 sm:py-12 lg:py-16 text-center">
               <BackgroundLines className="flex items-center justify-center w-full flex-col px-2 sm:px-4">
                  <div className="max-w-5xl mx-auto text-center">
                     <h1
                        className={`bg-clip-text text-transparent text-center ${titleGradient} font-haffer relative z-20 font-bold tracking-tight leading-tight
                        text-3xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl 2xl:text-7xl
                        py-1 xs:py-2 sm:py-4 md:py-6 lg:py-8 xl:py-10`}
                     >
                        Software Solutions That Actually{" "}
                        <br className="hidden sm:block" />
                        <span className="block sm:inline">
                           Understand Business?
                        </span>
                        <span
                           className="block mt-2 sm:mt-3 md:mt-4 text-slate-600
                           text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl"
                        >
                           Yes, We Exist.
                        </span>
                     </h1>

                     <p
                        className={`max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-4xl mx-auto 
                        ${descColor} text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12 relative z-20 px-2
                        text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed`}
                     >
                        Engineers-turned-consultants helping you build scalable
                        software, optimize processes, and drive digital
                        transformation
                     </p>

                     <button
                        className={`${buttonBg} text-white transition-colors flex items-center justify-center mx-auto relative z-20
                        px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 
                        text-sm sm:text-base md:text-lg 
                        rounded-full font-medium
                        mb-8 sm:mb-12 md:mb-16`}
                     >
                        Start Building{" "}
                        <ArrowRight className="ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                     </button>
                  </div>
               </BackgroundLines>

               {/* Company Logos */}
               <div
                  className={`border-t ${borderColor} pt-6 sm:pt-8 md:pt-12 mt-4 sm:mt-6 md:mt-8`}
               >
                  <div
                     className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 
                     gap-3 sm:gap-4 md:gap-6 items-center justify-center opacity-60"
                  >
                     {companies.map((company, index) => (
                        <div key={index} className="text-center">
                           <div
                              className={`font-medium ${companyColor} transition-colors font-haffer
                              text-xs xs:text-sm sm:text-sm md:text-base`}
                           >
                              {company}
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>

        
      </section>
   );
};

export default Hero;
