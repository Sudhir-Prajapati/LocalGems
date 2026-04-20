import React, { useState } from 'react';
import { Mail, Lock, User, UserCircle, ArrowRight, Github, Chrome, ShieldCheck, Sparkles,Eye, EyeOff, Briefcase } from 'lucide-react';
import LocalGemsLogo from "../assets/LocalGems_Logo.png";
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from "../api/axios";
import { useAuth } from '../context/AuthContext'; 

const SignUpPage = () => {
  const [role, setRole] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onBlur" // Validates when user leaves the input field
  });

  const onSubmit = async (data) => {
    // This will only run if validation passes
    console.log("Form Data:", { ...data, role });

    try {
      const response = await axios.post("/user/signup",{
      email: data.email,
      password: data.password,
      role: role 
    });

    console.log("response : ",response);

    if(response.data.success){
      // CHANGE: Only pass the user/role data to your auth state.
        // The cookie is already set in the browser by the backend.
        await login();

      toast.success(response.data?.message);

      navigate("/user-registration");
    }
    
    } catch (error) {
        const errorMsg = error.response?.data?.message || "Signup failed. Please try again.";
        toast.error(errorMsg);
        console.error("Signup Error : ",error);
    }
  };

  // Watch password to compare with confirm password
  const password = watch("password");


  return (
    <div className="h-screen w-full bg-[#FAFBFF] flex items-center justify-center p-4 lg:p-8 relative overflow-hidden font-sans">
      
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#6C63FF] opacity-[0.08] rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#9333EA] opacity-[0.05] rounded-full blur-[120px]"></div>

      <div className="w-full max-w-6xl h-full max-h-[850px] grid lg:grid-cols-12 bg-white rounded-[3rem] shadow-2xl shadow-purple-100 overflow-hidden relative z-10 border border-white">
        
        {/* LEFT PANEL: IDENTITY PREVIEW */}
        <div className="hidden lg:flex lg:col-span-5 bg-[#1F2937] p-12 text-white flex-col justify-between relative overflow-hidden">
          <div className="absolute bottom-[-20px] right-[-20px] opacity-10">
            {role === 'user' ? <ShieldCheck size={280} /> : <Sparkles size={280} />}
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-10">
              <img src={LocalGemsLogo} alt="Logo" className="w-8 h-8 object-contain" />
              <span className="text-xl font-black tracking-tighter">LocalGems</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-5xl font-black leading-tight">
                {role === 'user' ? "Hire the best." : "Showcase your gift."}
              </h2>
              <p className="text-gray-400 text-lg font-medium max-w-xs">
                {role === 'user' 
                  ? "Find and book verified professionals for your next legendary event." 
                  : "Join an elite community of artists and get the gigs you deserve."}
              </p>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#6C63FF] mb-1">Step 01</p>
            <p className="text-sm font-bold text-gray-400">Create your unique profile in minutes.</p>
          </div>
        </div>

        {/* RIGHT PANEL: FORM */}
        <div className="col-span-12 lg:col-span-7 p-8 md:p-12 flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-md space-y-6">
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-[#1F2937] tracking-tight text-center lg:text-left">Get Started</h2>
              <p className="text-gray-500 font-medium text-center lg:text-left">Choose your account type to continue.</p>
            </div>

            {/* ROLE SELECTION */}
            <div className="grid grid-cols-2 gap-3">
              <button 
                type="button"
                onClick={() => setRole('user')}
                className={`relative flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all duration-300 group ${
                  role === 'user' 
                  ? 'border-[#6C63FF] bg-purple-50 shadow-md shadow-purple-100' 
                  : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <div className={`p-2 rounded-xl transition-colors ${role === 'user' ? 'bg-[#6C63FF] text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <User size={18} strokeWidth={2.5} />
                </div>
                <span className={`font-bold text-xs uppercase tracking-wider ${role === 'user' ? 'text-[#6C63FF]' : 'text-gray-500'}`}>User</span>
              </button>

              <button 
                type="button"
                onClick={() => setRole('talent')}
                className={`relative flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all duration-300 group ${
                  role === 'talent' 
                  ? 'border-[#6C63FF] bg-purple-50 shadow-md shadow-purple-100' 
                  : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <div className={`p-2 rounded-xl transition-colors ${role === 'talent' ? 'bg-[#6C63FF] text-white' : 'bg-gray-100 text-gray-400'}`}>
                  <Briefcase size={18} strokeWidth={2.5} />
                </div>
                <span className={`font-bold text-xs uppercase tracking-wider ${role === 'talent' ? 'text-[#6C63FF]' : 'text-gray-500'}`}>Talent</span>
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              {/* Email Field */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-[#1F2937] uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.email ? 'text-red-400' : 'text-gray-300 group-focus-within:text-[#6C63FF]'}`} size={18} />
                  <input 
                    {...register("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                    type="email" 
                    placeholder="you@example.com"
                    className={`w-full pl-11 pr-4 py-3 bg-gray-50/50 border-2 rounded-xl outline-none transition-all font-medium text-sm ${
                      errors.email ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-[#6C63FF] focus:bg-white'
                    }`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-[10px] font-bold ml-1">{errors.email.message}</p>}
              </div>

              {/* Password Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#1F2937] uppercase tracking-widest ml-1">Password</label>
                  <div className="relative group">
                    <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.password ? 'text-red-400' : 'text-gray-300 group-focus-within:text-[#6C63FF]'}`} size={18} />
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
                      className={`w-full pl-11 pr-4 py-3 bg-gray-50/50 border-2 rounded-xl outline-none transition-all font-medium text-sm ${
                        errors.password ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-[#6C63FF] focus:bg-white'
                      }`}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6C63FF] transition-colors"
                    >
                      {showPassword ? <Eye size={16} />  : <EyeOff size={16} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-[10px] font-bold ml-1">{errors.password.message}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black text-[#1F2937] uppercase tracking-widest ml-1">Confirm</label>
                  <div className="relative group">
                    <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.confirmPassword ? 'text-red-400' : 'text-gray-300 group-focus-within:text-[#6C63FF]'}`} size={18} />
                    <input 
                      {...register("confirmPassword", { 
                        required: "Required",
                        validate: (value) => value === password || "Passwords don't match"
                      })}
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••" 
                      className={`w-full pl-11 pr-4 py-3 bg-gray-50/50 border-2 rounded-xl outline-none transition-all font-medium text-sm ${
                        errors.confirmPassword ? 'border-red-200 focus:border-red-400' : 'border-transparent focus:border-[#6C63FF] focus:bg-white'
                      }`}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6C63FF] transition-colors"
                    >
                      {showConfirmPassword ?<Eye size={16} /> :   <EyeOff size={16} />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-[10px] font-bold ml-1">{errors.confirmPassword.message}</p>}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#6C63FF] text-white py-4 rounded-xl font-black text-md shadow-lg shadow-purple-100 hover:bg-[#5a52e0] hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-2 mt-2"
              >
                Join as {role === 'user' ? 'Client' : 'Talent'} <ArrowRight size={18} />
              </button>
            </form>

            <div className="relative flex items-center justify-center py-1">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <span className="relative bg-white px-4 text-gray-400 font-bold text-[9px] uppercase tracking-[0.2em]">Connect Socially</span>
            </div>

            {/* <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-2.5 border-2 border-gray-50 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all text-sm">
                <Chrome size={18} className="text-red-500" /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 border-2 border-gray-50 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-all text-sm">
                <Github size={18}/> Github
              </button>
            </div>  */}

            <p className="text-center text-gray-400 font-medium text-xs pt-2">
              Joined before? <span onClick={() =>navigate("/login")
              } className="text-[#6C63FF] font-black cursor-pointer hover:underline">Sign In</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;


