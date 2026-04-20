import React from 'react';
import { Lock } from 'lucide-react';

const AccountSettings = ({ data = {}, onChange, errors = {} }) => (
  <div className="space-y-10">
    <div className="space-y-6">
      
      <div className="flex items-center gap-3">
        <Lock className="text-indigo-600" size={20} />
        <h3 className="text-2xl font-black text-slate-900">Security</h3>
      </div>

      <div className="grid grid-cols-1 gap-6">

        {/* 🔥 CURRENT PASSWORD */}
        <InputField
          label="Current Password"
          type="password"
          value={data.currentPassword}
          onChange={(e) => onChange("currentPassword", e.target.value)}
          error={errors.currentPassword}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* 🔥 NEW PASSWORD */}
          <InputField
            label="New Password"
            type="password"
            value={data.newPassword}
            onChange={(e) => onChange("newPassword", e.target.value)}
            placeholder="Min 8 characters"
            error={errors.newPassword}
          />

          {/* 🔥 CONFIRM PASSWORD */}
          <InputField
            label="Confirm Password"
            type="password"
            value={data.confirmPassword}
            onChange={(e) => onChange("confirmPassword", e.target.value)}
            placeholder="Repeat password"
            error={errors.confirmPassword}
          />

        </div>
      </div>
    </div>
  </div>
);

const InputField = ({ label, type, value, onChange, placeholder, error }) => (
  <div className="space-y-2">
    
    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
      {label}
    </label>

    <input
      type={type}
      value={value || ""}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full rounded-2xl p-4 font-bold ${
        error
          ? "border border-red-400 bg-red-50"
          : "bg-slate-50"
      }`}
    />

    {error && (
      <p className="text-[10px] text-red-500 font-bold ml-1">
        {error}
      </p>
    )}
  </div>
);

export default AccountSettings;