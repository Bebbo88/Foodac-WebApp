import React, { useState } from "react";
import BreedCrumbs from "../../components/breadCrumbs/BreadCrumbs";
import { FaRegUser, FaPhoneAlt } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { BiSolidMessage } from "react-icons/bi";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Message sent successfully! We'll get back to you soon.");
    // Reset form
    setFormData({
      name: "",
      phone: "",
      subject: "",
      message: "",
    });
  };
  return (
    <>
      <BreedCrumbs />
      <h2 className="main-header text-center mt-30 text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12">
        Send Us Your Feedback
      </h2>
      <div className="max-w-5xl mx-auto mb-20">
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900/50 border-2 border-gray-700 rounded-3xl p-6 md:p-12 backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6">
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="ahmed tarek"
                className="w-full bg-transparent border-2 border-gray-700 rounded-full px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors pr-12"
                required
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 rounded-full w-8 h-8 flex items-center justify-center">
                <FaRegUser size={16} />
              </div>
            </div>

            <div className="relative">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+20 1515 85 8"
                className="w-full bg-transparent border-2 border-gray-700 rounded-full px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors pr-12"
                required
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 rounded-full w-8 h-8 flex items-center justify-center">
                <FaPhoneAlt size={16} />
              </div>
            </div>

            <div className="relative">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Subject"
                className="w-full bg-transparent border-2 border-gray-700 rounded-full px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors pr-12"
                required
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 rounded-full w-8 h-8 flex items-center justify-center">
                <IoMail size={16} />
              </div>
            </div>
          </div>

          <div className="relative mb-8">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Message"
              rows="8"
              className="w-full bg-transparent border-2 border-gray-700 rounded-3xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 transition-colors resize-none pr-12"
              required
            />
            <div className="absolute right-4 top-4 bg-red-500 rounded-full w-8 h-8 flex items-center justify-center">
              <BiSolidMessage size={16} />
            </div>
          </div>

          <div className="flex justify-start">
            <button
              type="submit"
              className="bg-transparent border-2 border-white cursor-pointer hover:bg-red-500 hover:border-red-500 text-white px-12 py-4 rounded-full text-sm md:text-base font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
