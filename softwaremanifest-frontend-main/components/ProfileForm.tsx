"use client";
import React, { useState, useEffect } from "react";
import useUserStore from "../store/userStore";
import { toast } from "sonner";
type ProfileFormProps = {
  userId: number;
};

export default function ProfileForm({ userId }: ProfileFormProps) {
  const [fullName, setFullName] = useState("");
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [location, setLocation] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [message, setMessage] = useState("");

  const updateProfile = useUserStore((state) => state.updateProfile);

  useEffect(() => {
    if (!userId) return;
    fetch(`http://localhost:3001/api/profile/${userId}`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setFullName(data.full_name || "");
        setCompanyName(data.company_name || "");
        setLocation(data.location || "");
        setJobTitle(data.job_title || "");
      })
      .catch(console.error);
  }, [userId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePicture(e.target.files[0]);
    } else {
      setProfilePicture(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData();
    formData.append("full_name", fullName);
    formData.append("company_name", companyName);
    formData.append("location", location);
    formData.append("job_title", jobTitle);
    if (profilePicture) {
      formData.append("profile_picture", profilePicture);
    }

    try {
      const res = await fetch(`http://localhost:3001/api/profile/${userId}`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (res.ok) {
        setMessage("Profile saved successfully!");
        updateProfile({
          full_name: fullName,
          company_name: companyName,
          location,
          job_title: jobTitle,
          // optionally update profile_picture URL if backend returns it
        });
      } else {
        const data = await res.json();
        setMessage(data.error || "Failed to save profile");
      }
    } catch {
      setMessage("Network error while saving profile");
    }
  };

   useEffect(() => {
    if (message) {
      toast(message);
    }
  }, [message]);
  
  return (
    <form onSubmit={handleSubmit} className="sm:w-[50vw] w-[65vw] p-[1vw] bg-white rounded shadow">
      <div className="flex items-center space-x-[1vw] mb-[3vw]">
        <label className="sm:text-[1.2vw] text-[1.8vw]">Full Name :</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          className="border sm:text-[1.2vw] text-[2vw] pl-[1vw] rounded"
        />
      </div>

      <div className="flex items-center space-x-[1vw] mb-[3vw]">
        <label className="sm:text-[1.2vw] text-[1.8vw]">Profile Picture (optional)</label>
        <input type="file" accept="image/*" onChange={handleFileChange} className="border sm:text-[1.2vw] text-[2vw] cursor-pointer" />
      </div>

      <div className="sm:text-[1.2vw] text-[1.8vw] space-x-[1vw] mb-[3vw]">
        <label className="sm:text-[1.2vw] text-[1.8vw]">Company Name :</label>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="border sm:text-[1.2vw] text-[2vw] pl-[1vw] rounded"
        />
      </div>

      <div className="flex items-center space-x-[1vw] mb-[3vw]">
        <label className="sm:text-[1.2vw] text-[1.8vw]">Location :</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border sm:text-[1.2vw] text-[2vw] pl-[1vw] rounded"
        />
      </div>

      <div className="flex items-center space-x-[1vw]">
        <label className="sm:text-[1.2vw] text-[1.8vw]">Job Title :</label>
        <input
          type="text"
          value={jobTitle}
          onChange={(e) => setJobTitle(e.target.value)}
          className="border sm:text-[1.2vw] text-[2vw] pl-[1vw] rounded"
        />
      </div>

      <button type="submit" className="mt-[1.5vw] w-[6vw] cursor-pointer sm:p-[0.1vw] p-[0.3vw] ml-[20vw] bg-blue-600 text-[1.5vw] text-white rounded">
        Save
      </button>
    </form>
  );
}
