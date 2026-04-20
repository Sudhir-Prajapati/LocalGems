import React, { useState } from 'react';
import {
  User, Mail, Phone, Briefcase, Star, Link as LinkIcon,
  Clock, Globe, Video, ChevronDown, ArrowRight, UploadCloud,
  CheckCircle2, Info, IndianRupee, FileVideo
} from 'lucide-react';
import LocalGemsLogo from "../assets/LocalGems_Logo.png";
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axios from "../api/axios";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { talentCategories } from "../Data/data";

const TalentRegistration = () => {
  const [profilePreview, setProfilePreview] = useState(null);
  const [videoFileName, setVideoFileName] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      expLevel: 'Intermediate',
      contactMethod: 'email',
    }
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePreview(URL.createObjectURL(file));
      setValue("profilePic", file);
    }
  };
  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFileName(file.name);
      setValue("demoVideo", file); // Register the video file in React Hook Form
    }
  };

  const { user, login } = useAuth();

  // Watch values for conditional rendering (like the toggle)
  const contactMethod = watch("contactMethod");
  const expLevel = watch("expLevel");

  const onSubmit = async (data) => {
    // console.log("Form Data Submitted:", data);
    // // alert("Application Submitted Successfully!");
    // toast.success("All Data Submited.")
    const loadingToast = toast.loading("Uploading your talent profile...");
    try {
      // 1. Create a new FormData instance
      const formData = new FormData();

      formData.append("expLevel", data.expLevel);
      formData.append("primarySkill", data.primarySkill);
      formData.append("hourlyRate", data.hourlyRate);
      formData.append("languages", data.languages);
      formData.append("travel", data.travel);
      formData.append("availability", data.availability);
      formData.append("summary", data.summary);
      formData.append("contactMethod", data.contactMethod);
      formData.append("phone", data.phone);

      formData.append("youtubeLink", data.youtube);
      formData.append("instagramLink", data.instagram);

      if (data.profilePic) {
        formData.append("profilePic", data.profilePic);
      }
      if (data.demoVideo) {
        formData.append("demoVideo", data.demoVideo);
      }

      const token = localStorage.getItem("token");

      const response = await axios.put("/talent/talent-registration", formData);
      console.log("response : ", response);

      if (response.data.success) {
        // --- THE CRITICAL FIX ---
        // Sync the updated user/talent data to AuthContext and LocalStorage
        const updatedUserData = response.data.user;
        const role = user?.role || localStorage.getItem("userRole");

        // This ensures 'userData' in your storage is no longer 'undefined'
        login(role, null, updatedUserData);

        toast.update(loadingToast, {
          render: "Profile Created Successfully!",
          type: "success",
          isLoading: false,
          autoClose: 3000
        });

        setTimeout(() => {
          navigate("/"); // Or whatever your talent dashboard route is
        }, 2000);
      }

    } catch (error) {
      console.error("Upload Error:", error);
      toast.update(loadingToast, {
        render: error.response?.data?.message || "Failed to upload profile",
        type: "error",
        isLoading: false,
        autoClose: 3000
      });
    }
  };

  // Helper for error styling
  // const errorClass = "border-red-500 focus:border-red-500 ring-red-50";

  return (
    <div className="min-h-screen w-full bg-[#F3F4F6] flex items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans">

      {/* Aesthetic Background Accents */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#6C63FF] opacity-[0.04] rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#9333EA] opacity-[0.04] rounded-full blur-[100px]"></div>

      <div className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] border border-white flex flex-col overflow-hidden relative">

        {/* PROGRESS BAR (FIXED STEP INDICATOR) */}
        {/* <div className="w-full h-1.5 bg-gray-100 flex">
          <div className="w-1/2 h-full bg-[#6C63FF] rounded-r-full transition-all duration-500"></div>
          <div className="w-1/2 h-full bg-transparent"></div>
        </div> */}

        {/* TOP STATUS BAR */}
        <div className="bg-[#1F2937] px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={LocalGemsLogo} alt="Logo" className="w-5 h-5 object-contain invert" />
            <span className="text-white font-black tracking-tighter text-base">LocalGems <span className="text-[#6C63FF]">Talent</span></span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#6C63FF]">Current Progress</span>
              <span className="text-white font-bold text-xs">Step 02 of 02</span>
            </div>
            {/* <div className="h-8 w-8 rounded-full border-2 border-[#6C63FF] flex items-center justify-center">
               <span className="text-[#6C63FF] text-[10px] font-black">50%</span>
            </div> */}
          </div>
        </div>

        {/* MAIN FORM AREA */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-10 text-[#1F2937]">
          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>

            <div className="grid md:grid-cols-2 gap-8">
              {/* LEFT COLUMN: PROFESSIONAL DETAILS */}
              <div className="space-y-5">
                <h3 className="text-lg font-black flex items-center gap-2">
                  <Star className="text-[#6C63FF]" size={18} /> Professional Details
                </h3>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Experience Level</label>
                  <div className="flex gap-2">
                    {['Beginner', 'Intermediate', 'Expert'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setValue("expLevel", level)}
                        className={`flex-1 py-2.5 rounded-xl font-bold text-[11px] transition-all border-2 ${expLevel === level
                          ? 'border-[#6C63FF] bg-purple-50 text-[#6C63FF] shadow-sm'
                          : 'border-gray-100 text-gray-400 hover:bg-gray-50'
                          }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Primary Skill</label>
                  <div className="relative group">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF]" size={18} />
                    <select
                      {...register("primarySkill", { required: "Please select your talent" })}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      className="w-full pl-12 pr-10 py-3 bg-gray-50/80 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none font-bold text-sm appearance-none cursor-pointer transition-all"
                    >
                      <option value="">Select your professional talent...</option>

                      {talentCategories.map((group) => (
                        <optgroup key={group.category} label={group.category}>
                          {group.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                  {errors.primarySkill && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.primarySkill.message}</span>}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Youtube Link</label>
                  <div className="relative group">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF]" size={18} />
                    <input
                      {...register("youtube", { required: "Youtube URL is required" })}
                      type="url"
                      placeholder="https://youtube.com/..."
                      className="w-full pl-12 pr-4 py-3 bg-white border-2 border-gray-100 focus:border-[#6C63FF] focus:ring-4 focus:ring-purple-50 rounded-2xl outline-none font-bold text-sm transition-all" />
                  </div>
                  {errors.youtube && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.youtube.message}</span>}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Instagram Link</label>
                  <div className="relative group">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF]" size={18} />
                    <input
                      {...register("instagram", {
                        required: "Instagram profile Link is required",
                        // pattern: {
                        //   value: /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-0_.]+\/?$/,
                        //   message: "Please enter a valid Instagram URL"
                        // }
                      })}
                      type="url"
                      placeholder="https://instagram.com/..."
                      className="w-full pl-12 pr-4 py-3 bg-white border-2 border-gray-100 focus:border-[#6C63FF] focus:ring-4 focus:ring-purple-50 rounded-2xl outline-none font-bold text-sm transition-all" />
                  </div>
                  {errors.instagram && (
                    <span className="text-[10px] text-red-500 font-black ml-1 animate-in fade-in slide-in-from-left-1">
                      {errors.instagram.message}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Hourly Performance Rate (₹)</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</div>
                    <input
                      {...register("hourlyRate", { required: "Rate is required" })}
                      type="number"
                      placeholder="2500"
                      className="w-full pl-10 pr-12 py-3 bg-gray-50 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none font-black text-sm transition-all"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-gray-300">/HR</span>
                  </div>
                </div>

              </div>



              {/* RIGHT COLUMN: LOGISTICS & MEDIA */}
              <div className="space-y-5">
                <h3 className="text-lg font-black flex items-center gap-2">
                  <Globe className="text-[#6C63FF]" size={18} /> Logistics & Media
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Languages</label>
                    <input
                      {...register("languages", { required: "Languate is Require" })}
                      type="text"
                      placeholder="Eng, Hin"
                      className="w-full px-4 py-3 bg-gray-50/80 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none font-bold text-sm transition-all" />
                    {errors.languages && (
                      <span className="text-[10px] text-red-500 font-black ml-1 animate-in fade-in slide-in-from-left-1">
                        {errors.languages.message}
                      </span>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Travel Ready?</label>
                    <select
                      {...register("travel")}
                      className="w-full px-4 py-3 bg-gray-50/80 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none font-bold text-sm appearance-none cursor-pointer transition-all">
                      <option>Within City Only</option>
                      <option>Across Other States</option>
                      <option>Worldwide / International</option>
                    </select>
                  </div>

                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Availability</label>
                  <div className="relative group">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#6C63FF]" size={18} />
                    <select
                      {...register("availability")}
                      className="w-full pl-12 pr-4 py-3 bg-gray-50/80 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none font-bold text-sm appearance-none cursor-pointer transition-all">
                      <option>Anytime (Flexible)</option>
                      <option>Weekends Only</option>
                      <option >Weekdays (Evening)</option>
                      <option>Full-Time Contract</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>

                {/* <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex justify-between">
                    Best Performance Video <span>(MP4/MOV)</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-100 rounded-2xl p-3 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-white hover:border-[#6C63FF] hover:shadow-md transition-all cursor-pointer group relative min-h-[90px]">
                    <UploadCloud size={24} className="text-gray-300 group-hover:text-[#6C63FF] mb-1 group-hover:-translate-y-1 transition-transform" />
                    <p className="text-[11px] font-bold text-gray-400 group-hover:text-[#6C63FF]">
                      Drag & Drop or <span className="underline">Click to upload</span>
                    </p>
                  </div>
                </div> */}

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex justify-between">
                    Performance Video <span>(MP4/MOV)</span>
                  </label>
                  <label className={`border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center transition-all cursor-pointer group relative min-h-[100px] ${videoFileName
                    ? 'bg-purple-50 border-[#6C63FF] shadow-inner'
                    : 'bg-gray-50/50 border-gray-100 hover:bg-white hover:border-[#6C63FF]'
                    }`}>
                    <input
                      type="file"
                      className="hidden"
                      accept="video/*"
                      onChange={handleVideoChange}
                    />

                    {videoFileName ? (
                      <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                        <FileVideo size={28} className="text-[#6C63FF] mb-1" />
                        <p className="text-[11px] font-black text-[#6C63FF] text-center max-w-[200px] truncate">
                          {videoFileName}
                        </p>
                        <span className="text-[9px] text-gray-400 font-bold mt-1">Click to change video</span>
                      </div>
                    ) : (
                      <>
                        <UploadCloud size={24} className="text-gray-300 group-hover:text-[#6C63FF] mb-1 group-hover:-translate-y-1 transition-transform" />
                        <p className="text-[11px] font-bold text-gray-400 group-hover:text-[#6C63FF]">
                          Drag & Drop or <span className="underline">Click to upload video</span>
                        </p>
                      </>
                    )}
                  </label>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Profile Photo</label>
                  <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
                    <div className="w-14 h-14 rounded-full bg-white border-2 border-white shadow-sm overflow-hidden flex-shrink-0">
                      {profilePreview ? <img src={profilePreview} className="w-full h-full object-cover" /> : <User className="w-full h-full p-3 text-gray-200" />}
                    </div>
                    <label className="flex-1 bg-white py-2 px-4 rounded-xl text-[11px] font-black text-[#6C63FF] border border-[#6C63FF]/20 text-center cursor-pointer hover:bg-purple-50 transition-colors">
                      Upload Photo
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                    </label>
                  </div>
                </div>

              </div>
            </div>

            {/* EXPERIENCE TEXTAREA */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                Career Summary <Info size={12} className="text-gray-300" />
              </label>
              <textarea
                {...register("summary",
                  { required: "Summary is required", minLength: { value: 20, message: "Tell us a bit more (min 20 chars)" } })}
                placeholder="Share your top 3 career highlights or specialized training..."
                className="w-full p-4 bg-gray-50/80 border-2 border-transparent focus:border-[#6C63FF] focus:bg-white rounded-2xl outline-none font-bold text-sm min-h-[80px] resize-none transition-all shadow-inner"
              ></textarea>
              {errors.summary && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.summary.message}</span>}
            </div>

            {/* CONTACT SECTION */}
            <div className="pt-4 border-t border-gray-50 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Preferred Contact Method</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Clients will see these details after booking.</p>
                </div>

                {/* TOGGLE */}
                <div className="flex bg-gray-100/80 p-1 rounded-xl w-fit">
                  <button type="button" onClick={() => setValue('contactMethod', 'email')} className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${contactMethod === 'email' ? 'bg-white text-[#6C63FF] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>Email Only</button>
                  <button type="button" onClick={() => setValue('contactMethod', 'phone')} className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${contactMethod === 'phone' ? 'bg-white text-[#6C63FF] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>Phone + Email</button>
                </div>
              </div>

              {/* DYNAMIC PHONE BOX */}
              {contactMethod === 'phone' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#6C63FF]" size={16} />
                    <input
                      type="tel"
                      placeholder="+91 00000 00000"
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: "Enter valid 10-digit Indian number"
                        }
                      })}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-[#6C63FF]/20 focus:border-[#6C63FF] rounded-2xl outline-none font-bold text-sm shadow-sm transition-all"
                    />
                  </div>
                  {errors.phone && <span className="text-[10px] text-red-500 font-bold ml-1">{errors.phone.message}</span>}
                </div>
              )}

              <button className="w-full bg-[#1F2937] text-white py-4 rounded-2xl font-black text-sm shadow-lg hover:bg-[#2d3a4d] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                Submit Portfolio Application <ArrowRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TalentRegistration;