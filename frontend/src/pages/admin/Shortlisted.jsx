import React, { Fragment, useState } from "react";

const Shortlisted = () => {
  const shortlistedCandidates = [
    {
      id: 1,
      name: "Ramesh Kumar",
      role: "Frontend Developer Intern",
      email: "ramesh@gmail.com",
      interviewDate: "2026-02-18",
      interviewMode: "Online",
      status: "Shortlisted",
    },
    {
      id: 2,
      name: "Sita Devi",
      role: "Backend Developer",
      email: "sita@gmail.com",
      interviewDate: "2026-02-19",
      interviewMode: "Offline",
      status: "Shortlisted",
    },
    {
      id: 3,
      name: "Amit Singh",
      role: "Data Analyst Intern",
      email: "amit@gmail.com",
      interviewDate: "2026-02-20",
      interviewMode: "Online",
      status: "Shortlisted",
    },
  ];

  /* Filter state */
  const [search, setSearch] = useState("");
  const [mode, setMode] = useState("");
  const [date, setDate] = useState("");

  /* Filter logic */
  const filteredCandidates = shortlistedCandidates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());

    const matchesMode = mode ? c.interviewMode === mode : true;
    const matchesDate = date ? c.interviewDate === date : true;

    return matchesSearch && matchesMode && matchesDate;
  });

  return (
    <Fragment>
      <div className="min-h-screen bg-slate-100 p-4 md:p-6">

        {/* Header */}
        <header className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 md:p-6 rounded-xl shadow mb-6">
          <h1 className="text-xl md:text-2xl font-semibold text-white">
            Shortlisted Candidates
          </h1>
          <p className="text-emerald-100 text-sm mt-1">
            Candidates selected for interview
          </p>
        </header>

        {/* Filters */}
        <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search Name / Role / Email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">All Modes</option>
            <option>Online</option>
            <option>Offline</option>
          </select>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <button
            onClick={() => {
              setSearch("");
              setMode("");
              setDate("");
            }}
            className="bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold px-3 py-2"
          >
            Clear
          </button>
        </div>

        {/* Table for Large Screens */}
        <div className="hidden lg:block bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-slate-200 text-slate-700 uppercase">
              <tr>
                <th className="px-4 py-3">S.n</th>
                <th className="px-4 py-3">Candidate Name</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Interview Date</th>
                <th className="px-4 py-3">Mode</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((candidate, index) => (
                  <tr
                    key={candidate.id}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3 font-medium">{candidate.name}</td>
                    <td className="px-4 py-3">{candidate.role}</td>
                    <td className="px-4 py-3">{candidate.email}</td>
                    <td className="px-4 py-3">{candidate.interviewDate}</td>
                    <td className="px-4 py-3">{candidate.interviewMode}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                        {candidate.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-6 text-gray-500">
                    No candidates found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card view for Mobile */}
        <div className="lg:hidden space-y-4">
          {filteredCandidates.length > 0 ? (
            filteredCandidates.map((candidate, index) => (
              <div
                key={candidate.id}
                className="bg-white rounded-xl shadow p-4 flex flex-col gap-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-semibold">#{index + 1}</span>
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                    {candidate.status}
                  </span>
                </div>
                <h2 className="font-semibold text-lg">{candidate.name}</h2>
                <p className="text-gray-600">{candidate.role}</p>
                <p className="text-gray-500 text-sm">{candidate.email}</p>
                <p className="text-gray-500 text-sm">
                  {candidate.interviewDate} | {candidate.interviewMode}
                </p>
              </div>
            ))
          ) : (
            <p className="text-center py-6 text-gray-500">No candidates found</p>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default Shortlisted;
