import React from "react";

type Props = {};

const Hire = (props: Props) => {
  return (
    <div className="h-[44.29vw] flex bg-[#0073B0] relative overflow-hidden">
      <img
        src="/hire-spiral.svg"
        className="absolute w-[71.76vw] h-[43.68vw] scale-x-140 scale-y-130 top-[-1vw] ml-[-15vw]"
      />

      <img
        src="/main/first/star1.svg"
        className="absolute w-[2.93vw] h-[2.93vw] invert brightness-0 opacity-60 ml-[53.72vw] rotate-[45.11deg] top-[2.96vw]"
      />
      <img
        src="/main/first/star1.svg"
        className="absolute w-[1.75vw] h-[1.75vw] invert brightness-0 opacity-60 ml-[44vw] rotate-[45.11deg] top-[15.45vw]"
      />
      <img
        src="/main/first/star1.svg"
        className="absolute w-[4.16vw] h-[4.16vw] invert brightness-0 opacity-60 ml-[50.06vw] rotate-[45.11deg] top-[37.14vw]"
      />

      <p
        className="absolute w-[34.41vw] h-[6.65vw] opacity-72 rotate-90 font-bold text-[16.61vw] leading-[6.65vw] ml-[77vw] top-[18.95vw]"
        style={{
          WebkitTextStroke: "0.1vw #FFFFFF",
          color: "transparent",
        }}
      >
        Hire
      </p>
      <div className="z-10">
        <h1 className="w-[43.63vw] h-[13.31vw] ml-[9.36vw] pt-[4.68vw] font-bold text-[5.4vw] leading-[6.65vw] text-white">
          Hire Word Press Developer
        </h1>
        <p className="w-[46.6vw] h-[6.72vw] ml-[9.55vw] font-normal text-[1.12vw] leading-[2.17vw] text-white mt-[6.59vw]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer
        </p>

        <div className="leading-[1.97vw] text-[1.18vw] mt-[2.04vw] text-white font-normal">
          <div className="flex">
            <span className="ml-[9.36vw] flex items-center">
              <img src="/tick.svg" className="w-[1.48vw] h-[1.48vw]" />
              <span className="flex w-[15.88vw] ml-[1.05vw] h-[1.97vw] space-x-[0.2vw]">
                <p className="font-bold">Employee,</p>
                <p>Not Freelancer</p>
              </span>
            </span>

            <span className="w-[15.88vw] ml-[7vw] flex items-center">
              <img src="/tick.svg" className="w-[1.48vw] h-[1.48vw]" />
              <span className="w-[13.05vw] h-[1.97vw] ml-[1.05vw] flex space-x-[0.2vw]">
                <p className="font-bold">Performing,</p>
                <p>Engineers</p>
              </span>
            </span>
          </div>

          <div className="flex mt-[1.51vw]">
            <span className="w-[14.7vw] h-[1.97vw] ml-[9.36vw] flex items-center">
              <img src="/tick.svg" className="w-[1.48vw] h-[1.48vw]" />
              <span className="w-[11.86vw] ml-[1.05vw] flex space-x-[0.2vw]">
                <p className="font-bold">Time & Cost,</p>
                <p>Saving</p>
              </span>
            </span>

            <span className="w-[10.87vw] h-[1.97vw] ml-[10.7vw] flex items-center">
              <img src="/tick.svg" className="w-[1.48vw] h-[1.48vw]" />
              <span className="ml-[1.05vw] flex w-[8.04vw] space-x-[0.2vw]">
                <p className="font-bold">Verified,</p>
                <p>Skills</p>
              </span>
            </span>
          </div>

          <div className="flex mt-[1.51vw]">
            <span className="flex items-center w-[23.46vw] h-[1.97vw] ml-[9.36vw]">
              <img src="/tick.svg" className="w-[1.48vw] h-[1.48vw]" />
              <span className="flex ml-[1.05vw] w-[20.66vw] space-x-[0.2vw]">
                <p className="font-bold">Average experience,</p>
                <p>of 3-5+ years</p>
              </span>
            </span>

            <span className="flex items-center w-[13.9vw] ml-[2vw]">
              <img src="/tick.svg" className="w-[1.48vw] h-[1.48vw]" />
              <span className="w-[11.07vw] flex ml-[1.05vw] space-x-[0.2vw]">
                <p className="font-bold">Hassle-free,</p>
                <p>Hiring</p>
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="w-[29.26vw] h-[39.09vw] rounded-[0.52vw] mt-[2.5vw] z-30 bg-white ml-[4.08vw]">
        <h1 className="w-[15.29vw] h-[0.39vw] font-semibold text-[1.84vw] leading-[0.36vw] mt-[2.37vw] ml-[2.24vw] text-[#1D2D36]">
          Build Your Team
        </h1>

        <div className="ml-[2.45vw] mt-[2vw] h-[4.48vw]">
          <label className="block w-[8.17vw] h-[0.26vw] font-medium text-[0.92vw] leading-[0.27vw] text-[#1D2D36]">
            Company Name*
          </label>
          <input
            type="text"
            placeholder="Enter Company Name"
            className="w-[24.91vw] mt-[1vw] h-[3.36vw] rounded-[0.65vw] border border-[#CBDAE2] placeholder:w-[10.15vw] placeholder:pl-[1.5vw] placeholder:font-light placeholder:text-[0.92vw] placeholder:text-[#1D2D36] "
          />
        </div>

        <div className="flex flex-col mt-[1.2vw] h-[4.48vw] ml-[2.45vw]">
          <label className="block w-[3.29vw] h-[0.26vw] font-medium text-[0.92vw] leading-[0.27vw] text-[#1D2D36]">
            Name*
          </label>
          <input
            type="text"
            placeholder="Enter Name"
            className="w-[24.91vw] mt-[1vw] h-[3.36vw] rounded-[0.65vw] border border-[#CBDAE2] placeholder:w-[5.33vw] placeholder:pl-[1.5vw] placeholder:font-light placeholder:text-[0.92vw] placeholder:text-[#1D2D36] "
          />
        </div>

        <div className="h-[4.48vw] mt-[1.2vw] flex flex-col ml-[2.45vw]">
          <label className="block w-[4.15vw] h-[0.26vw] font-medium text-[0.92vw] leading-[0.27vw] text-[#1D2D36]">
            Email id*
          </label>
          <input
            type="text"
            placeholder="name@company.com"
            className="w-[24.91vw] h-[3.36vw] mt-[1vw] rounded-[0.65vw] border border-[#CBDAE2] placeholder:w-[10.41vw] placeholder:pl-[1.5vw] placeholder:font-light placeholder:text-[0.92vw] placeholder:text-[#1D2D36] "
          />
        </div>

        <div className="ml-[2.45vw] mt-[1.2vw] h-[4.48vw">
          <label className="block w-[8.3vw] h-[0.26vw] font-medium text-[0.92vw] leading-[0.27vw] text-[#1D2D36]">
            Contact Number*
          </label>
          <div className="flex relative mt-[1vw]">
            <div className="w-[4.02vw] absolute top-0 h-[3.36vw] rounded-[0.65vw] border border-[#CBDAE2] bg-[#F4F4F4] text-[1.05vw] leading-[1.97vw] text-black text-center pt-[0.6vw]">
              +91
            </div>
            <input
              type="text"
              placeholder="8824248100"
              className="w-[24.91vw] h-[3.36vw] rounded-[0.65vw] border border-[#CBDAE2] placeholder:w-[10.41vw] placeholder:pl-[5.5vw] placeholder:font-light placeholder:text-[0.92vw] placeholder:text-[#1D2D36] "
            />
          </div>
        </div>

        <div className="relative h-[4.48vw] ml-[2.45vw]">
          <label className="block w-[7.25vw] h-[3.29vw] font-medium text-[0.92vw] leading-[3.29vw] text-[#1D2D36]">
            I am looking for
          </label>
          <select
            defaultValue=""
            className="w-[24.91vw] block appearance-none h-[3.36vw] rounded-[0.65vw] border border-[#CBDAE2] text-[0.92vw] text-[#1D2D36] font-light pl-[1.5vw] pr-[2.5vw]"
          >
            <option value="" disabled className="text-[#1D2D36]">
              Select a Category
            </option>
            <option value="Web Design">Web Design</option>
          </select>

          <img
            src="/dropdown.svg"
            className="w-[0.61vw] h-[0.39vw] absolute top-[5vw] ml-[23vw]"
          />
        </div>

        <button className="w-[24.52vw] h-[3.75vw] rounded-[0.65vw] ml-[2.45vw] mt-[3.4vw] bg-[#0073B0]">
          <p className="text-white uppercase mx-auto w-[4.81vw] h-[0.32vw] text-[1.58vw] leading-[0.31vw]">
            Apply
          </p>
        </button>
      </div>
    </div>
  );
};

export default Hire;
