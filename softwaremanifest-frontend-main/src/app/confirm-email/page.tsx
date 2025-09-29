"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function ConfirmEmail() {
  const [tokenValid, setTokenValid] = useState(false);
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");

  useEffect(() => {
    if (!token) {
      setError("Invalid confirmation token.");
      return;
    }

    fetch(`http://localhost:3001/api/auth/confirm-email?token=${token}`)
      .then((res) => {
        if (res.ok) {
          setTokenValid(true);
        } else {
          setError("Invalid or expired confirmation token.");
        }
      })
      .catch(() => setError("Network error."));
  }, [token]);

  const handleSetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:3001/api/auth/set-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
        credentials: "include",
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        const data = await res.json();
        setError(data.error || "Failed to set password");
      }
    } catch {
      setError("Network error");
    }
  };

  if (error) return <p>{error}</p>;
  if (!tokenValid) return <p>Validating token...</p>;

  return (
    <form onSubmit={handleSetPassword} className="flex flex-col w-[25vw] h-2/5 bg-gray-100 py-[5vw] mx-auto items-center mt-[50vw] sm:mt-[15vw]">
      <div className="flex flex-col mb-[3vw]">
        <label className="text-[2vw] sm:text-[1.3vw] mx-auto mb-[2vw]">Set Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="border w-full"
        />
      </div>

      <button type="submit" className="bg-blue-500 cursor-pointer rounded-[1vw] p-[0.4vw] text-white text-[1.5vw] sm:text-[1.2vw]">Submit</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
