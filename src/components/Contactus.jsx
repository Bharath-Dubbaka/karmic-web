import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast, Toaster } from "sonner";

function Contactus() {
   const form = useRef(null);

   // In Vite, env vars must start with VITE_
   const apiKey = import.meta.env.VITE_API_KEY || "fallback-api-key";
   const templateId =
      import.meta.env.VITE_TEMPLATE_ID || "fallback-template-id";
   const serviceId =
      import.meta.env.VITE_SERVICE_ID_KEY || "fallback-service-id";

   const [errors, setErrors] = useState({});

   if (!apiKey || !templateId || !serviceId) {
      console.error("Missing environment variables: Check your .env file.");
   }

   const validateForm = () => {
      const formErrors = {};
      const formData = form.current;

      if (formData) {
         if (!formData.user_name.value)
            formErrors.user_name = "Name is required.";
         if (!formData.user_email.value)
            formErrors.user_email = "Email is required";
         else if (!/\S+@\S+\.\S+/.test(formData.user_email.value))
            formErrors.user_email = "Invalid email format.";
         if (!formData.user_subject.value)
            formErrors.user_subject = "Subject is required.";
         if (!formData.message.value)
            formErrors.message = "Message is required.";
      }

      setErrors(formErrors);
      return Object.keys(formErrors).length === 0;
   };

   const sendEmail = (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      if (form.current) {
         emailjs
            .sendForm(serviceId, templateId, form.current, {
               publicKey: apiKey,
            })
            .then(
               () => {
                  console.log("SUCCESS!");
                  toast.success("Successfully sent email!", {
                     duration: 3000,
                  });
                  form.current.reset();
                  setErrors({});
               },
               (error) => {
                  console.log("FAILED...", error.text);
                  toast.error("Error while trying to reach the server");
               }
            );
      }
   };

   return (
      <div>
         <Toaster
            position="top-center"
            toastOptions={{
               style: { background: "lightgreen" },
               className: "class",
            }}
         />

         <div className="bg-white flex flex-col justify-center items-center">
            <div className="p-4 max-w-7xl mx-auto relative z-10 w-full pt-20 md:pt-0 flex flex-col justify-center items-center">
               <div
                  className="font-bold text-gray-900 underline mb-2 sm:mb-3 md:mb-4 font-haffer
                  text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
               >
                  Contact us
               </div>
               <p
                  className={`text-neutral-700 mx-auto font-haffer
                  max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl
                  text-sm xs:text-base sm:text-lg md:text-xl
                  px-2 sm:px-4`}
               >
                  From idea to deployment in 48 hours.
               </p>

               {/* <p className="mt-4 font-semibold text-lg text-black dark:text-neutral-300 max-w-lg text-center mx-auto">
                  <p>Our executives will reach you within 24hrs.</p>
                  <p>Cell: +91 824-762-8499</p>
                  <p>
                     Address: 8-1-195, Shivaji Nagar, Hyderabad, Telangana,
                     500003, India
                  </p>
               </p> */}
            </div>

            <form
               ref={form}
               onSubmit={sendEmail}
               className="bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] border border-b-0 dark:bg-zinc-900 shadow-lg flex flex-col w-[85%] sm:w-[66%] md:w-[50%] mb-40 rounded-lg px-6 py-8"
            >
               {/* Full Name */}
               <div className="flex flex-col mb-4">
                  <label
                     className="text-gray-700 dark:text-gray-300 mb-1"
                     htmlFor="fullName"
                  >
                     *Full Name:
                     {errors.user_name && (
                        <span className="text-red-600 dark:text-red-400 text-sm ml-2">
                           {errors.user_name}
                        </span>
                     )}
                  </label>
                  <input
                     type="text"
                     name="user_name"
                     placeholder="Tyler Durden"
                     id="fullName"
                     className="flex h-11 w-full border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-black dark:text-white rounded-md px-3 py-2 text-md placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
               </div>

               {/* Email */}
               <div className="flex flex-col mb-4">
                  <label
                     className="text-gray-700 dark:text-gray-300 mb-1"
                     htmlFor="email"
                  >
                     *Email:
                     {errors.user_email && (
                        <span className="text-red-600 dark:text-red-400 text-sm ml-2">
                           {errors.user_email}
                        </span>
                     )}
                  </label>
                  <input
                     type="email"
                     name="user_email"
                     placeholder="projectmayhem@fc.com"
                     id="email"
                     className="flex h-11 w-full border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-black dark:text-white rounded-md px-3 py-2 text-md placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
               </div>

               {/* Subject */}
               <div className="flex flex-col mb-4">
                  <label
                     className="text-gray-700 dark:text-gray-300 mb-1"
                     htmlFor="subject"
                  >
                     *Subject:
                     {errors.user_subject && (
                        <span className="text-red-600 dark:text-red-400 text-sm ml-2">
                           {errors.user_subject}
                        </span>
                     )}
                  </label>
                  <input
                     type="text"
                     name="user_subject"
                     id="subject"
                     className="flex h-11 w-full border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-black dark:text-white rounded-md px-3 py-2 text-md placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
               </div>

               {/* Message */}
               <div className="flex flex-col mb-6">
                  <label
                     className="text-gray-700 dark:text-gray-300 mb-1"
                     htmlFor="messageArea"
                  >
                     *Message:
                     {errors.message && (
                        <span className="text-red-600 dark:text-red-400 text-sm ml-2">
                           {errors.message}
                        </span>
                     )}
                  </label>
                  <textarea
                     name="message"
                     id="messageArea"
                     className="flex h-32 w-full border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-black dark:text-white rounded-md px-3 py-2 text-md placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  />
               </div>

               {/* Submit */}
               <div className="flex justify-center">
                  <button
                     className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold transition duration-200"
                     type="submit"
                  >
                     Send Email
                  </button>
               </div>
            </form>
         </div>
      </div>
   );
}

export default Contactus;
