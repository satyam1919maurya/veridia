import React, { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaGithub,
  FaLinkedin,
  FaEdit,
  FaFileUpload,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import EditProfile from "../../components/applicants/EditProfile";
import { useCookies } from "react-cookie";
import axios from "axios";

const Profile = () => {
  const navigate = useNavigate();
  const [cookies] = useCookies(["user"]); // user cookie contains userId
  const [editProfile, setEditProfile] = useState(false);

  // 🔹 profile data from Candidate collection
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const userId = cookies?.user?._id; // 👈 signup userId

  useEffect(() => {
    document.title = "Profile";

    // 🔹 Fetch candidate profile
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API}/candidate/profile/${userId}`
        );

        setProfile(res.data.data); // backend → Candidate document
      } catch (error) {
        const message = error?.response?.data?.message;

        // 🔹 If profile/resume missing → redirect to profile form
        if (
          message === "Candidate profile not found" ||
          message === "Resume not uploaded"
        ) {
          navigate("/candidate/profile");
        }
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchProfile();
  }, [userId, navigate]);

  // 🔹 Show loader while API call runs
  if (loading) {
    return <p className="text-center mt-20">Loading profile...</p>;
  }

  // 🔹 Edit mode
  if (editProfile) {
    return <EditProfile setEditProfile={setEditProfile} profile={profile} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-4 md:p-8 flex justify-center items-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-8">

        {/* ================= Header ================= */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Avatar → initials from name */}
          <div className="w-20 h-20 rounded-full bg-purple-600 text-white 
              flex items-center justify-center text-3xl font-bold">
            {profile?.name?.slice(0, 2).toUpperCase()}
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
              {profile?.name}
            </h1>
            <p className="text-gray-500">
              {profile?.experienceLevel || "Candidate"}
            </p>
          </div>

          <button
            onClick={() => setEditProfile(true)}
            className="flex items-center gap-2 px-4 py-2 
            rounded-lg bg-purple-600 text-white text-sm font-semibold 
            hover:bg-purple-700 transition"
          >
            <FaEdit /> Edit Profile
          </button>
        </div>

        <Divider />

        {/* ================= Personal Info ================= */}
        <Section title="Personal Information" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info icon={<FaEnvelope />} label="Email" value={profile?.email} />
          <Info icon={<FaPhoneAlt />} label="Phone" value={profile?.phone} />
          <Info icon={<FaMapMarkerAlt />} label="Location" value={profile?.location} />
        </div>

        <Divider />

        {/* ================= Education ================= */}
        <Section title="Education" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info icon={<FaGraduationCap />} label="Degree" value={profile?.education?.degree} />
          <Info icon={<FaGraduationCap />} label="University" value={profile?.education?.university} />
          <Info icon={<FaGraduationCap />} label="Duration" value={profile?.education?.duration} />
        </div>

        <Divider />

        {/* ================= Experience ================= */}
        <Section title="Experience" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info icon={<FaBriefcase />} label="Role" value={profile?.experience?.role} />
          <Info icon={<FaBriefcase />} label="Company" value={profile?.experience?.company} />
          <Info icon={<FaBriefcase />} label="Duration" value={profile?.experience?.duration} />
        </div>

        <Divider />

        {/* ================= Professional ================= */}
        <Section title="Professional Details" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info
            icon={<FaUser />}
            label="Skills"
            value={profile?.skills?.join(", ")}
          />
          <Info
            icon={<FaBriefcase />}
            label="Experience Level"
            value={profile?.experienceLevel}
          />
        </div>

        <Divider />

        {/* ================= Links ================= */}
        <Section title="Profile Links" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {profile?.github && (
            <LinkCard icon={<FaGithub />} label="GitHub" link={profile.github} />
          )}
          {profile?.linkedin && (
            <LinkCard icon={<FaLinkedin />} label="LinkedIn" link={profile.linkedin} />
          )}

          {/* Resume Upload */}
          <label className="flex items-center gap-3 bg-slate-50 rounded-xl p-4 
              hover:bg-purple-50 transition cursor-pointer">
            <div className="text-purple-600 text-xl">
              <FaFileUpload />
            </div>

            <div className="flex-1">
              <p className="text-xs text-gray-500">Resume</p>
              <p className="text-sm font-medium text-purple-700">
                {profile?.resume ? "Update Resume" : "Upload Resume"}
              </p>
            </div>

            <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
          </label>
        </div>
      </div>
    </div>
  );
};

/* ================= Reusable Components ================= */

const Section = ({ title }) => (
  <div className="flex items-center justify-between">
    <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
  </div>
);

const Info = ({ icon, label, value }) => (
  <div className="flex gap-3 bg-slate-50 rounded-xl p-4">
    <div className="text-purple-600 text-lg">{icon}</div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-gray-800">
        {value || "—"}
      </p>
    </div>
  </div>
);

const LinkCard = ({ icon, label, link }) => (
  <a
    href={link}
    target="_blank"
    rel="noreferrer"
    className="flex items-center gap-3 bg-slate-50 rounded-xl p-4 
    hover:bg-purple-50 transition"
  >
    <div className="text-purple-600 text-xl">{icon}</div>
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-medium text-purple-700 truncate">
        {link}
      </p>
    </div>
  </a>
);

const Divider = () => <div className="border-t border-gray-200" />;

export default Profile;