import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axiosInstance";

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: ["user"],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "role") {
      setFormData({ ...formData, [name]: [value] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/auth/signup", formData);
      alert("User registered!");
      navigate("/auth/signin");
    } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message);
      alert(`Registration failed: ${JSON.stringify(error.response?.data)}`);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-700 animate-fadeIn"
      >
        <h2 className="text-3xl font-extrabold text-center mb-6 text-white tracking-wide">
          Create an Account
        </h2>

        <input
          name="username"
          onChange={handleChange}
          placeholder="Username"
          required
          className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/50 outline-none transition duration-300"
        />

        <input
          name="email"
          type="email"
          onChange={handleChange}
          placeholder="Email"
          required
          className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/50 outline-none transition duration-300"
        />

        <input
          name="password"
          type="password"
          onChange={handleChange}
          placeholder="Password"
          required
          className="w-full px-4 py-2 mb-4 rounded-lg bg-gray-900 text-white placeholder-gray-400 border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/50 outline-none transition duration-300"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full px-4 py-2 mb-6 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/50 outline-none transition duration-300"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          className="w-full py-2 px-4 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-[1.02]"
        >
          Sign Up
        </button>

        <p className="text-center text-sm text-gray-400 mt-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/auth/signin")}
            className="text-blue-400 hover:underline font-medium transition duration-200"
          >
            Sign In
          </button>
        </p>
      </form>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SignUp;
