import { useState, useRef, useEffect } from "react";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";

export default function CandidateBadge() {
    const [cookie, , removeCookie] = useCookies()
    const [open, setOpen] = useState(false);
    const panelRef = useRef(null);
    const navigate = useNavigate()

    // Close on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);



    const logout = () => {
        removeCookie("user")
        navigate("/")

    }


    return (
        <div className="relative" ref={panelRef}>
            {/* Profile Avatar */}
            <img
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                alt="Profile"
                onClick={() => setOpen(!open)}
                className="w-10 h-10 rounded-full cursor-pointer border hover:ring-2 hover:ring-blue-500 transition"
            />

            {/* Gmail-style panel */}
            {open && (
                <div className="absolute right-0 mt-3 w-72 bg-white rounded-xl shadow-2xl border z-50 bg-amber-200">
                    {/* User Info */}
                    <div className="p-4 border-b text-center">
                        <img
                            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                            className="w-16 h-16 mx-auto rounded-full mb-2"
                            alt="user"
                        />
                        <h4 className="font-semibold">{cookie.user.name}</h4>
                        <p className="text-sm text-gray-500">{cookie.user.email}</p>
                    </div>

                    {/* Actions */}
                    <div className="p-2">
                        <Link
                            to="/candidate/profile"
                            className="flex items-center px-4 py-2 rounded-lg hover:bg-gray-100"
                            onClick={() => setOpen(false)}
                        >
                            Profile
                        </Link>

                        <Link
                            to="/candidate/dashboard"
                            className="flex items-center px-4 py-2 rounded-lg hover:bg-gray-100"
                            onClick={() => setOpen(false)}
                        >
                            Dashboard
                        </Link>

                        <button
                            onClick={() => {
                                setOpen(false);
                                logout();
                            }}
                            className="w-full text-left px-4 py-2 rounded-lg text-red-600 hover:bg-red-50"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
