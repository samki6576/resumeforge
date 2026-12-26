import React, { useState } from "react";
import { useAuth } from "./AuthContext"; // Adjust path if needed

export default function AuthScreen({ defaultMode = "register" }) {
  const { register, login } = useAuth();
  const [isRegister, setIsRegister] = useState(defaultMode === "register");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    let result;
    if (isRegister) {
      result = await register(formData.name, formData.email, formData.password);
    } else {
      result = await login(formData.email, formData.password);
    }

    if (result.success) {
      window.location.href = "/dashboard"; // Or use navigate("/dashboard")
    } else {
      setError(result.error || "Database unavailable, please try again");
    }
    setSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-[1040px] bg-white rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
        
        {/* LEFT SIDE: Blue Branding Panel */}
        <div className="relative bg-gradient-to-br from-[#2b35af] via-[#242ca0] to-[#151b70] text-white p-10 sm:p-12 flex flex-col justify-between overflow-hidden">
          {/* Curved Background Lines */}
          <svg
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            viewBox="0 0 500 600"
            fill="none"
          >
            <ellipse cx="380" cy="140" rx="190" ry="140" stroke="white" strokeWidth="1.2" />
            <ellipse cx="410" cy="150" rx="230" ry="170" stroke="white" strokeWidth="1.2" />
            <ellipse cx="440" cy="160" rx="270" ry="200" stroke="white" strokeWidth="1.2" />
            <ellipse cx="470" cy="170" rx="310" ry="230" stroke="white" strokeWidth="1.2" />
          </svg>

          {/* Top Asterisk Logo */}
          <div className="relative z-10">
            <svg
              className="w-11 h-11 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            >
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
          </div>

          {/* Middle Greeting & Copy */}
          <div className="relative z-10 my-8">
            <h1 className="text-4xl sm:text-[42px] font-extrabold leading-[1.15] tracking-tight mb-5">
              Hello <br />
              ResumeForge! 👋
            </h1>
            <p className="text-indigo-100/90 text-sm sm:text-[15px] leading-relaxed max-w-[340px]">
              Skip repetitive and manual resume-writing tasks. Get highly
              productive through AI automation and build job-ready resumes in
              seconds.
            </p>
          </div>

          {/* Bottom Icon & Copyright */}
          <div className="relative z-10 flex flex-col gap-5">
            <div className="w-12 h-12 rounded-2xl bg-[#0d1046]/90 flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7V4h3M20 7V4h-3M4 17v3h3M20 17v3h-3M9 12h6M9 16h4"
                />
              </svg>
            </div>
            <p className="text-[11px] text-indigo-200/75">
              © {new Date().getFullYear()} ResumeForge. All rights reserved.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: Form Panel */}
        <div className="p-8 sm:p-12 md:px-14 md:py-12 flex flex-col bg-white">
          {/* Brand Name */}
          <div className="mb-10">
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">
              ResumeForge
            </span>
          </div>

          <div className="w-full max-w-[360px] mx-auto my-auto">
            <h2 className="text-[22px] font-bold text-gray-900">
              {isRegister ? "Create Account!" : "Welcome Back!"}
            </h2>

            <p className="text-[11.5px] text-gray-500 mt-1.5 mb-8 leading-relaxed">
              {isRegister ? (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setIsRegister(false);
                      setError("");
                    }}
                    className="font-semibold text-gray-900 underline hover:text-indigo-600"
                  >
                    Login now
                  </button>
                  , it's FREE! Takes less than a minute.
                </>
              ) : (
                <>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setIsRegister(true);
                      setError("");
                    }}
                    className="font-semibold text-gray-900 underline hover:text-indigo-600"
                  >
                    Create a new account
                  </button>{" "}
                  now, it's FREE! Takes less than a minute.
                </>
              )}
            </p>

            {/* Error Banner (Matches your 503 toast style too) */}
            {error && (
              <div className="mb-5 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-600 text-xs font-medium px-3.5 py-2.5 rounded-lg shadow-sm">
                <span className="w-4 h-4 rounded-full bg-red-500 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                  ✕
                </span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {isRegister && (
                <div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="w-full px-0 py-2.5 text-xs sm:text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 focus:border-gray-900 focus:ring-0 outline-none transition-colors placeholder-gray-400"
                  />
                </div>
              )}

              <div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  className="w-full px-0 py-2.5 text-xs sm:text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 focus:border-gray-900 focus:ring-0 outline-none transition-colors placeholder-gray-400"
                />
              </div>

              <div>
                <input
                  type="password"
                  name="password"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full px-0 py-2.5 text-xs sm:text-sm text-gray-900 bg-transparent border-0 border-b border-gray-300 focus:border-gray-900 focus:ring-0 outline-none transition-colors placeholder-gray-400"
                />
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 px-4 bg-[#111827] hover:bg-black text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-60"
                >
                  {submitting
                    ? "Please wait..."
                    : isRegister
                    ? "Register Now"
                    : "Login Now"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    window.location.href = "/api/auth/google";
                  }}
                  className="w-full py-2.5 px-4 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg border border-gray-200 flex items-center justify-center gap-2.5 transition-colors shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                    />
                  </svg>
                  {isRegister ? "Sign up with Google" : "Login with Google"}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError("");
                }}
                className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors"
              >
                {isRegister
                  ? "Already have an account? Login here"
                  : "Forgot password? Click here"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
