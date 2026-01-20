import React, { Fragment, useState } from "react";
import { Link } from "react-router-dom";

const JobPosting = () => {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      applyDate: "2026-02-01",
      lastDate: "2026-02-15",
    },
    {
      id: 2,
      title: "Backend Developer",
      applyDate: "2026-02-05",
      lastDate: "2026-02-20",
    },
    {
      id: 3,
      title: "Data Analyst Intern",
      applyDate: "2026-02-10",
      lastDate: "2026-02-25",
    },
  ];

  /* Filters state */
  const [search, setSearch] = useState("");
  const [applyDate, setApplyDate] = useState("");
  const [lastDate, setLastDate] = useState("");

  /* Filter logic */
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesApplyDate = applyDate ? job.applyDate === applyDate : true;
    const matchesLastDate = lastDate ? job.lastDate === lastDate : true;

    return matchesSearch && matchesApplyDate && matchesLastDate;
  });

  return (
    <Fragment>
      <div className="min-h-screen bg-slate-100 p-4 md:p-6">

        {/* Header with Add Button */}
        <header className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 md:p-6 rounded-xl shadow mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-white">
              Job Postings
            </h1>

            <p className="text-blue-100 text-sm mt-1">
              Manage and create job openings
            </p>
          </div>

          <Link to="/admin/jobform">
            <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition shadow">
              + Add Job
            </button>
          </Link>

        </header>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search Job Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <input
            type="date"
            value={applyDate}
            onChange={(e) => setApplyDate(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <input
            type="date"
            value={lastDate}
            onChange={(e) => setLastDate(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <button
            onClick={() => {
              setSearch("");
              setApplyDate("");
              setLastDate("");
            }}
            className="bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold px-3 py-2"
          >
            Clear
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-sm text-left">

            <thead className="bg-slate-200 text-slate-700 uppercase">
              <tr>
                <th className="px-4 py-3">Job Name</th>
                <th className="px-4 py-3">Apply Date</th>
                <th className="px-4 py-3">Last Date Apply</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <tr
                    key={job.id}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-medium">{job.title}</td>
                    <td className="px-4 py-3">{job.applyDate}</td>
                    <td className="px-4 py-3">{job.lastDate}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button className="px-3 py-1 text-xs font-semibold rounded bg-blue-600 text-white hover:bg-blue-700">
                          Edit
                        </button>
                        <button className="px-3 py-1 text-xs font-semibold rounded bg-red-600 text-white hover:bg-red-700">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-gray-500">
                    No jobs found
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </Fragment>
  );
};

export default JobPosting;
