"use client";
import React, { useEffect, useState } from "react";
import { MdOutlineAccountCircle } from "react-icons/md";
import Header from "../../../components/Header";
import { FaRegStar } from "react-icons/fa6";
import { IoIosLogOut } from "react-icons/io";
import { useRouter } from "next/navigation";
import ProfileForm from "../../../components/ProfileForm";
import useUserStore from "../../../store/userStore";
import MyReviews from "../../../components/MyReviews";

type Props = {};

const Page = (props: Props) => {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const clearUser = useUserStore((state) => state.clearUser);
  const [profileVisible, setProfileVisible] = useState(false);
  const [reviewVisible, setReviewVisible] = useState(false);

  const showProfile = () => {
    setProfileVisible((prev) => !prev);
    setReviewVisible(false);
  };

  const showReview = () => {
    setReviewVisible((prev) => !prev);
    setProfileVisible(false);
  };
  useEffect(() => {
    fetch("http://localhost:3001/api/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Not authenticated");
      })
      .then((data) => setUser(data))
      .catch(() => {
        clearUser();
        router.push("/login");
      });
  }, [router, setUser, clearUser]);

  if (!user) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <Header />
      <div className="flex bg-[#f2ebeb] min-h-screen">
        <p className="absolute ml-[40vw] top-[10vw] text-[1.5vw] font-medium mb-[2vw]">Welcome {user.full_name}</p>
        <div className="bg-[#ffffff] rounded-[1vw] w-[5vw] mt-[8vw] h-[9vw] lg:w-[16vw] space-y-[3vw] py-[1vw] ml-[2vw]">
          <span
            onClick={showProfile}
            className="flex items-center ml-[1vw] cursor-pointer"
          >
            <MdOutlineAccountCircle className="w-[2vw] h-[2vw]"/>
            <p className="hidden text-[1.2vw] lg:block ml-[1vw]">Profile Info</p>
          </span>

          <span
            className="flex ml-[1vw] items-center cursor-pointer"
            onClick={showReview}
          >
            <FaRegStar className="w-[2vw] h-[2vw]" />
            <p className="hidden text-[1.2vw] lg:block ml-[1vw]">My Reviews</p>
          </span>
        </div>

        {profileVisible && (
          <div className="ml-[15vw] mt-[8vw] w-full">
            {profileVisible && user.id && <ProfileForm userId={user.id} />}
          </div>
        )}

        {reviewVisible && (
          <div className="ml-[15vw] mt-[8vw] w-full">
            {reviewVisible && user.id && <MyReviews />}
          </div>
        )}
      </div>
    </>
  );
};

export default Page;
