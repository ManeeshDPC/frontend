import React from "react";

type Props = {};

const Second = (props: Props) => {
  return (
    <div className="h-[53.26vw] bg-[#0073B0] relative">
      <img
        src="/main/second/circle.svg"
        className="absolute w-[14.56vw] h-[14.56vw] ml-[2.3vw] top-[5.6vw]"
      />

      <img
        src="/main/second/bg-des.svg"
        className="absolute w-full h-[28.34vw] mt-[25vw]"
      />

      <img
        src="/main/second/stars.svg"
        className="absolute w-[6.62vw] h-[6.6vw] ml-[90.5vw] top-[2vw]"
      />

      <h1 className="w-[65.26vw] pt-[4vw] h-[3.88vw] ml-[17.33vw] font-bold text-[3.42vw] leading-[3.88vw] text-[#FFFFFF]">
        Discover Top Software By Categories
      </h1>

      <div className="flex">
        <div className="w-[21.81vw] h-[35.59vw] mt-[8vw] rounded-[0.65vw] z-20 bg-white ml-[9.69vw] font-normal">
          <ul className="w-[15.08vw] h-[33.61vw] font-normal text-[0.98vw] pt-[1vw] leading-[3.36vw]">
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              CRM Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              Accounting Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              HR Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              Payroll Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              ERP Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              Billing Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              School Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              Restaurant Software
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              Lead Management
            </li>
            <li className="ml-[1vw] hover:bg-[#0073B0] w-[19.84vw] pl-[1.5vw] rounded-[0.65vw] hover:text-white cursor-pointer">
              Project Management Software
            </li>
          </ul>
        </div>

        <div className="mt-[8vw] ml-[2vw] gap-y-[1.2vw] z-20 gap-x-[2vw] grid grid-cols-4">
          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/keka.png"
              className="w-[9.16vw] h-[3.16vw] mt-[1vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[1.5vw]"
            />
            <p className="w-[2.63vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Keka
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/greyhr.png"
              className="w-[9.75vw] h-[3.16vw] mt-[1vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[3.55vw] mt-[0.2vw]"
            />
            <p className="w-[4.21vw] h-[3.36vw] font-medium text-[1.05vw] leading-[1vw] text-[#1768A3]">
              Grey HR
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <div className="w-[11.66vw] h-[3.62vw] overflow-hidden">
              <img
                src="/main/second/wallethr.png"
                className="w-[11.66vw] h-[3.62vw] mt-[1vw] scale-y-325"
              />
            </div>

            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[2vw]"
            />
            <p className="w-[5.07vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Wallet HR
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/qandle.png"
              className="w-[7.31vw] h-[1.58vw] mt-[2vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[1.9vw]"
            />
            <p className="w-[3.88vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Qandle
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/keka.png"
              className="w-[9.16vw] h-[3.16vw] mt-[1vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[1.5vw]"
            />
            <p className="w-[2.63vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Keka
            </p>
          </div>
          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/greyhr.png"
              className="w-[9.75vw] h-[3.16vw] mt-[1vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[3.55vw] mt-[0.2vw]"
            />
            <p className="w-[4.21vw] h-[3.36vw] font-medium text-[1.05vw] leading-[1vw] text-[#1768A3]">
              Grey HR
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <div className="w-[11.66vw] h-[3.62vw] overflow-hidden">
              <img
                src="/main/second/wallethr.png"
                className="w-[11.66vw] h-[3.62vw] mt-[1vw] scale-y-325"
              />
            </div>

            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[2vw]"
            />
            <p className="w-[5.07vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Wallet HR
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/qandle.png"
              className="w-[7.31vw] h-[1.58vw] mt-[2vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[1.9vw]"
            />
            <p className="w-[3.88vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Qandle
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/keka.png"
              className="w-[9.16vw] h-[3.16vw] mt-[1vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[1.5vw]"
            />
            <p className="w-[2.63vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Keka
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/greyhr.png"
              className="w-[9.75vw] h-[3.16vw] mt-[1vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[3.55vw] mt-[0.2vw]"
            />
            <p className="w-[4.21vw] h-[3.36vw] font-medium text-[1.05vw] leading-[1vw] text-[#1768A3]">
              Grey HR
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <div className="w-[11.66vw] h-[3.62vw] overflow-hidden">
              <img
                src="/main/second/wallethr.png"
                className="w-[11.66vw] h-[3.62vw] mt-[1vw] scale-y-325"
              />
            </div>

            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[2vw]"
            />
            <p className="w-[5.07vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Wallet HR
            </p>
          </div>

          <div className="w-[12.65vw] flex flex-col items-center h-[10.81vw] rounded-[0.65vw] bg-white">
            <img
              src="/main/second/qandle.png"
              className="w-[7.31vw] h-[1.58vw] mt-[2vw]"
            />
            <img
              src="/main/second/rating.svg"
              className="w-[4.84vw] h-[0.92vw] mt-[1.9vw]"
            />
            <p className="w-[3.88vw] h-[3.36vw] font-medium text-[1.05vw] leading-[3.36vw] text-[#1768A3]">
              Qandle
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Second;
