import React, { Fragment, useState } from "react";

const ApplicantsList = () => {
  const applicants = [
    {
      id: 1,
      name: "Ramesh Kumar",
      village: "Data-Science",
      scheme: "PMAY",
      status: "Pending",
    },
    {
      id: 2,
      name: "Sita Devi",
      village: "WebDevelopment",
      scheme: "Ujjwala",
      status: "Approved",
    },
    {
      id: 3,
      name: "Amit Singh",
      village: "Frontend",
      scheme: "MNREGA",
      status: "Rejected",
    },
  ];

  /* Filters */
  const [search, setSearch] = useState("");
  const [domain, setDomain] = useState("");
  const [scheme, setScheme] = useState("");

  /* Filter Logic */
  const filteredApplicants = applicants.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.village.toLowerCase().includes(search.toLowerCase()) ||
      a.scheme.toLowerCase().includes(search.toLowerCase());

    const matchesDomain = domain ? a.village === domain : true;
    const matchesScheme = scheme ? a.scheme === scheme : true;

    return matchesSearch && matchesDomain && matchesScheme;
  });

  return (
    <Fragment>
      <div className="min-h-screen bg-gray-100 p-4 md:p-6 flex-1">

        {/* Header */}
        <header className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 md:p-6 rounded-lg shadow mb-6">
          <h1 className="text-xl md:text-2xl font-semibold text-white">
            Applicants List
          </h1>
          <p className="text-purple-100 text-sm mt-1">
            Manage scheme applicants
          </p>
        </header>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search name / domain / scheme"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2"
          />

          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">All Domains</option>
            <option>Data-Science</option>
            <option>WebDevelopment</option>
            <option>Frontend</option>
          </select>

          <select
            value={scheme}
            onChange={(e) => setScheme(e.target.value)}
            className="border rounded-lg px-3 py-2"
          >
            <option value="">All Schemes</option>
            <option>PMAY</option>
            <option>Ujjwala</option>
            <option>MNREGA</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setDomain("");
              setScheme("");
            }}
            className="bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold"
          >
            Clear
          </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-200 text-gray-700 uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Domain</th>
                <th className="px-4 py-3">Scheme</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplicants.length > 0 ? (
                filteredApplicants.map((applicant) => (
                  <tr
                    key={applicant.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium">
                      {applicant.name}
                    </td>

                    <td className="px-4 py-3">
                      {applicant.village}
                    </td>

                    <td className="px-4 py-3">
                      {applicant.scheme}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          applicant.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : applicant.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {applicant.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button className="px-3 py-1 text-xs font-semibold rounded bg-green-600 text-white hover:bg-green-700">
                          Approved
                        </button>

                        <button className="px-3 py-1 text-xs font-semibold rounded bg-red-600 text-white hover:bg-red-700">
                          Rejected
                        </button>

                        <button className="px-3 py-1 text-xs font-semibold rounded bg-blue-600 text-white hover:bg-blue-700">
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-6 text-gray-500"
                  >
                    No applicants found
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

export default ApplicantsList;
