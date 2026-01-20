import React, { Fragment, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from '../../assets/logo.jpeg';
import axios from "axios";
import { useCookies } from 'react-cookie'

const SignIn = () => {
  const [, createcookie,] = useCookies()
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const jump = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: [e.target.value]
    })

  }
  const API = import.meta.env.VITE_APP_API


  const login = async (e) => {
    e.preventDefault()
    const res = await axios.post(`${API}/api/login`, formData)
    console.log(res.data)
    alert(res.data.msg)

    if (res.data.msg == "valid") {
      createcookie("user", res.data.user )
      jump("/candidate/dashboard")
    }

  }
  return (
    <Fragment>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

        {/* Form Card */}
        <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 md:p-8">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src={logo}
              alt="Veridia.io"
              className="h-12"
            />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-semibold text-center">
            Sign In to Veridia.io
          </h1>
          <p className="text-gray-500 text-center mt-1 mb-6">
            Hiring Portal Access
          </p>

          {/* Form */}
          <form onSubmit={login} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <input
                onChange={handleChange}
                name="email"
                type="email"
                placeholder="example@email.com"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                onChange={handleChange}
                name="password"
                type="password"
                placeholder="Enter your password"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <a
                href="#"
                className="text-purple-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-2.5 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Sign In
            </button>

          </form>

          {/* Signup Link */}
          <p className="text-sm text-gray-500 text-center mt-6">
            If you are not registered, please{" "}
            <Link to="/SignUp" className="text-purple-600 font-semibold hover:underline">
              Sign Up
            </Link>
          </p>

          {/* Footer */}



        </div>
      </div>
    </Fragment>
  );
};

export default SignIn;
