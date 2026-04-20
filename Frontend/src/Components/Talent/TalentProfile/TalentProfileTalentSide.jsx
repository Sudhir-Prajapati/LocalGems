import React, { useEffect, useState } from 'react';
import {
    Instagram, Youtube, MapPin, Globe, Clock,
    Languages, Calendar, MessageSquare,
    PlayCircle, Award, CheckCircle2, Phone, Mail,
    IndianRupee, Eye, Star, Edit3, ExternalLink,
    TrendingUp, ShieldCheck, User, Video, DollarSign
} from 'lucide-react';
import Api from '../../../api/axios';
import { useNavigate } from 'react-router-dom';

const TalentProfileDashboard = () => {

    const [talent, setTalent] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate()

    useEffect(() => {
        const fetchTalent = async () => {
            try {
                const res = await Api.get("/talent/me");
                setTalent(res.data.data);
            } catch (error) {
                console.error("Error fetching talent:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTalent();
    }, []);

    if (loading) return <h1>Loading...</h1>;
    if (!talent) return <h1>No Data</h1>;

    const getVideoId = (url) => {
        if (!url) return "";
        const match = url.match(/v=([^&]+)/);
        return match ? match[1] : "";
    };

    const videoId = getVideoId(talent?.youtubeLink);


    return (
        <div className="min-h-screen bg-[#F3F4F6] font-sans">

            {/* 1. TOP MANAGEMENT HEADER */}
            <div className="bg-white border-b border-gray-200 px-12 py-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#6C63FF] to-[#4A43D1] rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-purple-100">
                            {talent?.userId?.fullName?.charAt(0)}
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h1 className="text-2xl font-black text-gray-900">{talent?.userId?.fullName}</h1>
                                {talent?.verified && <ShieldCheck size={20} className="text-blue-500 fill-blue-50" />}
                            </div>
                            <p className="text-gray-500 font-medium flex items-center gap-2">
                                {talent?.primarySkill} • <span className="text-green-500 font-bold uppercase text-[10px] tracking-widest bg-green-50 px-2 py-0.5 rounded-md border border-green-100">{talent.status}</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        {/* <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all">
                            <ExternalLink size={18} /> View Public Profile
                        </button> */}
                        <button
                            onClick={() => { navigate("/edit-profile") }}
                            className="flex items-center gap-2 bg-[#6C63FF] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-[#5a52e0] transition-all shadow-lg shadow-purple-100">
                            <Edit3 size={18} /> Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-12 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* LEFT: ANALYTICS & QUICK INFO */}
                    <div className="lg:col-span-4 space-y-6">

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <StatCard icon={<Eye size={20} className="text-blue-500" />} label="Profile Views" value={talent?.profileViews} color="bg-blue-50" />
                            <StatCard icon={<Star size={20} className="text-yellow-500" />} label={`${talent?.totalReviews || 0} Reviews`}
                                value={`${talent?.talentRating || 0}`}
                                color="bg-yellow-50" />
                        </div>

                        {/* Private Details Card */}
                        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <User size={16} /> Account Info
                            </h3>
                            <div className="space-y-4">
                                <DetailItem label="Email Address" value={talent?.userId?.email} />
                                <DetailItem label="Phone Number" value={talent?.phone} />
                                <DetailItem label="Location" value={`${talent?.userId?.city}, ${talent?.userId?.state}`} />
                                <DetailItem label="Contact Via" value={talent?.contactMethod?.toUpperCase()} />
                            </div>
                        </div>

                        {/* Social Connections */}
                        <div className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Connected Platforms</h3>
                            <div className="grid grid-cols-1 gap-3">
                                <SocialLink
                                    icon={<Instagram size={20} />}
                                    label="Instagram"
                                    status="Active"
                                    url={talent.instagramLink}
                                    brandColor="hover:bg-pink-50 hover:text-pink-600 hover:border-pink-100"
                                    iconColor="text-pink-500"
                                />
                                <SocialLink
                                    icon={<Youtube size={20} />}
                                    label="YouTube"
                                    status="Active"
                                    url={talent.youtubeLink}
                                    brandColor="hover:bg-red-50 hover:text-red-600 hover:border-red-100"
                                    iconColor="text-red-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: PROFILE CONTENT PREVIEW */}
                    <div className="lg:col-span-8 space-y-8">

                        {/* Summary & Rates */}
                        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-start mb-6">
                                <h3 className="text-xl font-bold text-gray-900">Bio & Experience</h3>
                                <div className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl">
                                    <DollarSign size={16} className="text-purple-400" />
                                    <span className="font-black text-lg">₹{talent?.hourlyRate}</span>
                                    <span className="text-[10px] text-gray-400 font-normal">/hr</span>
                                </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed font-medium bg-gray-50 p-6 rounded-2xl italic">
                                "{talent?.summary}"
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
                                <InfoBlock icon={<Award className="text-purple-500" />} label="Expertise" value={talent?.expLevel} />
                                <InfoBlock icon={<Globe className="text-blue-500" />} label="Travel" value={talent?.travel} />
                                <InfoBlock icon={<Languages className="text-green-500" />} label="Languages" value={talent?.languages?.join(", ")} />
                                <InfoBlock icon={<Clock className="text-orange-500" />} label="Availability" value={talent?.availability} />
                            </div>
                        </div>

                        {/* Video Preview */}
                        <div className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Video size={20} className="text-red-500" /> Demo Video
                            </h3>

                            {talent?.demoVideo && (
                                <a
                                    href={talent.demoVideo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block relative aspect-video bg-black rounded-2xl overflow-hidden border border-gray-200"
                                >
                                    {/* 🎥 Video Preview */}
                                    <video
                                        src={talent.demoVideo}
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition"
                                        muted
                                    />

                                    {/* ▶ Play Button Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition">
                                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                                            <PlayCircle size={32} className="text-purple-600" />
                                        </div>
                                    </div>
                                </a>
                            )}

                            <p className="text-[12px] text-center text-gray-400 mt-3 font-semibold">
                                Click to watch full video
                            </p>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
};

// --- HELPER COMPONENTS ---

const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
        <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-3`}>
            {icon}
        </div>
        <p className="text-2xl font-black text-gray-900 leading-none">{value}</p>
        <p className="text-[10px] font-bold text-gray-400 uppercase mt-2">{label}</p>
    </div>
);

const DetailItem = ({ label, value }) => (
    <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mb-0.5">{label}</p>
        <p className="text-sm font-bold text-gray-800 break-words">{value}</p>
    </div>
);

const InfoBlock = ({ icon, label, value }) => (
    <div className="space-y-2">
        <div className="flex items-center gap-2">
            {icon}
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</span>
        </div>
        <p className="text-sm font-bold text-gray-900">{value}</p>
    </div>
);

const SocialLink = ({ icon, label, status, url, brandColor, iconColor }) => (
    <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-between p-4 rounded-2xl border border-slate-50 bg-slate-50/50 
    transition-all duration-300 group cursor-pointer ${brandColor}`}
    >
        <div className="flex items-center gap-4">
            {/* Icon wrapper with a subtle backplate that brightens on hover */}
            <div className={`p-2.5 rounded-xl transition-colors duration-300 ${iconColor} bg-white shadow-sm group-hover:bg-transparent`}>
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-black text-slate-700 group-hover:text-inherit transition-colors">
                    {label}
                </span>
                <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest group-hover:text-inherit opacity-70">
                    {status}
                </span>
            </div>
        </div>

        {/* Animated Arrow that appears/moves on hover */}
        <div className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
            <ExternalLink size={16} />
        </div>
    </a>
);


export default TalentProfileDashboard;