import { useFormik } from "formik";
import React, { useState } from "react";
import * as yup from 'yup'
import { createAxios, createAxiosWithToken } from "../../configurations/createAxios";
import useToaster from "../../configurations/useToaster";
import useAuth from "../../configurations/useAuth";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";


function Login() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false)
  const toast = useToaster()
  const { logIn } = useAuth()
  const navigate = useNavigate()

  const schema = yup.object().shape({
    userName: yup.string().required("User name is required"),
    password: yup.string().required("Password is required")
  })
  const { handleBlur, handleSubmit, handleChange, errors, touched, values, setFieldValue } = useFormik({
    initialValues: {
      userName: "",
      password: ""
    },
    validationSchema: schema,
    onSubmit(val) {
      handleLogin(val)
    }
  })

  const handleLogin = (val) => {
    createAxios.post("/ApplicationUser/Authenticate", val)
      .then(res => {
        let data = res.data
        if (data.success) {
          logIn({
            isLogin: true,
            token: data.token,
            userName: data.fullName
          })
          toast.open("Welcome!")
          navigate("/taskManager/add")
        }
        else {
          toast.open("Incorrect User Name or Password!")
        }
      }).catch(err => {
        toast.open(err.message)
      })

  };
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const idToken = credentialResponse.credential;

      const res = await createAxios.post(
        "/ApplicationUser/GoogleAuthenticate",
        {
          idToken: idToken
        }
      );
      let data = res.data;

      if (data.success) {
        logIn({
          isLogin: true,
          token: data.token,
          userName: data.fullName
        });

        toast.open("Google Login Successful")
        navigate("/taskManager/add")
      } else {
        toast.open("Google Login Failed")
      }
    } catch (err) {
      console.error(err);
      toast.open("Something went wrong ")
    }
  };
  return (
    <form onSubmit={handleSubmit}>

      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 overflow-hidden">

        <div className="absolute w-72 h-72 bg-pink-400 rounded-full blur-3xl opacity-30 top-10 left-10"></div>
        <div className="absolute w-72 h-72 bg-indigo-400 rounded-full blur-3xl opacity-30 bottom-10 right-10"></div>

        <div className="relative w-full max-w-[850px] min-h-[500px] md:h-[500px] rounded-3xl shadow-2xl backdrop-blur-lg bg-white/70 overflow-hidden border border-white/40 mx-4">

          <div
            className={`flex w-[200%] h-full transition-all duration-700 ease-in-out ${showSignIn ? "-translate-x-1/2" : ""
              }`}
          >
            <div className="w-1/2 flex flex-col md:flex-row">

              <div className="w-full md:w-1/2 flex flex-col justify-center items-start p-6 md:p-10 text-white bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500">
                <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  Welcome Back
                </h1>
                <p className="text-sm opacity-90 mb-6">
                  Login to continue your journey with us.
                </p>

                <button
                  type="button"
                  onClick={() => setShowSignIn(true)}
                  className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300"
                >
                  Sign In
                </button>
              </div>

              {/* RIGHT IMAGE */}
              <div className="hidden md:block w-1/2 relative">
                <img
                  src="https://images.openai.com/static-rsc-4/f8eUSFC2pbdJFrC1EKDeKXVmrtSxno9w-yzZPXzk52CeugZPHdguynR-zDc0TTYroyVtHl2Cf5aRWBkbnch0BGENj0NA3GqamGjXsPNKzS0IwDbaC-7w0M6kDEh9QpYI2sB57nLl9EUCQJqP0NGdZKdNO_C0sycLlZF6J-jfw_O6-IWzKFN9RPGMnEbEiRWA?purpose=fullsize"
                  alt="task"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>

            {/* ========= SECOND SCREEN ========= */}
            <div className="w-1/2 flex flex-col md:flex-row">

              {/* FORM */}
              <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-10 py-8 md:py-0">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-700 text-center md:text-left">
                  Sign In
                </h2>

                {/* Username */}
                <input
                  type="text"
                  name="userName"
                  value={values.userName}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  placeholder="Enter User Name"
                  className="mb-2 px-4 py-3 rounded-xl bg-white/60 backdrop-blur border border-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
                />
                {touched.userName && (
                  <span className="text-sm text-red-700 mb-2">
                    {errors.userName}
                  </span>
                )}

                {/* Password */}
                <div className="relative mb-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={values.password}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    placeholder="Enter Password"
                    className="w-full px-4 py-3 pr-12 rounded-xl bg-white/60 backdrop-blur border border-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
                  />

                  <span
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    👁
                  </span>
                </div>

                {touched.password && (
                  <span className="text-sm text-red-700 mb-2">
                    {errors.password}
                  </span>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  className="mt-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  Sign In
                </button>

                {/* OR Divider */}
                <div className="flex items-center my-4">
                  <div className="flex-1 h-[1px] bg-gray-300"></div>
                  <span className="px-3 text-sm text-gray-500">OR</span>
                  <div className="flex-1 h-[1px] bg-gray-300"></div>
                </div>

                {/* Google Login */}
                <div className="flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleLogin}
                    onError={() => toast.open("Google Login Failed")}
                  />
                </div>
              </div>

              {/* RIGHT PANEL */}
              <div className="hidden md:flex w-1/2 flex-col justify-center items-center text-white p-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
                <h2 className="text-3xl font-bold mb-3">Hello</h2>
                <p className="text-sm text-center opacity-90">
                  Enter your details and start your journey with us.
                </p>

                <button
                  type="button"
                  onClick={() => setShowSignIn(false)}
                  className="mt-6 px-6 py-2 border border-white rounded-full hover:bg-white hover:text-purple-600 transition"
                >
                  Back
                </button>
              </div>

              {/* Mobile Back Button */}
              <div className="md:hidden px-6 pb-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowSignIn(false)}
                  className="mt-4 px-6 py-2 border border-purple-500 text-purple-600 rounded-full hover:bg-purple-50 transition"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div >
    </form>

  );
}

export default Login;