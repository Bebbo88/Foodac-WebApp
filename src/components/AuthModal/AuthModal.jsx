import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthModal({ onClose }) {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(mode === "login" ? "Login Data" : "Register Data", formData);
  };

  const variants = {
    hidden: { opacity: 0, rotateY: 90, scale: 0.8 },
    visible: { opacity: 1, rotateY: 0, scale: 1 },
    exit: { opacity: 0, rotateY: -90, scale: 0.8 },
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[9999]"
      onClick={onClose}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          variants={variants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{
            duration: 0.7,
            ease: "easeInOut",
          }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-gray-900 border border-red-700/40 rounded-2xl p-8 shadow-2xl w-full max-w-md"
          style={{
            transformStyle: "preserve-3d",
            perspective: "1200px",
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-red-500 transition-colors text-xl"
          >
            ✕
          </button>

          <h2 className="text-4xl font-bold text-center text-white mb-8 main-header">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {mode === "register" && (
              <div>
                <label className="block text-gray-300 mb-2 text-sm">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:border-red-500 text-white placeholder-gray-400"
                  placeholder="Enter your name"
                />
              </div>
            )}

            <div>
              <label className="block text-gray-300 mb-2 text-sm">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:border-red-500 text-white placeholder-gray-400"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 text-sm">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:border-red-500 text-white placeholder-gray-400"
                placeholder="Enter your password"
              />
            </div>

            {mode === "register" && (
              <div>
                <label className="block text-gray-300 mb-2 text-sm">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-md bg-gray-900 border border-gray-700 focus:outline-none focus:border-red-500 text-white placeholder-gray-400"
                  placeholder="Confirm your password"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-5 bg-transparent border-2 border-white cursor-pointer hover:bg-red-500 hover:border-red-500 text-white px-12 py-4 rounded-full text-sm md:text-base font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105"
            >
              {mode === "login" ? "Login" : "Register"}
            </button>
          </form>

          <p className="text-gray-400 text-center mt-6 text-sm">
            {mode === "login" ? (
              <>
                Don’t have an account?{" "}
                <span
                  onClick={() => setMode("register")}
                  className="text-red-500 hover:underline cursor-pointer"
                >
                  Register
                </span>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <span
                  onClick={() => setMode("login")}
                  className="text-red-500 hover:underline cursor-pointer"
                >
                  Login
                </span>
              </>
            )}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
