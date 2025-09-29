import React from "react";

type Props = {};

const Third = (props: Props) => {
  return (
    <div className="h-[44.56vw] bg-[#E3F5FF] relative overflow-hidden">
      <img src="/main/third/bg.svg" className="absolute w-[24.85vw] h-[44.56vw] ml-[-5.5vw]"/>
      <img src="/main/third/bg.svg" className="absolute w-[24.85vw] h-[44.56vw] ml-[5.4vw]"/>
      <img src="/main/third/bg.svg" className="absolute w-[24.85vw] h-[44.56vw] ml-[85.5vw]"/>
      
      <h1 className="w-[26.03vw] h-[3.62vw] ml-[36.98vw] font-bold text-[2.76vw] leading-[3.62vw] text-[#1F1F1F] mt-[3.88vw]">
        Ratings & Reviews
      </h1>

      <p className="w-[46.47vw] h-[3.95vw] ml-[26.56vw] font-light text-[1.05vw] leading-[1.97vw] text-center pt-[0.79vw]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry's standard dummy text{" "}
      </p>

      <div className="flex ml-[9.88vw] mt-[4.68vw]">
        <div className="w-[24.06vw] h-[21.55vw] relative bg-white">
          <div className="w-[6.52vw] h-[6.52vw] absolute top-[-2.2vw] ml-[8.5vw] border-[0.26vw] border-white rounded-full overflow-hidden">
            <img
              src="/main/third/john.png"
              className="w-[6.52vw] scale-y-155 translate-y-[-0.2vw] h-[6.52vw]"
            />
          </div>

          <p className="w-[9.95vw] h-[1.58vw] font-semibold text-[1.64vw] leading-[1.58vw] text-[#1F1F1F] ml-[7.05vw] mt-[6vw]">
            John Carter
          </p>
          <p className="w-[5.5vw] h-[1.58vw] font-semibold text-[1.18vw] leading-[1.58vw] text-[#0073B0] ml-[9vw] mt-[1vw]">
            Wipro HR
          </p>

          <p className="w-[20.17vw] h-[8.63vw] font-light text-center text-[0.98vw] leading-[1.91vw] text-[#373747] ml-[2vw]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text{" "}
          </p>
          <img src="/main/third/stars.svg" className="w-[6.92vw] h-[1.25vw] ml-[9vw]"/>
        </div>

        <div className="w-[24.06vw] h-[21.55vw] relative mx-[4vw] bg-[#0073B0]">
          <div className="w-[6.52vw] h-[6.52vw] absolute top-[-2.2vw] ml-[8.5vw] border-[0.26vw] border-[#0073B0] rounded-full overflow-hidden">
            <img
              src="/main/third/john.png"
              className="w-[6.52vw] scale-y-155 translate-y-[-0.2vw] h-[6.52vw]"
            />
          </div>

          <p className="w-[9.95vw] h-[1.58vw] font-semibold text-[1.64vw] leading-[1.58vw] text-white ml-[7.05vw] mt-[6vw]">
            John Carter
          </p>
          <p className="w-[5.5vw] h-[1.58vw] font-semibold text-[1.18vw] leading-[1.58vw] text-white ml-[9vw] mt-[1vw]">
            Wipro HR
          </p>

          <p className="w-[20.17vw] h-[8.63vw] font-light text-center text-[0.98vw] leading-[1.91vw] text-white ml-[2vw]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text{" "}
          </p>
          <img src="/main/third/stars.svg" className="w-[6.92vw] h-[1.25vw] ml-[9vw] invert brightness-0"/>
        </div>

        <div className="w-[24.06vw] h-[21.55vw] relative bg-white">
          <div className="w-[6.52vw] h-[6.52vw] absolute top-[-2.2vw] ml-[8.5vw] border-[0.26vw] border-white rounded-full overflow-hidden">
            <img
              src="/main/third/john.png"
              className="w-[6.52vw] scale-y-155 translate-y-[-0.2vw] h-[6.52vw]"
            />
          </div>

          <p className="w-[9.95vw] h-[1.58vw] font-semibold text-[1.64vw] leading-[1.58vw] text-[#1F1F1F] ml-[7.05vw] mt-[6vw]">
            John Carter
          </p>
          <p className="w-[5.5vw] h-[1.58vw] font-semibold text-[1.18vw] leading-[1.58vw] text-[#0073B0] ml-[9vw] mt-[1vw]">
            Wipro HR
          </p>

          <p className="w-[20.17vw] h-[8.63vw] font-light text-center text-[0.98vw] leading-[1.91vw] text-[#373747] ml-[2vw]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text{" "}
          </p>
          <img src="/main/third/stars.svg" className="w-[6.92vw] h-[1.25vw] ml-[9vw]"/>
        </div>
      </div>
    </div>
  );
};

export default Third;
