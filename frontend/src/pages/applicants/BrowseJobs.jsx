import React from "react";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaClock,
  FaBookmark,
} from "react-icons/fa";

const BrowseJobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Veridia.io",
      location: "Remote",
      type: "Internship",
      experience: "0–1 Years",
      salary: "₹15k – ₹25k / month",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "TechNova",
      location: "Bangalore",
      type: "Full-Time",
      experience: "1–3 Years",
      salary: "₹8 – ₹12 LPA",
    },
    {
      id: 3,
      title: "Data Analyst Intern",
      company: "GreenStack",
      location: "Remote",
      type: "Internship",
      experience: "0–1 Years",
      salary: "₹20k / month",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          Browse Jobs
        </h1>
        <p className="text-slate-500 mt-2 max-w-xl">
          Explore curated opportunities that match your skills and career goals.
        </p>
      </div>

      {/* Job Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="group relative rounded-2xl border border-white/40 
            bg-white/70 backdrop-blur-xl shadow-sm 
            hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Card Content */}
            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <h2 className="text-lg font-semibold text-slate-800 group-hover:text-purple-600 transition">
                  {job.title}
                </h2>
                <p className="text-sm text-slate-500 mt-1">{job.company}</p>
              </div>

              {/* Salary Badge */}
              <span className="inline-block text-xs font-medium px-3 py-1 rounded-full 
                bg-purple-100 text-purple-700">
                {job.salary}
              </span>

              {/* Info */}
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-purple-600" />
                  {job.location}
                </div>
                <div className="flex items-center gap-3">
                  <FaBriefcase className="text-purple-600" />
                  {job.type}
                </div>
                <div className="flex items-center gap-3">
                  <FaClock className="text-purple-600" />
                  {job.experience}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

            {/* Actions */}
            <div className="p-4 flex items-center justify-between">
              <button className="flex-1 mr-3 bg-purple-600 hover:bg-purple-700 
                text-white text-sm font-semibold py-2.5 rounded-xl 
                transition">
                Apply Now
              </button>

              <button
                className="w-11 h-11 flex items-center justify-center rounded-xl 
                border border-slate-200 text-slate-500 
                hover:text-purple-600 hover:border-purple-300 
                hover:bg-purple-50 transition"
                title="Save Job"
              >
                <FaBookmark />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrowseJobs;
