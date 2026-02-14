import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext.jsx";
import { School } from "lucide-react";
import { motion } from "framer-motion";


import {
  Card,

  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card.jsx";
import { Button } from "../components/ui/button.jsx";
import { Label } from "../components/ui/label.jsx";
import { Input } from "../components/ui/input.jsx";

export default function Login() {
  const { setUser } = useUser();
  const navigate = useNavigate();

  const [role, setRole] = useState("TEACHER");
  const [identifier, setIdentifier] = useState(""); // Changed email to identifier
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier || !password) {
      setError("Please fill user ID and password");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ identifier, password }),
        credentials: 'include'
      });

      let data = {};
      try {
        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          data = await response.json();
        } else {
          const text = await response.text();
          data = { message: text };
        }
      } catch (parseErr) {
        data = { message: "Invalid server response" };
      }

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      const returnedRole = data.user?.role || data.role;
      if (role.toLowerCase() !== (returnedRole || '').toLowerCase()) {
        setError(`This account is registered as ${returnedRole?.toUpperCase() || 'UNKNOWN'}, please select the correct role.`);
        setLoading(false);
        return;
      }

      const userData = {
        identifier: identifier,
        role: returnedRole,
        isFirstLogin: data.isFirstLogin || false,
        id: data.user?._id || data.user?.id || data.id || null,
      };

      // Persist only non-sensitive user metadata. Tokens/refresh should be httpOnly cookies.
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-500 via-blue-300 to-blue-100 px-4">

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Card
          className="
          w-full 
          max-w-xl 
          lg:max-w-2xl 
          rounded-3xl 
          border border-blue-200/60 
          bg-white/80 backdrop-blur-xl 
          shadow-[0_30px_60px_rgba(37,99,235,0.25)]
          transition-transform duration-300
          hover:-translate-y-1
        "
        >

          {/* Header */}
          <CardHeader className="text-center space-y-4 pb-6">
            <div className="flex justify-center">
              <div className="h-16 w-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg">
                <School size={32} />
              </div>
            </div>

            <CardTitle className="text-4xl font-bold text-blue-700">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-blue-600/80 text-lg">
              Sign in to access your dashboard
            </CardDescription>

          </CardHeader>

          {/* Form */}
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4 px-14">

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                  <span className="block sm:inline">{error}</span>
                </div>
              )}

              {/* Role */}
              <div className="space-y-2">
                <Label className="text-md font-medium text-blue-700">
                  Select Role
                </Label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="
                  w-full h-12 rounded-lg 
                  border border-blue-300 
                  bg-white px-4 text-base
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
                >
                  <option value="ADMIN">Admin</option>
                  <option value="TEACHER">Teacher</option>
                  <option value="STUDENT">Student</option>
                  <option value="PARENT">Parent</option>
                </select>
              </div>

              {/* Identifier */}
              <div className="space-y-1">
                <Label className="text-sm font-medium text-blue-700">
                  User ID / Phone
                </Label>
                <Input
                  type="text"
                  id="identifier"
                  autoComplete="username"
                  placeholder="Enter Student ID, Employee ID or Phone"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="h-12 w-full px-4 text-base focus-visible:ring-blue-500"
                />
              </div>

              {/* Password */}
              <div className="space-y-1">
                <Label className="text-sm font-medium text-blue-700">
                  Password
                </Label>
                <Input
                  type="password"
                  id="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 w-full px-4 text-base focus-visible:ring-blue-500"
                />
              </div>

            </CardContent>

            {/* Footer */}
            <CardFooter className="px-14 pt-2 pb-10">
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="w-full"
              >
                <Button
                  type="submit"
                  disabled={loading}
                  className="
                  w-full h-12 text-lg font-semibold 
                  bg-gradient-to-r from-blue-600 to-indigo-600 
                  hover:from-blue-700 hover:to-indigo-700 
                  text-white rounded-xl 
                  shadow-lg hover:shadow-xl 
                  transition-all
                  disabled:opacity-50
                "
                >
                  {loading ? "Signing In..." : "Sign In"}
                </Button>
              </motion.div>
            </CardFooter>
          </form>

        </Card>
      </motion.div>
    </div>
  );
}