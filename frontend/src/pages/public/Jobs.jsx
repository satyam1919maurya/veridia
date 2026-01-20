import React from "react";
import Header from "../../components/public/header";

const Jobs = () => {
    const jobs = [
        {
            id: 1,
            title: "Frontend Developer",
            department: "Engineering",
            location: "Bengaluru, India",
            type: "Full-Time",
            experience: "2–4 Years",
            salary: "₹8 – 12 LPA",
            description:
                "Work closely with the design and backend teams to build responsive and scalable user interfaces using React."
        },
        {
            id: 2,
            title: "Backend Developer (Node.js)",
            department: "Engineering",
            location: "Remote",
            type: "Full-Time",
            experience: "3–5 Years",
            salary: "₹10 – 15 LPA",
            description:
                "Design and develop REST APIs, manage databases, and ensure high performance and responsiveness of backend services."
        },
        {
            id: 3,
            title: "UI/UX Designer",
            department: "Design",
            location: "Mumbai, India",
            type: "Contract",
            experience: "1–3 Years",
            salary: "₹6 – 9 LPA",
            description:
                "Create intuitive and visually appealing user experiences through wireframes, prototypes, and design systems."
        },
        {
            id: 4,
            title: "HR Executive",
            department: "Human Resources",
            location: "Delhi, India",
            type: "Full-Time",
            experience: "1–2 Years",
            salary: "₹4 – 6 LPA",
            description:
                "Handle recruitment processes, candidate coordination, and support internal HR operations."
        },
        {
            id: 5,
            title: "Data Analyst",
            department: "Analytics",
            location: "Hyderabad, India",
            type: "Full-Time",
            experience: "2–4 Years",
            salary: "₹9 – 13 LPA",
            description:
                "Analyze business data, generate insights, and build reports to support data-driven decision-making."
        },
        {
            id: 6,
            title: "QA Engineer",
            department: "Quality Assurance",
            location: "Pune, India",
            type: "Full-Time",
            experience: "2–3 Years",
            salary: "₹7 – 10 LPA",
            description:
                "Ensure product quality by planning, executing test cases, and collaborating with development teams."
        }
    ];

    return (
        <>
            <section className="max-w-7xl mx-auto px-6 py-16">

                {/* Page Title */}
                <div className="mb-12 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Open Positions at <span className="text-purple-600">Veridia</span>
                    </h2>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Explore current job opportunities and find the role that matches your
                        skills and career goals.
                    </p>
                </div>

                {/* Job Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {jobs.map((job) => (
                        <div
                            key={job.id}
                            className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col"
                        >
                            {/* Job Header */}
                            <div className="mb-4">
                                <h3 className="text-xl font-semibold text-gray-800">
                                    {job.title}
                                </h3>
                                <p className="text-sm text-purple-600 font-medium mt-1">
                                    {job.department}
                                </p>
                            </div>

                            {/* Job Info */}
                            <div className="space-y-2 text-sm text-gray-600">
                                <p><span className="font-medium">Location:</span> {job.location}</p>
                                <p><span className="font-medium">Job Type:</span> {job.type}</p>
                                <p><span className="font-medium">Experience:</span> {job.experience}</p>
                                <p><span className="font-medium">Salary:</span> {job.salary}</p>
                            </div>

                            {/* Description */}
                            <p className="mt-4 text-gray-600 text-sm line-clamp-3">
                                {job.description}
                            </p>

                            {/* Action */}
                            <div className="mt-auto pt-6">
                                <button className="w-full py-2.5 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition">
                                    Apply Now
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Jobs;
