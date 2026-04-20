import React, { useState, useEffect } from 'react';
import {
  User, Shield, MapPin, Calendar, Image as ImageIcon,
  Save, X, Sparkles, Globe, Video, DollarSign, Camera
} from 'lucide-react';

// Sub-components (Code provided below)
import ProfileHeaderEdit from './ProfileHeaderEdit';
import PersonalInfoForm from './PersonalInfoForm';
import SkillsExperienceForm from './SkillsExperienceForm';
import MediaLinksForm from './MediaLinksForm.jsx';
import AccountSettings from './AccountSettings.jsx';
import Api from "../../../api/axios.js"
import toast from 'react-hot-toast';

const EditProfilePage = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Tab configuration matching your Schema
  const tabs = [
    { id: 'General', label: 'Basic Info', icon: <User size={18} /> },
    { id: 'Professional', label: 'Professional', icon: <Sparkles size={18} /> },
    { id: 'Media', label: 'Social & Media', icon: <Video size={18} /> },
    // { id: 'Settings', label: 'Security', icon: <Shield size={18} /> },
  ];

  const [formData, setFormData] = useState({
    fullName: "",
    primarySkill: "",
    expLevel: "",
    hourlyRate: "",
    instagramLink: "",
    youtubeLink: "",
    summary: "",
    travel: "",
    profilePic: null,
    profilePicPreview: "",
    demoVideo: null,
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await Api.get("/talent/me");

        const data = res.data.data;

        setFormData({
          fullName: data?.userId?.fullName || "",
          email: data?.userId?.email || "",
          phone: data?.userId?.phone || "",
          gender: data?.userId?.gender || "",

          primarySkill: data?.primarySkill || "",
          expLevel: data?.expLevel || "",
          hourlyRate: data?.hourlyRate || "",
          instagramLink: data?.instagramLink || "",
          youtubeLink: data?.youtubeLink || "",
          summary: data?.summary || "",
          travel: data?.travel || "",

          profilePic: data?.profilePic || "",
          profilePicPreview: data?.profilePic || "",
          demoVideo: data?.demoVideo || "",

          // currentPassword: "",
          // newPassword: "",
          // confirmPassword: ""
        });

      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (field, value) => {
    if (field === "profilePic" && value instanceof File) {
      const preview = URL.createObjectURL(value);

      setFormData(prev => ({
        ...prev,
        profilePic: value,          // actual file (for upload)
        profilePicPreview: preview  // preview URL (for UI)
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const validateForm = () => {
    let newErrors = {};

    if (formData.summary && formData.summary.length < 20) {
      newErrors.summary = "Minimum 20 characters required";
    }

    if (formData.hourlyRate && formData.hourlyRate <= 0) {
      newErrors.hourlyRate = "Enter valid rate";
    }

    if (formData.instagramLink) {
      const instaRegex = /^(https?:\/\/)?(www\.)?instagram\.com\/.+$/;
      if (!instaRegex.test(formData.instagramLink)) {
        newErrors.instagramLink = "Invalid Instagram URL";
      }
    }

    if (formData.youtubeLink) {
      const ytRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/;
      if (!ytRegex.test(formData.youtubeLink)) {
        newErrors.youtubeLink = "Invalid YouTube URL";
      }
    }

    setErrors(newErrors);

    return {
      isValid: Object.keys(newErrors).length === 0,
      newErrors
    };
  };

  const validateProfessional = () => {
    let newErrors = {};

    if (!formData.primarySkill) {
      newErrors.primarySkill = "Select your skill";
    }

    if (!formData.expLevel) {
      newErrors.expLevel = "Select experience level";
    }

    if (!formData.hourlyRate || formData.hourlyRate <= 0) {
      newErrors.hourlyRate = "Enter valid rate";
    }

    if (!formData.travel) {
      newErrors.travel = "Select travel policy";
    }

    if (!formData.summary || formData.summary.length < 20) {
      newErrors.summary = "Minimum 20 characters required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSaveAll = async () => {
    const { isValid, newErrors } = validateForm();

    if (!isValid) {
      console.log("Validation Errors:", newErrors);
      const firstError = Object.values(newErrors)[0];
      alert(firstError || "Fix errors before submitting ❌");
      return;
    }
    setLoading(true);

    try {
      const form = new FormData();

      if (formData.primarySkill)
        form.append("primarySkill", formData.primarySkill);

      if (formData.expLevel)
        form.append("expLevel", formData.expLevel);

      if (formData.hourlyRate)
        form.append("hourlyRate", formData.hourlyRate);

      if (formData.instagramLink)
        form.append("instagramLink", formData.instagramLink);

      if (formData.youtubeLink)
        form.append("youtubeLink", formData.youtubeLink);

      if (formData.summary)
        form.append("summary", formData.summary);

      if (formData.travel)
        form.append("travel", formData.travel);

      if (formData.profilePic instanceof File) {
        form.append("profilePic", formData.profilePic);
      }

      if (formData.demoVideo instanceof File) {
        form.append("demoVideo", formData.demoVideo);
      }

      console.log("Sending data:", formData);

      // ✅ Talent update
      await Api.put("/talent/talent-registration", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // ✅ User update
      await Api.patch("/user/complete-profile", {
        fullName: formData.fullName,
        phone: formData.phone,
        gender: formData.gender,
      });

      const res = await Api.get("/talent/me");
      const updated = res.data.data;

      console.log("updated data : ", updated)

      setFormData({
        fullName: updated?.userId?.fullName || "",
        email: updated?.userId?.email || "",
        phone: updated?.userId?.phone || "",
        gender: updated?.userId?.gender || "",

        primarySkill: updated?.primarySkill || "",
        expLevel: updated?.expLevel || "",
        hourlyRate: updated?.hourlyRate || "",
        instagramLink: updated?.instagramLink || "",
        youtubeLink: updated?.youtubeLink || "",
        summary: updated?.summary || "",
        travel: updated?.travel || "",

        profilePic: updated?.profilePic || "",
        profilePicPreview: updated?.profilePic || "",
        demoVideo: updated?.demoVideo || "",
      });

      // alert("Profile Updated Successfully ✅");
      toast.success("Profile Updated Successfully ✅")
      setTimeout(() => {
        window.location.reload();
      }, 500);

    } catch (err) {
      console.error(err);

      alert(
        err?.response?.data?.message ||
        "Update failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };
  console.log("form data: ", formData)

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 pt-28 px-6">
      <div className="max-w-4xl mx-auto">

        {/* TOP SECTION: Header & Breadcrumbs */}
        <div className="mb-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <ProfileHeaderEdit data={formData} onChange={handleChange} />
          <div className="flex gap-3">
            {/* <button className="px-6 py-3 rounded-2xl font-black text-slate-400 hover:bg-slate-100 transition-all text-sm">
              Discard
            </button> */}
            <button
              onClick={handleSaveAll}
              className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2 text-sm"
            >
              {loading ? "Syncing..." : <><Save size={18} /> Update Profile</>}
            </button>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex bg-white/60 backdrop-blur-md p-1.5 rounded-[2rem] border border-slate-200 mb-8 overflow-x-auto no-scrollbar shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-8 py-3.5 rounded-[1.6rem] font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap
                ${activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-xl'
                  : 'text-slate-400 hover:text-indigo-600'}`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* MAIN FORM CONTAINER */}
        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50 p-8 md:p-12">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === 'General' && (
              <PersonalInfoForm data={formData} onChange={handleChange} errors={errors} />
            )}

            {activeTab === 'Professional' && (
              <SkillsExperienceForm data={formData} onChange={handleChange} errors={errors} />
            )}

            {activeTab === 'Media' && (
              <MediaLinksForm data={formData} onChange={handleChange} errors={errors} />
            )}
            {/* {activeTab === 'Settings' && (
              <AccountSettings data={formData} onChange={handleChange} errors={errors} />
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfilePage;