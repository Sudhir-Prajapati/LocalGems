
const PersonalInfoForm = ({ data = {}, onChange, errors = {}  }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <EditField
      label="Full Name"
      value={data?.fullName}
      onChange={(e) => onChange("fullName", e.target.value)}
      error={errors?.fullName}
    />

    <EditField
      label="Email Address"
      value={data?.email || ""}
      readonly
    />

    <EditField
      label="Phone Number"
      value={data?.phone}
      onChange={(e) => onChange("phone", e.target.value)}
      error={errors?.phone}
    />

    <div className="space-y-2">
      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
        Gender
      </label>

      <select
        value={data?.gender || ""}
        onChange={(e) => onChange("gender", e.target.value)}
        className={`w-full rounded-2xl p-4 font-bold ${
          errors.gender ? "border border-red-400" : "bg-gray-50"
        }`}
      >
        <option value="">Select</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      {errors?.gender && (
        <p className="text-[10px] text-red-500 font-bold ml-1">
          {errors?.gender}
        </p>
      )}
    </div>

  </div>
);

const EditField = ({ label, value, onChange, readonly = false, error }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
      {label}
    </label>

    <input
      type="text"
      value={value || ""}
      onChange={onChange}
      readOnly={readonly}
      className={`w-full rounded-2xl p-4 font-bold ${
        error
          ? "border border-red-400 bg-red-50"
          : "bg-gray-50"
      } ${readonly ? "opacity-60 cursor-not-allowed" : ""}`}
    />

    {error && (
      <p className="text-[10px] text-red-500 font-bold ml-1">
        {error}
      </p>
    )}
  </div>
);

export default PersonalInfoForm;