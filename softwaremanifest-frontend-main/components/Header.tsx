"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

type Props = { main?: boolean };

type User = {
  id: number;
  email: string;
  full_name: string; 
  profile_picture: string | null;
};

function Header(props: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const getLinkClass = (path: string) => {
    const isActive = pathname === path;
    return `block w-full h-full cursor-pointer font-medium ${
      isActive ? "text-[#0073B0] font-bold" : "text-black"
    }`;
  };

  const getInitials = (name: string | undefined | null): string => {
    if (!name || typeof name !== 'string') return "?";
    
    const trimmedName = name.trim();
    if (trimmedName === '') return "?";
    
    const words = trimmedName.split(" ").filter(word => word.length > 0);
    if (words.length === 0) return "?";
    
    return words
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  useEffect(() => {
    fetch("http://localhost:3001/api/me", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        console.log("User data received:", data);
        setUser(data);
        setImgError(false);
      })
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await fetch("http://localhost:3001/api/logout", {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    router.push("/");
  };

  const profilePicUrl =
    user?.profile_picture && !imgError
      ? `http://localhost:3001/uploads/profile_pics/${user.profile_picture}`
      : null;

  return (
    <header
      className={`flex ${props.main ? "bg-[#F4F5FF]" : "bg-white"} z-[999] h-[7.71vw]`}
    >
      <Link href="/" className="inline-flex ml-[9.75vw] cursor-pointer w-[10.2vw] h-[2.7vw] mt-[2.43vw]">
        <img src="/logo.svg" alt="Logo" />
      </Link>

      <ul className="text-[1.18vw] flex leading-[1.66vw] cursor-pointer mt-[2.95vw] ml-[25.98vw]">
        <li className="w-[3.62vw] h-[1.64vw]">
          <Link href="/" className={getLinkClass("/")}>
            Home
          </Link>
        </li>
        <li className="w-[5.4vw] h-[1.64vw] ml-[3.82vw]">
          <Link href="/about" className={getLinkClass("/about")}>
            About Us
          </Link>
        </li>
        <li className="w-[7.84vw] h-[1.64vw] ml-[3.82vw]">Find Services</li>
        <li className="w-[8.1vw] h-[1.64vw] ml-[3.8vw]">Find Software</li>
      </ul>

      {user ? (
        <div className="relative mt-[2vw] ml-[2vw]" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen((open) => !open)}
            className="flex items-center space-x-2 cursor-pointer"
            aria-label="User menu"
          >
            {profilePicUrl ? (
              <img
                src={profilePicUrl}
                alt="Profile"
                className="rounded-full w-[2.8vw] h-[2.8vw]"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-[2.8vw] h-[2.8vw] rounded-full bg-gray-300 text-gray-600 flex items-center justify-center select-none">
                <p className="text-[1.2vw] font-bold">{getInitials(user.full_name)}</p>
              </div>
            )}
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-[1vw] w-[10vw] bg-white border rounded shadow-lg z-50">
              <button onClick={handleLogout} className="text-[1.2vw] ml-[1vw] cursor-pointer">
                Logout
              </button>
              <hr />
              <Link href={"/dashboard"} className="ml-[1vw] text-[1.2vw] cursor-pointer">
                Dashboard
              </Link>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => router.push("/login")}
          className="w-[7vw] h-[2.5vw] mt-[2.3vw] ml-[1.5vw] text-[1.2vw] rounded-[2vw] cursor-pointer bg-blue-600 text-white"
        >
          Sign In
        </button>
      )}
    </header>
  );
}

export default Header;
