import React from "react";
import { useForm } from "react-hook-form";
import emailjs from "emailjs-com";
import Navbar from "../../components/Navbar/Navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import.meta.env.VITE_EMAILJS_SERVICE_ID

const ContactUs = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      data,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )

      .then(
        () => {
          toast.success("✅ Message sent successfully!");
          reset();
        },
        () => {
          toast.error("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <>
      <Navbar />
      <ToastContainer position="top-right" />
      <div className="min-h-screen bg-[#241D1D] text-black flex flex-col lg:flex-row justify-center items-stretch px-6 lg:px-20 py-12 ">
        
        {/* Left Side - Contact Info */}
        <div className="w-full lg:w-1/2 p-8 bg-[#E9E4D8] rounded-lg shadow-md flex flex-col justify-between mt-20">
          <div className="flex flex-col lg:flex-row h-full">
            {/* Column 1: Logo + Title */}
            <div className="lg:w-1/2 w-full mb-6 lg:mb-0 lg:mr-4 flex flex-col items-start justify-start">
              <img src="./dummy-logo.png" alt="Logo" className="w-47 mb-4" />
               <div className="text-xl font-bold text-[#1A1913]">Namo House Brews & Beyond LLC</div>
            </div>

            {/* Column 2: Contact Info */}
            <div className="lg:w-1/2 w-full flex flex-col justify-start text-left mt-20">
              
              <p className="text-xl mt-2 mb-4">📞 +1 346-808-7182</p>
              <p className="text-lg mb-4">✉️ Mohousebrews@outlook.com</p>
              
              
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="lg:w-1/2 w-full bg-white text-black p-8 rounded-lg shadow-md mt-20  lg:ml-12">
          <h2 className="text-3xl font-semibold text-[#1A1913] mb-6">Connect With us</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium">Full Name *</label>
              <input
                type="text"
                {...register("full_name", { required: "Full name is required" })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {errors.full_name && <p className="text-red-500 text-sm">{errors.full_name.message}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Email Address *</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Invalid email format",
                  },
                })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Phone Number</label>
              <input
                type="tel"
                {...register("phone")}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Subject</label>
              <input
                type="text"
                {...register("subject")}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium">Leave us a message</label>
              <textarea
                {...register("message")}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 h-32"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#987654] hover:bg-[#E9E4D8] text-white font-bold py-3 px-6 rounded-lg transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>

      </div>
    </>
  );
};

export default ContactUs;

