"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [image, setImage] = useState("");
  const [user, Setuser] = useState(true); // true = login mode, false = register mode
  const router = useRouter();

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });
      const data = await res.json();
      console.log("Login attempt:", { email, password });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        setError(data.message || "Login failed");
      }
    } catch {
      setError("Network error");
    }
  };

  // Register handler
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name: "User" }),
        credentials: "include",
      });
      const data = await res.json();

      if (res.ok) {
        alert("Registration successful. Please check your email to confirm your account.");
        Setuser(true); // Switch to login mode after registration
      } else {
        setError(data.error || "Registration failed");
      }
    } catch {
      setError("Network error");
    }
  };

  // Unified submit handler to call login or register based on user state
  const handleSubmit = (e: React.FormEvent) => {
    if (user) {
      handleLogin(e);
    } else {
      handleRegister(e);
    }
  };

  // Toggle login/register mode
  const NewUser = () => {
    Setuser(!user);
    setError("");
  };

  useEffect(() => {
    const randomId = Math.floor(Math.random() * 1000);
    setImage(`https://picsum.photos/id/${randomId}/400/300`);
  }, []);

  return (
    <div
      className="flex h-screen items-center justify-center p-[2vw]"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="relative bg-white/50 p-[4vw] border border-gray-300 rounded-[1vw]"
        style={{ fontFamily: "'Source Sans Pro', sans-serif" }}
      >
        <div className="inputGroup mb-[2vw] relative">
          <label
            htmlFor="email"
            className="block mb-[1vw] text-[1.5vw] text-black font-bold"
          >
            Email
          </label>
          <input
            type="text"
            id="email"
            className="block w-4/5 h-[2.5vw] px-[1.5vw] bg-[#f3fafd] border-2 border-[#217093] rounded text-[1.4vw] font-semibold text-[#353538] focus:outline-none focus:shadow-lg focus:border-[#4eb8dd] transition-all duration-200"
            maxLength={256}
            value={email}
            placeholder="email@domain.com"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Show password input only in login mode */}
        {user && (
          <div className="inputGroup mb-8 relative">
            <label
              htmlFor="password"
              className="block mb-[1vw] text-[1.5vw] text-black font-bold"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="block w-3/4 h-[2.5vw] px-[1.5vw] bg-[#f3fafd] border-2 border-[#217093] rounded text-[1.5vw] font-semibold text-[#353538] focus:outline-none focus:shadow-lg focus:border-[#4eb8dd] transition-all duration-200"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required={user} // required only if login
            />
          </div>
        )}

        {/* Submit button varies by mode */}
        {user ? (
          <div className="flex justify-center items-center mb-4">
            <button
              type="submit"
              className="block w-[12vw] rounded-[1vw] h-[3vw] bg-[#4eb8dd] hover:bg-[#217093] text-white font-semibold text-[1vw] cursor-pointer transition-colors duration-200"
            >
              Sign In
            </button>
            <p className="text-[1.3vw] font-semibold ml-[2.5vw]">OR</p>
            <button
              type="button"
              onClick={() =>
                (window.location.href = "http://localhost:3001/api/auth/google")
              }
              className="w-[16vw] h-[3vw] cursor-pointer rounded-[1vw] text-[1vw] py-[1vw] flex justify-center items-center ml-[5vw] bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-colors duration-200"
            >
              <img
                src="/google.webp"
                className="w-[2vw] h-[2vw] mr-[2vw]"
                alt="Google logo"
              />
              Sign in with Google
            </button>
          </div>
        ) : (
          <button
            type="submit"
            className="text-[1.2vw] text-white cursor-pointer font-semibold px-[1.5vw] bg-[#4eb8dd] rounded-[1vw] py-[0.5vw] mb-[1vw] ml-[6vw]"
          >
            Register Me
          </button>
        )}

        {/* Show error message */}
        {error && <p className="text-red-600 text-center mt-4">{error}</p>}

        {/* Toggle register/login text */}
        {user ? (
          <button
            onClick={NewUser}
            className="text-[1.3vw] mt-[2vw] underline text-black font-semibold cursor-pointer"
            type="button"
          >
            New Users? Click Here for SignUp
          </button>
        ) : (
          <p
            className="text-[1.3vw] mt-[1.5vw] underline text-black font-semibold cursor-pointer"
            onClick={NewUser}
          >
            Already a User? Click Here
          </p>
        )}
      </form>
    </div>
  );
}

