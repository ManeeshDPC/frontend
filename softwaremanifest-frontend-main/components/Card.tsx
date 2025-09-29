import React from "react";

type Props = {};

const Card = (props: Props) => {
  return (
    <div className="w-[19.05vw] h-[22.87vw] relative bg-white pt-[1.58vw]">
      <div className="w-[3.29vw] h-[3.29vw] rounded-full bg-[#242426] ml-[1.84vw]">
        <img
          src="/career/apple.svg"
          className="w-[1.16vw] h-[1.38vw] ml-[1vw] z-10 translate-y-[0.83vw]"
        />
      </div>
      <p className="w-[3.23vw] absolute h-[1.38vw] font-medium text-[0.98vw] leading-[1.38vw] text-[#5D7D87] top-[1.51vw] mt-[1.51vw] ml-[13.84vw]">
        12 July
      </p>

      <p className="w-[7.97vw] h-[1.84vw] font-medium text-[1.31vw] leading-[1.84vw] text-[#000000] ml-[1.84vw] mt-[1.05vw]">
        UX designer
      </p>

      <div className="flex mt-[0.98vw] ml-[1.84vw]">
        <span className="w-[4.74vw] h-[1.64vw] rounded-[6.59vw] bg-[#E8D4FF]">
          <p className="w-[3.2vw] h-[0.98vw] font-medium text-[0.72vw] leading-[1.01vw] text-[#8B3EE4] mx-auto">
            Full Time
          </p>
        </span>
        <span className="w-[5.07vw] h-[1.64vw] rounded-[6.59vw] bg-[#DDFFF0] mx-[0.65vw]">
          <p className="w-[3.46vw] h-[0.98vw] font-medium text-[0.72vw] leading-[1.01vw] text-[#00AD63] mx-auto">
            Part Time
          </p>
        </span>
        <span className="w-[5.07vw] h-[1.64vw] rounded-[6.59vw] bg-[#D9F2FF]">
          <p className="w-[3.46vw] h-[0.98vw] font-medium text-[0.72vw] mx-auto leading-[1.01vw] text-[#1C7BAD]">
            Part Time
          </p>
        </span>
      </div>

      <p className="w-[10.54vw] h-[1.38vw] font-semibold text-[0.98vw] leading-[1.38vw] text-black mt-[1.31vw] ml-[1.84vw]">
        Cupertina,California
      </p>
      <p className="w-[15.49vw] h-[4.28vw] font-light text-[0.79vw] leading-[1.32vw] text-[#4E5C64] mt-[0.46vw] ml-[1.84vw]">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been
      </p>

      <span className="flex ml-[1.84vw]">
        <button className="w-[7.71vw] h-[2.24vw] rounded-[2.07vw] bg-[#0073B0]">
          <p className="w-[2.76vw] h-[1.31vw] font-semibold text-[0.92vw] leading-[1.29vw] text-white mx-auto">
            Apply
          </p>
        </button>

        <button className="ml-[0.65vw] w-[7.71vw] h-[2.24vw] rounded-[2.07vw] border border-[#0073B0]">
          <p className="w-[3.82vw] h-[1.31vw] font-semibold text-[0.92vw] leading-[1.29vw] text-[#0073B0] mx-auto">
            Contact
          </p>
        </button>
      </span>
    </div>
  );
};

export default Card;
