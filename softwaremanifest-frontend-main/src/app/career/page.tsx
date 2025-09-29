import React from "react";
import Header from "../../../components/Header";
import Card from "../../../components/Card";
import Footer from "../../../components/Footer";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute w-[10.08vw] h-[10.08vw] border-[1.31vw] rounded-full opacity-20 ml-[-6vw] top-[78vw] border-[#1088C8]" />

      <Header />

      <div className="h-[17.79vw] relative bg-[#0073B0] overflow-hidden">
        <img
          src="/about/top-des1.svg"
          className="absolute top-[-1vw] h-[21.63vw] scale-x-110 w-full translate-x-[0.7vw]"
        />
        <img
          src="/about/top-circle.svg"
          className="absolute w-[1.97vw] h-[1.97vw] ml-[33.88vw] top-[6.85vw] opacity-30"
        />
        <img
          src="/about/top-circle.svg"
          className="absolute w-[1.77vw] h-[1.77vw] top-[5.14vw] ml-[69.28vw] opacity-20 "
        />

        <img
          src="/about/top-des.svg"
          className="w-[2.73vw] absolute top-[5.93vw] h-[3.09vw] ml-[43.3vw]"
        />
        <p className="w-[23.73vw] absolute h-[3.95vw] top-[7.71vw] font-bold text-white text-[3.29vw] ml-[44.75vw] leading-[3.95vw]">
          Career
        </p>
      </div>

      <div className="bg-[#F1FAFF]">
        <div className=" grid grid-cols-4 pt-[5.73vw] gap-y-[1.5vw] -x-[-2vw] ml-[9.55vw]">
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default page;
