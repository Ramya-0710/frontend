import { FaUser, FaLock } from "react-icons/fa";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
 {/*Handle Signup*/}
  
  return (
    <div className="h-screen flex items-center justify-center bg-[#4F97A3]">
     
      <div className="w-[950px] h-[520px] bg-white rounded-3xl shadow-2xl flex overflow-hidden">

        {/* LEFT SIDE */}
        <div className="w-1/2 overflow-hidden">
          <img
            src="/login-bg.jpeg"
            alt="bg"
            className="w-full h-full object-cover"
          />
        </div>

        {/* RIGHT SIDE */}
<div className="w-1/2 flex-shrink-0 flex flex-col justify-center px-14">

  {/* TITLE */}
  <h2 className="text-3xl font-semibold mb-2 text-gray-800">
    Sign Up
  </h2>

  <p className="text-sm text-gray-400 mb-6">
    Please ensure your credentials are valid and upto date.
  </p>

  {/* USERNAME */}
<div className="mb-4 flex items-center bg-gray-100 rounded-xl px-4 shadow-sm">
    <FaUser className="text-gray-400 mr-2" />
    <input
      type="text"
      placeholder="User Name"
      className="w-full p-3 bg-transparent outline-none"
    />
  </div>

  {/* PASSWORD */}
  <div className="mb-4 flex items-center bg-gray-100 rounded-xl px-4 shadow-sm">
   <FaLock className="text-gray-400 mr-2" />
    <input
       type={showPassword ? "text" : "password"}
      placeholder="Password"
      className="w-full p-3 bg-transparent outline-none text-gray-700"
    />
    <span
  onClick={() => setShowPassword(!showPassword)}
  className="text-gray-500 cursor-pointer"
>
  {showPassword ? <FaEyeSlash /> : <FaEye />}
</span>
  </div>
 {/* CONFIRM PASSWORD */}
 <div className="mb-4 flex items-center bg-gray-100 rounded-xl px-4 shadow-sm">
   <FaLock className="text-gray-400 mr-2" />
    <input
       type={showPassword ? "text" : "password"}
      placeholder="Confirm Password"
      className="w-full p-3 bg-transparent outline-none text-gray-700"
    />
    <span
  onClick={() => setShowPassword(!showPassword)}
  className="text-gray-500 cursor-pointer"
>
  {showPassword ? <FaEyeSlash /> : <FaEye />}
</span>
  </div>
  
  {/* OPTIONS */}
  <div className="flex justify-between items-center text-sm mb-5">
    <label className="flex items-center gap-2 text-gray-600">
      <input type="checkbox" />
      Remember me
    </label>
  </div>
 {/* SIGNUP BUTTON */}
  <button className="w-full bg-[#1e5fa8] text-white py-3 rounded-xl hover:bg-[#154a7c] transition duration-300">
    Sign Up
  </button>


  {/* BUTTON */}
  <div className="flex items-center my-6">
  <div className="flex-1 h-[1px] bg-gray-300"></div>
  <span className="mx-3 text-gray-400 text-sm">or</span>
  <div className="flex-1 h-[1px] bg-gray-300"></div>
</div>
   <p className="text-sm text-center text-gray-500 mt-4">
  Already Have an account?{" "}
  <Link to="/" className="text-blue-600 font-medium">
  Sign in
</Link>
</p>
</div>

      </div>
    </div>
  );
}

export default Signup;