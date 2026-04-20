import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import LocalGemsLogo from "../assets/LocalGems_Logo.png";
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import axios from "../api/axios";

const LoginPage = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onBlur"
  });

  const { login: authLogin } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    // This will only run if validation passes
    // console.log("Form Data:", data );

    // toast.success(`User Signup Successfully.`)

    try {
      const response = await axios.post("/user/login", {
        email: data.email,
        password: data.password,
      })

      if (response.data.success) {
        const { user } = response.data;

        authLogin(user);

        

        if (!user.isProfileComplete) {
          navigate("/user-registration");
        } else {
          if (user.role === "admin") {
            navigate("/admin");
          } else if (user.role === "talent") {
            navigate("/");
            toast.success("Welcome back to LocalGems!");
          } else {
            navigate("/");
            toast.success("Welcome back to LocalGems!");
          }
        }
      }

    } catch (error) {
      const errorMsg = error.response?.data?.message || "Login failed.";
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }

  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans overflow-hidden">

      {/* LEFT SIDE: BRAND SECTION */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#FAFBFF] p-20 flex-col justify-center">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[700px] h-[700px] bg-[#6C63FF] opacity-[0.05] rounded-full blur-[120px]"></div>

        <div className="absolute top-12 left-20 z-10 flex items-center gap-2 group cursor-pointer" onClick={() => navigate('/')}>
          <img
            src={LocalGemsLogo}
            alt="LocalGems Logo"
            className="w-10 h-10 object-contain transform group-hover:rotate-12 transition-transform duration-300"
          />
          <span className="text-2xl font-black text-[#1F2937] tracking-tighter">LocalGems</span>
        </div>

        <div className="relative z-10 space-y-12">
          <div className="space-y-6">
            <h1 className="text-7xl font-black text-[#1F2937] leading-[1.1] tracking-tight">
              Discover & Book <br />
              <span className="text-[#6C63FF]">Local Talent.</span>
            </h1>
            <p className="text-gray-500 text-xl font-medium leading-relaxed max-w-md">
              Join thousands of professionals growing their careers with <span className="text-[#1F2937] font-bold">LocalGems</span>.
            </p>
          </div>

          <div className="space-y-8">
            {[
              { title: "Verified Elite Talent", desc: "Hand-vetted professionals for premium events." },
              { title: "Smart Escrow Payments", desc: "Secure transactions and instant payouts." },
            ].map((item, i) => (
              <div key={i} className="flex gap-5 group">
                <div className="h-14 w-14 shrink-0 bg-white shadow-xl shadow-purple-100 rounded-2xl flex items-center justify-center text-[#6C63FF] group-hover:bg-[#6C63FF] group-hover:text-white transition-all duration-300">
                  <CheckCircle2 size={28} />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="text-[#1F2937] text-lg font-black tracking-tight">{item.title}</h4>
                  <p className="text-gray-400 font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: LOGIN FORM */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 bg-white border-l border-gray-50">
        <div className="w-full max-w-md flex flex-col justify-center min-h-[600px] space-y-8">

          <div className="space-y-2 text-center">
            <h2 className="text-5xl font-black text-[#1F2937] tracking-tight">Welcome Back</h2>
            <p className="text-gray-500 font-medium text-lg">Please enter your details to sign in.</p>
          </div>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-gray-400 font-black tracking-widest text-[10px]">Secure Access</span>
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-black text-[#1F2937] ml-1 uppercase tracking-widest">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF] transition-colors" size={20} />
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                  type="email"
                  placeholder="name@company.com"
                  className={`w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none transition-all font-medium ${errors.email ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-[#6C63FF] focus:bg-white'
                    }`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-[10px] font-bold ml-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black text-[#1F2937] uppercase tracking-widest">Password</label>
                {/* <span className="text-[11px] font-bold text-[#6C63FF] cursor-pointer hover:underline">Forgot?</span> */}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF] transition-colors" size={20} />
                <input
                  {...register("password", {
                    required: "Required",
                    minLength: {
                      value: 8,
                      message: "Min 8 characters"
                    },
                    validate: {
                      hasCapital: (value) =>
                        /[A-Z]/.test(value) || "Must include one capital letter",
                      hasSpecial: (value) =>
                        /[!@#$%^&*(),.?":{}|<>]/.test(value) || "Must include one special character",
                    }
                  })}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none transition-all font-medium ${errors.password ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-[#6C63FF] focus:bg-white'
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6C63FF] transition-colors"
                >
                  {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-[10px] font-bold ml-1">{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            {/* <div className="space-y-2">
              <label className="text-xs font-black text-[#1F2937] ml-1 uppercase tracking-widest">Confirm Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF] transition-colors" size={20} />
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-gray-50 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none transition-all font-medium"
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6C63FF] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div> */}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#6C63FF] text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-purple-100 hover:bg-[#5a52e0] hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-2 mt-4">
              {isSubmitting ? "Verifying..." : "Sign In to Account"} <ArrowRight size={20} />
            </button>

          </form>

          <p className="text-center text-gray-500 font-medium pt-4">
            Don't have an account? <span onClick={() => navigate('/signup')} className="text-[#6C63FF] font-black cursor-pointer hover:underline">Register now</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;