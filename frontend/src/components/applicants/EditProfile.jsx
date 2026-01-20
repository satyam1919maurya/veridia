import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaGithub,
  FaLinkedin,
  FaSave,
} from "react-icons/fa";

const EditProfile = ({setEditProfile}) => {
  const [formData, setFormData] = useState({
    name: "Satyam Maurya",
    role: "Frontend Developer Intern",
    experienceLevel: "Fresher / Intern",
    email: "satyam@gmail.com",
    phone: "+91 98765 43210",
    location: "Uttar Pradesh, India",
    degree: "B.Tech (CSE)",
    university: "AKTU University",
    duration: "2022 – 2026",
    company: "Veridia.io",
    experienceRole: "Frontend Developer Intern",
    experienceDuration: "Jan 2026 – Present",
    skills: "React, Tailwind, JavaScript",
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Profile:", formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-4 md:p-8 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
            Edit Profile
          </h1>
          <button
            type="submit"
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition"
          >
            <FaSave /> Save Changes
          </button>
          <button
          onClick={()=>setEditProfile(false)}
            // type="submit"
            className="flex items-center gap-2 bg-gray-100 text-gray-500 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition cursor-pointer"
          >
            <FaSave /> Cancel
          </button>
        </div>

        <Divider />

        {/* Personal Info */}
        <Section title="Personal Information" />
        <Grid>
          <Input icon={<FaUser />} label="Full Name" name="name" value={formData.name} onChange={handleChange} />
          <Input icon={<FaBriefcase />} label="Current Role" name="role" value={formData.role} onChange={handleChange} />
          <Input icon={<FaEnvelope />} label="Email" name="email" value={formData.email} onChange={handleChange} />
          <Input icon={<FaPhoneAlt />} label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
          <Input icon={<FaMapMarkerAlt />} label="Location" name="location" value={formData.location} onChange={handleChange} />
        </Grid>

        <Divider />

        {/* Education */}
        <Section title="Education" />
        <Grid>
          <Input icon={<FaGraduationCap />} label="Degree" name="degree" value={formData.degree} onChange={handleChange} />
          <Input icon={<FaGraduationCap />} label="University" name="university" value={formData.university} onChange={handleChange} />
          <Input icon={<FaGraduationCap />} label="Duration" name="duration" value={formData.duration} onChange={handleChange} />
        </Grid>

        <Divider />

        {/* Experience */}
        <Section title="Experience" />
        <Grid>
          <Select
            icon={<FaBriefcase />}
            label="Experience Level"
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            options={[
              "Fresher",
              "Intern",
              "Experienced",
            ]}
          />
          <Input icon={<FaBriefcase />} label="Company" name="company" value={formData.company} onChange={handleChange} />
          <Input icon={<FaBriefcase />} label="Role" name="experienceRole" value={formData.experienceRole} onChange={handleChange} />
          <Input icon={<FaBriefcase />} label="Duration" name="experienceDuration" value={formData.experienceDuration} onChange={handleChange} />
        </Grid>

        <Divider />

        {/* Professional */}
        <Section title="Professional Details" />
        <Grid>
          <Input icon={<FaUser />} label="Skills" name="skills" value={formData.skills} onChange={handleChange} />
        </Grid>

        <Divider />

        {/* Links */}
        <Section title="Profile Links" />
        <Grid>
          <Input icon={<FaGithub />} label="GitHub URL" name="github" value={formData.github} onChange={handleChange} />
          <Input icon={<FaLinkedin />} label="LinkedIn URL" name="linkedin" value={formData.linkedin} onChange={handleChange} />
        </Grid>
      </form>
    </div>
  );
};

/* ================= Reusable Components ================= */

const Section = ({ title }) => (
  <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
);

const Grid = ({ children }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
);

const Input = ({ icon, label, name, value, onChange }) => (
  <div className="bg-slate-50 rounded-xl p-4">
    <label className="text-xs text-gray-500">{label}</label>
    <div className="flex items-center gap-3 mt-1">
      <span className="text-purple-600">{icon}</span>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-transparent outline-none text-sm font-medium text-gray-800"
      />
    </div>
  </div>
);

const Select = ({ icon, label, name, value, onChange, options }) => (
  <div className="bg-slate-50 rounded-xl p-4">
    <label className="text-xs text-gray-500">{label}</label>
    <div className="flex items-center gap-3 mt-1">
      <span className="text-purple-600">{icon}</span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full bg-transparent outline-none text-sm font-medium text-gray-800"
      >
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </div>
  </div>
);

const Divider = () => <div className="border-t border-gray-200" />;

export default EditProfile;
