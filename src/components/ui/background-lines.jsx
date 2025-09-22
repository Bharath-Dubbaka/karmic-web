import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundLines = ({
   children,
   className,
   svgOptions,
   ...props
}) => {
   return (
      <div
         className={cn(
            "h-screen w-full relative flex flex-col items-center justify-center",
            className
         )}
         {...props}
      >
         <SVG svgOptions={svgOptions} />
         <div className="relative z-20">{children}</div>
      </div>
   );
};

const SVG = ({ svgOptions }) => {
   const {
      strokeColor = "#8B0000",
      strokeWidth = 1,
      strokeOpacity = 0.2,
      numLines = 50,
      ...rest
   } = svgOptions || {};

   const lines = [];
   const canvasWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
   const canvasHeight =
      typeof window !== "undefined" ? window.innerHeight : 800;

   for (let i = 0; i < numLines; i++) {
      const startX = Math.random() * canvasWidth;
      const startY = Math.random() * canvasHeight;
      const endX = Math.random() * canvasWidth;
      const endY = Math.random() * canvasHeight;
      const length = Math.sqrt((endX - startX) ** 2 + (endY - startY) ** 2);
      const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);

      lines.push(
         <motion.line
            key={i}
            x1={startX}
            y1={startY}
            y2={startY}
            x2={startX}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeOpacity={strokeOpacity}
            initial={{ x2: startX, y2: startY }}
            animate={{
               x2: endX,
               y2: endY,
            }}
            transition={{
               duration: Math.random() * 8 + 8,
               repeat: Infinity,
               repeatType: "reverse",
               ease: "linear",
            }}
         />
      );
   }

   return (
      <svg
         className="absolute inset-0 h-full w-full pointer-events-none"
         width={canvasWidth}
         height={canvasHeight}
         xmlns="http://www.w3.org/2000/svg"
         {...rest}
      >
         {lines}
      </svg>
   );
};
