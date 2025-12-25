import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          emailOrPhone: form.email,
          password: form.password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.message === "Login successful") {
        toast.success("Login successful", {
          description: "You're being redirected to your dashboard",
          action: {
            label: "Dismiss",
            onClick: () => {},
          },
        });
        navigate("/");
      } else {
        if (response.status === 404) {
          toast.error("Account not found", {
            description: "This email/phone isn't registered with us",
            action: {
              label: "Sign up now",
              onClick: () => navigate("/signup"),
            },
            duration: 8000,
          });
        } else {
          toast.error("Login failed", {
            description: data.error || "Invalid credentials. Please try again.",
          });
        }
      }
    } catch (err) {
      toast.error("Connection error", {
        description: "Couldn't connect to the server. Please try again later.",
      });
      console.error("Login error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#0f172a] text-white px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white/10 p-10 rounded-2xl w-full max-w-md shadow-2xl space-y-6 border border-white/10 backdrop-blur-lg"
      >
        <h2 className="text-3xl font-bold text-center text-[#adef0e]">
          Login
        </h2>

        <Input
          placeholder="Email or Phone"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="bg-[#1e293b]/60 text-white border border-[#adef0e]"
          required
        />

        <Input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="bg-[#1e293b]/60 text-white border border-[#adef0e]"
          required
        />

        <Button
          type="submit"
          className="w-full border border-[#adef0e] text-[#adef0e] hover:bg-[#adef0e] hover:text-[#020617]"
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>

        <div className="text-sm text-blue-200 text-center">
          Don't have an account?{" "}
          <a 
            href="/signup" 
            className="underline hover:text-[#adef0e]"
            onClick={(e) => {
              e.preventDefault();
              navigate("/signup");
            }}
          >
            Sign Up
          </a>
        </div>
      </form>
    </div>
  );
}