import { FaUser, FaLock } from "react-icons/fa";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [designation, setDesignation] = useState("");
const [department, setDepartment] = useState("");
const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
 {/*Handle Signup*/}
  
  const handleSignup = async () => {
    if (password !== confirmPassword) {
  alert("Passwords do not match ❌");
  return;
}
  try {
    const res = await axios.post("http://localhost:5000/api/auth/register", {
      name,
      email,
      password,
      designation,
      department,
    });

    console.log(res.data);

   alert("Signup successful ✅");
navigate("/");

  } catch (error) {
    alert(error.response?.data?.message || "Signup failed ❌");
  }
};

  return (
    <div className="h-screen flex items-center justify-center bg-white">
     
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
  placeholder="Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full p-3 bg-transparent outline-none"
/>
  </div>
 {/*Email*/}
 <div className="mb-4 flex items-center bg-gray-100 rounded-xl px-4 shadow-sm">
  <FaUser className="text-gray-400 mr-2" />
  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full p-3 bg-transparent outline-none"
  />
</div>
  {/* PASSWORD */}
  <div className="mb-4 flex items-center bg-gray-100 rounded-xl px-4 shadow-sm">
   <FaLock className="text-gray-400 mr-2" />
    <input
  type={showPassword ? "text" : "password"}
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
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
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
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
 <button
  onClick={handleSignup}
  className="w-full bg-gradient-to-r from-[#1e73be] to-[#0f5fa8] text-white py-3 rounded-xl shadow-lg hover:scale-[1.02] transition duration-200 mb-4"
>
  Sign up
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