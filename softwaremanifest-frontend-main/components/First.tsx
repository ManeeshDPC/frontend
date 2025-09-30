"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
type Props = {};

function First({}: Props) {
  const router = useRouter();
  const [text, SetText] = useState("Service Categories");

  const handleClick = (category: string) => {
    SetText(category);
  };
  const handleCategoryClick = (categoryName: string) => {
    const encodedCategory = encodeURIComponent(categoryName);
    router.push(`/${encodedCategory}`);
  };
  return (
    <div className="h-[97.5vw] relative">
      <img
        src="/main/first/facts-s.png"
        className="ml-[1.53vw] w-[5.33vw] h-[5.33vw] absolute top-[77.52vw]"
      />

      <img
        src="/main/first/stars.svg"
        className="absolute ml-[90.9vw] top-[18.58vw] w-[6.62vw] h-[6.6vw]"
      />

      <div className="absolute w-[8.54vw] h-[16.54vw] overflow-hidden ml-[91.5vw] top-[31vw]">
        <div className=" w-[16.54vw] h-[16.54vw] rotate-270 border-[2.63vw] border-[#D0D2FF33] rounded-t-full" />
      </div>

      <div className="absolute w-[79.76vw] z-10 pt-[2vw] flex top-[-19.8vw] h-[11.73vw] ml-[9.62vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A]">
        <img
          src="/main/first/triangle.svg"
          className="w-[4.08vw] h-[1.94vw] absolute top-[-0.3vw] ml-[-1.5vw]"
        />
        <img
          src="/main/first/triangle1.svg"
          className="w-[4.08vw] h-[1.94vw] absolute top-[10.5vw] ml-[77.5vw]"
        />

        <span>
          <p className="w-[10.08vw] h-[3.95vw] font-bold text-[2.63vw] ml-[3.16vw] text-[#0073B0]">
            25000+
          </p>
          <p className="w-[8.37vw] h-[1.58vw] font-light text-[1.05vw] ml-[3.95vw] text-[#2F234F]">
            Verified Reviews
          </p>
        </span>

        <span>
          <p className="w-[11.93vw] h-[3.95vw] font-bold text-[2.63vw] ml-[10.15vw] text-[#0073B0]">
            650000+
          </p>
          <p className="w-[12.06vw] h-[1.58vw] font-light text-[1.05vw] ml-[10.15vw] text-[#2F234F]">
            Comapnies & Software
          </p>
        </span>

        <span>
          <p className="w-[8.37vw] h-[3.95vw] font-bold text-[2.63vw] ml-[11.3vw] text-[#0073B0]">
            2000+
          </p>
          <p className="w-[10.21vw] h-[1.58vw] font-light text-[1.05vw] ml-[11.3vw] text-[#2F234F]">
            Research & Surveys
          </p>
        </span>

        <span>
          <p className="w-[5vw] h-[3.95vw] font-bold text-[2.63vw] ml-[9.8vw] text-[#0073B0]">
            30+
          </p>
          <p className="w-[11.73vw] h-[1.58vw] font-light text-[1.05vw] ml-[7vw] text-[#2F234F]">
            eBooks & Whitepapers
          </p>
        </span>
      </div>

      <div className="absolute flex w-[36.51vw] h-[4.21vw] top-[-6vw] rounded-[6.59vw] bg-white shadow-[0_4px_67px_#585CE41A] ml-[31.57vw]">
        <button
          onClick={() => {
            handleClick("Service Categories");
          }}
          className={`w-[16.47vw] cursor-pointer h-[3.29vw] mt-[0.5vw] rounded-[6.59vw] ml-[0.5vw] ${
            text === "Service Categories"
              ? "bg-[#0073B0] text-white"
              : "bg-white"
          }`}
        >
          <p className="w-[11.vw] h-[1.54vw] font-semibold text-[1.18vw] leading-[1.42vw] ">
            Service Categories
          </p>
        </button>

        <button
          onClick={() => {
            handleClick("Software Categories");
          }}
          className={`w-[16.47vw] cursor-pointer h-[3.29vw] mt-[0.5vw] rounded-[6.59vw] ${
            text === "Software Categories"
              ? "bg-[#0073B0] text-white"
              : "bg-white"
          }`}
        >
          <p className="w-[12.19vw] h-[1.54vw] text-[1.18vw] mx-auto leading-[1.42vw] font-medium">
            Software Categories
          </p>
        </button>
      </div>

      <h1 className="w-[29.23vw] h-[3.23vw] ml-[36.71vw] font-bold text-[2.7vw] leading-[3.24vw] mt-[18.1vw] text-[#1F1F1F]">
        {text}
      </h1>

      <p className="w-[49.57vw] h-[2.1vw] ml-[25.04vw] font-light text-[1.05vw] text-center text-[#16171C] leading-[2.13vw]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </p>

      <div className="grid grid-cols-4 mt-[3.95vw] ml-[9.9vw]">
        <div
          onClick={() => handleCategoryClick("Mobile App Development")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] "
        >
          <img
            src="main/first/speaker.svg"
            className="w-[2.3vw] h-[1.89vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] ml-[3vw] text-[#153459]">
            Mobile App Development
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("Software Development")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] ml-[-1.8vw]"
        >
          <img
            src="main/first/bank.svg"
            className="w-[2.1vw] h-[2.1vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            Software Development
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("Web Development")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] ml-[-3.7vw]"
        >
          <img
            src="main/first/person.svg"
            className="w-[1.84vw] h-[1.84vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            Web Development
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("E-commerce Development")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] ml-[-5.5vw]"
        >
          <img
            src="main/first/shop.svg"
            className="w-[2.37vw] h-[2.1vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            E-commerce Development
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("Blockchain Technology")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center mt-[1.51vw] w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] "
        >
          <img
            src="main/first/speaker.svg"
            className="w-[2.3vw] h-[1.89vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            Blockchain Technology
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("Digital Marketing")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center mt-[1.51vw] w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] ml-[-1.8vw]"
        >
          <img
            src="main/first/bank.svg"
            className="w-[2.1vw] h-[2.1vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            Digital Marketing
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("Web Designing (UI/UX)")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center mt-[1.51vw] w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] ml-[-3.7vw]"
        >
          <img
            src="main/first/person.svg"
            className="w-[1.84vw] h-[1.84vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            Web Designing (UI/UX)
          </p>
        </div>

        <div
          onClick={() => handleCategoryClick("Big Data & BI")}
          className="cursor-pointer hover:scale-120 transition-all flex items-center mt-[1.51vw] w-[18.85vw] h-[5.73vw] bg-white shadow-[0px_4px_67px_0px_#585CE41A] ml-[-5.5vw]"
        >
          <img
            src="main/first/shop.svg"
            className="w-[2.37vw] h-[2.1vw] ml-[1.5vw]"
          />
          <p className="font-semibold text-[1.18vw] leading-[1.42vw] text-[#153459] ml-[3vw]">
            Big Data & BI
          </p>
        </div>
      </div>

      <div className="flex">
        <div className="relative">
          <div className="rounded-full bg-[#0073B0] w-[29.04vw] h-[29.04vw] ml-[12.77vw] mt-[13.4vw] z-20 border-b-[#0073B0]" />

          <img
            src="main/first/woman-sitting.png"
            className="absolute top-[7.5vw] w-[29.37vw] scale-y-110 h-[39.01vw] scale-x-225 ml-[17.3vw] z-30"
          />

          <img
            src="/spiral.svg"
            className="w-[41.28vw] h-[33.16vw] absolute top-[9.2vw] scale-x-155 scale-y-145 ml-[11.5vw]"
          />

          <div className="absolute top-[10vw] ml-[37vw] w-[10.89vw] h-[15.82vw] rounded-[1.1vw] bg-[#FFFDFD]/25 backdrop-blur-[0.69vw] pt-[1vw] shadow-[0px_5px_10px_0px_#33303040]">
            <div className="w-[5.68vw] h-[5.68vw] rounded-full bg-[#333333] overflow-hidden mx-auto">
              <img
                src="main/first/woman-sitting.png"
                className="scale-375 translate-y-[5vw] translate-x-[1.5vw]"
              />
            </div>

            <p className="w-[7.18vw] h-[1.91vw] mt-[1vw] font-bold text-[1.38vw] leading-[1.94vw] text-[#333333] mx-auto">
              Wartiyem
            </p>
            <p className="w-[7.31vw] h-[1.45vw] mt-[0.5vw] font-medium text-[0.97vw] leading-[1.45vw] text-[#828282] mx-auto">
              UI/UX Designer
            </p>

            <button className="w-[6.37vw] h-[2.88vw] mt-[0.5vw] rounded-[2.07vw] bg-[#0073B0] ml-[2vw]">
              <p className="w-[4.15vw] h-[1.64vw] text-[1.1vw] leading-[1.66vw] text-white mx-auto">
                Hire Me
              </p>
            </button>
          </div>

          <div className="w-[19.01vw] absolute ml-[9.96vw] z-30 top-[24vw] flex h-[6.77vw] rounded-[1.1vw] py-[1.1vw] px-[2.21vw]  bg-[#FFFDFD]/25 backdrop-blur-[0.69vw] pt-[1vw] shadow-[0px_5px_10px_0px_#33303040]">
            <img src="main/first/bell.svg" className="w-[3.46vw] h-[3.46vw]" />

            <span>
              <p className="w-[9.29vw] h-[1.91vw] font-bold text-[1.38vw] leading-[1.94vw] text-[#333333]">
                Lorem ipsum
              </p>
              <p className="w-[10.94vw] h-[2.9vw] font-medium text-[0.97vw] leading-[1.45vw] text-[#4F4F4F]">
                You have no interview next week
              </p>
            </span>
          </div>
        </div>

        <div className="ml-[12.16vw]">
          <span className="flex items-center mt-[11.47vw]">
            <p className="w-[10.81vw] h-[2.3vw] font-medium text-[#0073B0] text-[1.66vw] leading-[2.32vw]">
              Best Reviews
            </p>
            <div className="w-[5.66vw] h-[0.19vw] bg-[#0073B0]" />
          </span>

          <h1 className="w-[35.53vw] h-[7.25vw] font-bold text-[2.76vw] leading-[3.62vw] text-[#1F1F1F] mt-[1.1vw]">
            Lorem ipsum Ratings & Reviews you can rely on
          </h1>

          <p className="w-[36.18vw] h-[13.05vw] font-light text-[1.05vw] leading-[2.17vw] text-[#373747] mt-[0.67vw]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged.
          </p>

          <button className="w-[15.49vw] h-[4.28vw] rounded-[6.59vw] bg-[#0073B0] mt-[2.63vw]">
            <p className="w-[7.38vw] h-[1.91vw] font-bold text-[1.38vw] mx-auto leading-[1.94vw] text-white">
              View More
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default First;
