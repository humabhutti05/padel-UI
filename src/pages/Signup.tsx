import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const validate = () => {
    const newErrors = { name: "", email: "", password: "", confirm: "" };
    let valid = true;

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
      valid = false;
    }

    if (!form.email.includes("@") && !/^\d{11}$/.test(form.email)) {
      newErrors.email = "Enter a valid email or 11-digit phone number";
      valid = false;
    }

    if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters required";
      valid = false;
    }

    if (form.password !== form.confirm) {
      newErrors.confirm = "Passwords do not match";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          emailOrPhone: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("🎉 Signup successful!");
        setTimeout(() => navigate("/login"), 1200);
      } else {
        toast.error("❌ " + data.error || "Signup failed");
      }
    } catch (err) {
      toast.error("❌ Server error");
      console.error(err);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#0f172a] px-4 overflow-hidden relative text-white">
      <div className="absolute w-[600px] h-[600px] bg-blue-700/20 blur-3xl rounded-full -top-48 -left-48 animate-pulse"></div>
      <div className="absolute w-[500px] h-[500px] bg-indigo-500/10 blur-2xl rounded-full -bottom-32 -right-32 animate-ping"></div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-2xl w-full max-w-md shadow-2xl space-y-6 border border-white/10 relative z-10"
      >
        <h2 className="text-3xl font-bold text-center text-[#adef0e]">
          Create an Account
        </h2>

        <div className="space-y-4">
          <Input
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              setErrors({ ...errors, name: "" });
            }}
            className="bg-[#1e293b]/60 text-white border border-[#adef0e]"
          />
          {errors.name && <p className="text-red-400 text-sm">{errors.name}</p>}

          <Input
            placeholder="Email or Phone"
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              setErrors({ ...errors, email: "" });
            }}
            className="bg-[#1e293b]/60 text-white border border-[#adef0e]"
          />
          {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}

          <div className="relative">
            <Input
              placeholder="Password"
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={(e) => {
                setForm({ ...form, password: e.target.value });
                setErrors({ ...errors, password: "" });
              }}
              className="bg-[#1e293b]/60 text-white border border-[#adef0e]"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-white"
            >
              {showPass ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
            </button>
          </div>
          {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}

          <div className="relative">
            <Input
              placeholder="Confirm Password"
              type={showConfirm ? "text" : "password"}
              value={form.confirm}
              onChange={(e) => {
                setForm({ ...form, confirm: e.target.value });
                setErrors({ ...errors, confirm: "" });
              }}
              className="bg-[#1e293b]/60 text-white border border-[#adef0e]"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-white"
            >
              {showConfirm ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
            </button>
          </div>
          {errors.confirm && <p className="text-red-400 text-sm">{errors.confirm}</p>}

          <Button
            type="submit"
            className="w-full border border-[#adef0e] text-[#adef0e] hover:bg-[#adef0e] hover:text-[#020617]"
          >
            Sign Up
          </Button>
        </div>

        <div className="text-center text-sm text-blue-200">
          Already have an account?{" "}
          <a href="/login" className="underline hover:text-[#adef0e]">
            Login
          </a>
        </div>
      </motion.form>
    </div>
  );
}
