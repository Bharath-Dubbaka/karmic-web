import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

// ✅ Replace next/image with normal <img> tags
import apply from "../../images/undraw_apply.svg";
import study from "../../images/study.svg";
import timeSvg from "../../images/timeSvg.svg";
import revision from "../../images/revision.svg";
import growth from "../../images/growth.svg";
import happyCustomer from "../../images/happyCustomer.svg";
import reachingSvg from "../../images/reachingSvg.svg";
import undraw from "../../images/undraw.svg";

export const Timeline = ({ data }) => {
   const ref = useRef(null);
   const containerRef = useRef(null);
   const [height, setHeight] = useState(0);

   useEffect(() => {
      if (ref.current) {
         const rect = ref.current.getBoundingClientRect();
         setHeight(rect.height);
      }
   }, [ref]);

   const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start 10%", "end 50%"],
   });

   const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
   const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

   return (
      <div
         className={`w-full bg-white dark:bg-black font-sans md:px-10`}
         ref={containerRef}
      >
         {/* How It Works Section */}
         <div className={`border-t border-gray-200 py-8 sm:py-12 md:py-16`}>
            <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 text-center">
               <h2
                  className={`font-bold text-gray-900 underline mb-2 sm:mb-3 md:mb-4 font-haffer
                  text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl`}
               >
                  How Our Process Works
               </h2>
               <p
                  className={`text-neutral-700 mx-auto font-haffer
                  max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl
                  text-sm xs:text-base sm:text-lg md:text-xl
                  px-2 sm:px-4`}
               >
                  Simple steps to transform your business with cutting-edge
                  software solutions
               </p>
            </div>
         </div>

         <div ref={ref} className="relative max-w-7xl mx-auto pb-2 sm:pb-10">
            {data.map((item, index) => (
               <div
                  key={index}
                  className="flex justify-start pt-6 md:pt-6 md:gap-10"
               >
                  <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
                     <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
                        <div className="h-4 w-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 p-2" />
                     </div>
                     <h3 className="hidden md:block text-xl md:pl-20 md:text-4xl font-bold text-neutral-500 dark:text-neutral-500 ">
                        {item.title}
                     </h3>
                  </div>

                  <div className="relative pl-20 pr-4 md:pl-4 w-full">
                     <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                        {item.title}
                     </h3>
                     {item.content}
                  </div>
               </div>
            ))}
            <div
               style={{
                  height: height + "px",
               }}
               className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
            >
               <motion.div
                  style={{
                     height: heightTransform,
                     opacity: opacityTransform,
                  }}
                  className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
               />
            </div>
         </div>
      </div>
   );
};

export function TimelineDemo() {
   const data = [
      {
         title: "Step 1: Consultation",
         content: (
            <div>
               <div className="flex">
                  <div className="text-sm sm:text-lg underline text-neutral-800 dark:text-neutral-300 mb-8 p-2 flex items-center">
                     We begin with a free consultation to understand your goals,
                     business requirements, and the type of web solution you
                     need. This ensures we align our services to your unique
                     vision.
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <img
                     src={apply}
                     alt="consultation"
                     className="rounded-lg object-contain h-20 md:h-60 w-full"
                  />
                  <img
                     src={reachingSvg}
                     alt="discussion"
                     className="rounded-lg object-contain h-20 md:h-60 w-full"
                  />
               </div>
            </div>
         ),
      },
      {
         title: "Step 2: Planning & Proposal",
         content: (
            <div>
               <div className="flex">
                  <div className="text-sm sm:text-lg underline text-neutral-800 dark:text-neutral-200 mb-8 p-2 flex items-center">
                     After gathering requirements, our team creates a detailed
                     project plan with milestones, timelines, and pricing.
                     Transparency is key — you will know exactly what to expect.
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <img
                     src={timeSvg}
                     alt="planning"
                     className="rounded-lg object-contain h-20 md:h-60 w-full"
                  />
                  <img
                     src={study}
                     alt="proposal"
                     className="rounded-lg object-contain h-20 md:h-60 w-full"
                  />
               </div>
            </div>
         ),
      },
      {
         title: "Step 3: Design & Development",
         content: (
            <div>
               <div className="flex">
                  <div className="text-sm sm:text-lg underline text-neutral-800 dark:text-neutral-200 mb-8 p-2 flex items-center">
                     Our designers craft a modern, user-friendly interface while
                     developers build a secure and scalable website or
                     application tailored to your business needs.
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <img
                     src={growth}
                     alt="growth"
                     className="rounded-lg object-contain h-20 md:h-60 w-full"
                  />
                  <img
                     src={revision}
                     alt="revision"
                     className="rounded-lg object-contain h-20 md:h-60 w-full"
                  />
               </div>
            </div>
         ),
      },
      {
         title: "Step 4: Launch & Support",
         content: (
            <div>
               <p className="text-sm sm:text-lg underline text-neutral-800 dark:text-neutral-200 mb-4">
                  Once approved, we launch your website or app. Our team
                  provides continuous support, updates, and optimization to keep
                  your business running smoothly.
               </p>
               <div className="grid grid-cols-2 gap-4">
                  <img
                     src={happyCustomer}
                     alt="happy client"
                     className="rounded-lg object-contain h-20 md:h-44 w-full"
                  />
                  <img
                     src={undraw}
                     alt="support"
                     className="rounded-lg object-contain h-20 md:h-44 w-full"
                  />
               </div>
            </div>
         ),
      },
   ];

   return (
      <div className="w-full">
         <Timeline data={data} />
      </div>
   );
}
