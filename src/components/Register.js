import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Lock, ArrowRight, Phone, MapPin, Briefcase, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    place: '',
    role: '',
    phone: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    setIsLoading(true);

    try {
      // Changed from /api/register to /api/auth/register
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone,
          place: form.place,
          role: form.role
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // Store token and user data
        if (data.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
        }
        
        toast.success(data.message || "Registered successfully!");
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          navigate("/dashboard");
        }, 2000);
      } else {
        toast.error(data.message || "Registration failed");
      }
    } catch (error) {
      toast.error("Something went wrong.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-lg relative">
        {showSuccess && (
          <div className="absolute inset-0 bg-green-500/10 flex items-center justify-center z-50 rounded-2xl">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <CheckCircle className="w-12 h-12 text-green-500 animate-bounce" />
            </div>
          </div>
        )}

        <h2 className="text-3xl font-bold mb-6 text-center">Register on DevConnect</h2>

        {/* Name */}
        <InputField icon={<User />} name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />

        {/* Email */}
        <InputField icon={<Mail />} name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />

        {/* Phone */}
        <InputField icon={<Phone />} name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={handleChange} />

        {/* Place */}
        <InputField icon={<MapPin />} name="place" placeholder="Your City/Place" value={form.place} onChange={handleChange} />

        {/* Role */}
        <div className="mb-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <Briefcase />
            </span>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              required
              className="pl-10 pr-4 py-3 w-full border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none bg-gray-50"
            >
              <option value="">Select Your Role</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
            </select>
          </div>
        </div>

        {/* Password */}
        <InputField icon={<Lock />} name="password" type={showPassword ? "text" : "password"} placeholder="Password" value={form.password} onChange={handleChange} isPassword togglePassword={() => setShowPassword(!showPassword)} showPassword={showPassword} />

        {/* Confirm Password */}
        <InputField icon={<Lock />} name="confirmPassword" type={showPassword ? "text" : "password"} placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} isPassword togglePassword={() => setShowPassword(!showPassword)} showPassword={showPassword} />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 mt-4 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold flex justify-center items-center disabled:opacity-50"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              Register <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{' '}
          <button type="button" onClick={() => navigate("/login")} className="text-purple-600 font-semibold hover:underline">
            Login here
          </button>
        </p>
      </form>
    </div>
  );
};

const InputField = ({ icon, name, type = "text", placeholder, value, onChange, isPassword, togglePassword, showPassword }) => (
  <div className="mb-4">
    <div className="relative">
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
        {icon}
      </span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        placeholder={placeholder}
        className="pl-10 pr-10 py-3 w-full border rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none bg-gray-50"
      />
      {isPassword && (
        <button
          type="button"
          onClick={togglePassword}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
        </button>
      )}
    </div>
  </div>
);

export default Register;