import { FaUser, FaLock } from "react-icons/fa";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
   const handleLogin = async () => {
  try {
    // 1️⃣ Send request to backend
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    // 2️⃣ Print response in console
    console.log(res.data);

    // 3️⃣ Store token in browser
    localStorage.setItem("token", res.data.token);

    // 4️⃣ Show success message
    alert("Login successful ✅");
    navigate("/Dashboard");
  } catch (error) {
    // 5️⃣ Show error message
    alert(error.response?.data?.message || "Login failed ❌");
  }
};

   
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
    Sign in
  </h2>

  <p className="text-sm text-gray-400 mb-6">
    Please ensure your credentials are valid and upto date.
  </p>

  {/* USERNAME */}
<div className="mb-4 flex items-center bg-gray-100 rounded-xl px-4 shadow-sm">
    <FaUser className="text-gray-400 mr-2" />
   <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full p-3 bg-transparent outline-none text-gray-700"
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

  {/* OPTIONS */}
  <div className="flex justify-between items-center text-sm mb-5">
    <label className="flex items-center gap-2 text-gray-600">
      <input type="checkbox" />
      Remember me
    </label>

    <span className="text-blue-600 cursor-pointer">
      Forgot Password?
    </span>
  </div>

  {/* BUTTON */}
  <div className="flex items-center my-6">
   <button
  onClick={handleLogin}
  className="w-full bg-gradient-to-r from-[#1e73be] to-[#0f5fa8] text-white py-3 rounded-xl shadow-lg hover:scale-[1.02] transition duration-200"
>
  Sign in
</button>
</div>
   <p className="text-sm text-center text-gray-500 mt-4">
  Don't have an account?{" "}
  <Link to="/signup" className="text-blue-600 font-medium">
  Sign up
</Link>
</p>
</div>

      </div>
    </div>
  );
}

export default Login;
