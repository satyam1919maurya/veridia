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
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import EditProfile from "../../components/applicants/EditProfile";
import { useCookies } from "react-cookie";

const Profile = () => {
    const navigate = useNavigate()
    const [cookie, ,] = useCookies()
    const [editProfile, setEditProfile] = useState(false)


    return editProfile ? <EditProfile setEditProfile={setEditProfile} /> : (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-4 md:p-8 flex justify-center items-center">

            {/* ONE MAIN CARD */}
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-8">

                {/* ================= Header ================= */}
                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-purple-600 text-white 
            flex items-center justify-center text-3xl font-bold">
                        SM
                    </div>

                    <div className="flex-1 text-center sm:text-left">
                        <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
                            Satyam Maurya
                        </h1>
                        <p className="text-gray-500">
                            Frontend Developer Intern
                        </p>
                    </div>

                    {/* <Link to='/editprofile'> */}
                    <button onClick={() => setEditProfile(true)} className="flex items-center gap-2 px-4 py-2 
                        rounded-lg bg-purple-600 text-white text-sm font-semibold 
                         hover:bg-purple-700 transition">
                        <FaEdit /> Edit Profile
                    </button>
                    {/* </Link> */}
                </div>

                <Divider />

                {/* ================= Personal Info ================= */}
                <Section title="Personal Information" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Info icon={<FaEnvelope />} label="Email" value="satyam@gmail.com" />
                    <Info icon={<FaPhoneAlt />} label="Phone" value="+91 98765 43210" />
                    <Info icon={<FaMapMarkerAlt />} label="Location" value="Uttar Pradesh, India" />
                </div>

                <Divider />

                {/* ================= Education ================= */}
                <Section title="Education" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Info icon={<FaGraduationCap />} label="Degree" value="B.Tech (CSE)" />
                    <Info icon={<FaGraduationCap />} label="University" value="AKTU University" />
                    <Info icon={<FaGraduationCap />} label="Duration" value="2022 – 2026" />
                </div>

                <Divider />

                {/* ================= Experience ================= */}
                <Section title="Experience" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Info icon={<FaBriefcase />} label="Role" value="Frontend Developer Intern" />
                    <Info icon={<FaBriefcase />} label="Company" value="Veridia.io" />
                    <Info icon={<FaBriefcase />} label="Duration" value="Jan 2026 – Present" />
                </div>

                <Divider />

                {/* ================= Professional Details ================= */}
                <Section title="Professional Details" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Info icon={<FaUser />} label="Skills" value="React, Tailwind, JavaScript" />
                    <Info icon={<FaBriefcase />} label="Experience Level" value="Fresher / Intern" />
                </div>

                <Divider />

                {/* ================= Profile Links ================= */}
                <Section title="Profile Links" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <LinkCard
                        icon={<FaGithub />}
                        label="GitHub"
                        link="https://github.com/username"
                    />
                    <LinkCard
                        icon={<FaLinkedin />}
                        label="LinkedIn"
                        link="https://linkedin.com/in/username"
                    />
                </div>

            </div>
        </div>
    );
};

/* ================= Reusable Components ================= */

const Section = ({ title }) => (
    <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <button className="flex items-center gap-1 text-sm text-purple-600 hover:text-purple-700 font-medium">
            <FaEdit /> Edit
        </button>
    </div>
);

const Info = ({ icon, label, value }) => (
    <div className="flex gap-3 bg-slate-50 rounded-xl p-4">
        <div className="text-purple-600 text-lg">{icon}</div>
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-sm font-medium text-gray-800">{value}</p>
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

const Divider = () => (
    <div className="border-t border-gray-200" />
);

export default Profile;
