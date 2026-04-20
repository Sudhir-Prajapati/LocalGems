import React, { useState } from 'react';
import { User, MapPin, ArrowRight, Phone, ChevronDown } from 'lucide-react';
import LocalGemsLogo from "../assets/LocalGems_Logo.png";
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import axios from "../api/axios";
import { useAuth } from '../context/AuthContext';
import { stateCityMap } from "../Data/data";

const UserRegistration = () => {
    const [gender, setGender] = useState('Male');
    const { user } = useAuth();
    const navigate = useNavigate();
    const [selectedState, setSelectedState] = useState("");
    const [cities, setCities] = useState([]);

    const indianStates = Object.keys(stateCityMap);

    const { register, handleSubmit, setValue, formState: { errors } } = useForm({
        mode: "onChange",
        defaultValues: { gender: 'Male' }
    });

    const handleStateChange = (value) => {
        setSelectedState(value);
        setCities(stateCityMap[value] || []);
        setValue("state", value);
        setValue("city", "");
    };

    const onSubmit = async (data) => {
        console.log("data is : ", data)
        try {
            const res = await axios.patch("/user/complete-profile", data);
            if (res.data.success) {
                const role = user?.role;
                role === "talent"
                    ? toast.success("Data Saved. Fill the Talent Information.")
                    : toast.success("Data Saved Successfully.");
                role === "talent" ? navigate("/talent-registration") : navigate("/");
            }
        } catch (error) {
            if (error.response?.status === 401) {
                toast.error("Session expired. Please sign up again.");
                navigate("/signup");
            } else {
                toast.error(error.response?.data?.message || "Failed to save profile.");
            }
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#F8FAFC] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
            {/* BACKGROUND ACCENTS */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#6C63FF] via-[#9333EA] to-[#6C63FF]"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#6C63FF] opacity-[0.05] rounded-full blur-3xl"></div>

            <div className="w-full max-w-[480px] bg-white rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-100 relative z-10">
                {/* HEADER */}
                <div className="px-10 pt-10 pb-6 text-center">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-50">
                            <img src={LocalGemsLogo} alt="Logo" className="w-8 h-8 object-contain" />
                        </div>
                    </div>
                    <h2 className="text-3xl font-black text-[#1F2937] tracking-tight mb-2">Create Account</h2>
                    <div className="flex items-center justify-center gap-3">
                        <span className="h-1 w-8 bg-[#6C63FF] rounded-full"></span>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest">Step 01: Profile Info</p>
                        <span className="h-1 w-8 bg-gray-100 rounded-full"></span>
                    </div>
                </div>

                {/* FORM */}
                <div className="px-10 pb-10">
                    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>

                        {/* FULL NAME */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                <input
                                    type="text"
                                    placeholder="Enter your legal name"
                                    {...register("fullName", { required: "Name is required" })}
                                    className={`w-full pl-12 pr-4 h-12 bg-white border rounded-2xl outline-none transition-all font-semibold text-sm ${errors.fullName ? 'border-red-300' : 'border-gray-200 focus:border-[#6C63FF] focus:ring-4 focus:ring-purple-50'}`}
                                />
                            </div>
                            {errors.fullName && <p className="text-[10px] text-red-500 font-bold ml-1">{errors.fullName.message}</p>}
                        </div>

                        {/* GENDER */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Gender Identity</label>
                            <div className="grid grid-cols-3 gap-3">
                                {['Male', 'Female', 'Other'].map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        onClick={() => { setGender(option); setValue("gender", option); }}
                                        className={`py-3 rounded-xl border-2 text-xs font-bold transition-all ${gender === option ? 'border-[#6C63FF] bg-purple-50 text-[#6C63FF]' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* PHONE */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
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
                                    className={`w-full pl-12 pr-4 h-12 bg-white border rounded-2xl outline-none transition-all font-semibold text-sm border-gray-200 focus:border-[#6C63FF]`}
                                />
                            </div>
                            {errors.phone && (
                                <p className="text-[10px] text-red-500 font-bold ml-1">
                                    {errors.phone.message}
                                </p>
                            )}
                        </div>

                        {/* LOCATION SECTION - FIXED OVERLAP */}
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Work Hub (State)</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 z-10" size={18} />
                                    <select
                                        {...register("state", { required: "State is required" })}
                                        onChange={(e) => handleStateChange(e.target.value)}
                                        className="w-full pl-12 pr-10 h-12 bg-white border border-gray-200 rounded-2xl appearance-none font-semibold text-sm focus:border-[#6C63FF] outline-none transition-all"
                                    >
                                        <option value="">Select State</option>
                                        {indianStates.map((state) => <option key={state} value={state}>{state}</option>)}
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                </div>
                                {errors.state && (
                                    <p className="text-[10px] text-red-500 font-bold ml-1">
                                        {errors.state.message}
                                    </p>
                                )}
                            </div>

                            {selectedState && (
                                <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Select City</label>
                                    <div className="relative">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#6C63FF]/20" />
                                        <select
                                            {...register("city", { required: "City is required" })}
                                            className="w-full pl-12 pr-10 h-12 bg-white border border-gray-200 rounded-2xl appearance-none font-semibold text-sm focus:border-[#6C63FF] outline-none transition-all"
                                        >
                                            <option value="">Choose City</option>
                                            {cities.map((city) => <option key={city} value={city}>{city}</option>)}
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                    </div>
                                    {errors.city && (
                                        <p className="text-[10px] text-red-500 font-bold ml-1">
                                            {errors.city.message}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        <button className="w-full bg-[#1F2937] text-white h-14 rounded-2xl font-black text-sm shadow-xl hover:bg-[#2d3a4d] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 mt-4">
                            Proceed to Next Step <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-gray-50 text-center">
                        <p className="text-gray-500 font-bold text-sm">
                            Joined before? <span onClick={() => navigate("/login")} className="text-[#6C63FF] underline cursor-pointer ml-1">Sign In</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserRegistration;