import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Welcome back, ${email}!`);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#4a4a6a] to-[#373757] flex flex-col justify-between overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#373757] rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-20 right-20 w-80 h-80 bg-[#4a4a6a] rounded-full opacity-40 animate-ping"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#2c2c50] rounded-full opacity-20 animate-spin-slow"></div>
      </div>

      {/* Greeting Section */}
      <section className="text-center py-16 px-6 md:px-20 z-10 relative">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-bold drop-shadow-lg text-white"
        >
          Welcome Back! 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="mt-4 text-lg md:text-2xl drop-shadow-md max-w-2xl mx-auto text-white"
        >
          Enter your credentials to access your account and continue your journey with us.
        </motion.p>
      </section>

      {/* Login Form Section */}
      <section className="flex justify-center items-center flex-1 px-6 md:px-20 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 relative z-20"
        >
          <h2 className="text-2xl font-bold text-[#373757] mb-6 text-center">
            Login to Your Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div className="relative">
              <Mail className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#373757] focus:outline-none"
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <Lock className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-[#373757] focus:outline-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#373757] text-white font-semibold rounded-xl shadow hover:bg-[#2c2c50] transition-colors"
            >
              Login
            </button>
          </form>

          {/* Navigation Links */}
          <div className="mt-6 text-center space-y-2">
            <Link to="/forgot-password" className="text-[#373757] hover:underline block">
              Forgot Password?
            </Link>
            <Link to="/signup" className="text-[#373757] hover:underline block">
              Don’t have an account? Sign Up
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Closing Section */}
      <section className="text-center py-12 bg-[#373757] text-white z-10 relative">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-lg md:text-2xl font-semibold"
        >
          Thank you for visiting us! 🚀
        </motion.p>
      </section>
    </div>
  );
}
