import React from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="relative">
      <div className="absolute w-[10.08vw] h-[10.08vw] border-[1.31vw] rounded-full opacity-20 ml-[-3.5vw] top-[183vw] border-[#45B5F0]" />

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
        <span className="absolute top-[5.6vw]">
          <img
            src="/about/top-des.svg"
            className="w-[2.73vw] h-[3.09vw] ml-[40.8vw]"
          />
          <p className="w-[15.22vw] h-[3.95vw] font-bold text-white text-[3.29vw] ml-[43.63vw] leading-[3.95vw]">
            About Us
          </p>
        </span>
      </div>

      <div className="flex pb-[6.85vw] relative overflow-hidden">
        <div className="absolute w-[10.08vw] h-[10.08vw] border-[1.31vw] rounded-full opacity-20 ml-[95vw] top-[33vw] border-[#45B5F0]" />

        <img
          src="/about/dotted.svg"
          className=" absolute w-[9.26vw] h-[8.34vw] ml-[5.35vw] top-[37vw] opacity-80"
        />

        <div className="flex mt-[6.59vw] z-10">
          <div className="w-[19.84vw] h-[35.72vw] rounded-[0.79vw] overflow-hidden ml-[9.55vw]">
            <img
              src="/about/about1.png"
              className="w-full h-full object-cover"
              alt="About Image"
            />
          </div>

          <div className="w-[19.84vw] h-[35.72vw] rounded-[0.79vw] overflow-hidden ml-[1vw]">
            <img
              src="/main/fourth/fourth2.png"
              className="w-full h-full object-cover"
              alt="Fourth Image"
            />
          </div>
        </div>

        <div className="mt-[6.7vw] ml-[6.02vw]">
          <p className=" w-[6.98vw] h-[2.3vw] font-bold text-[1.31vw] leading-[2.3vw] text-[#0073B0]">
            ABOUT US
          </p>
          <p className="w-[37.96vw] h-[7.11vw] font-bold text-[2.9vw] leading-[3.55vw] mt-[0.5vw] text-[#1F1F1F]">
            Lorem ipsum dollar sit amet
          </p>
          <p className="w-[36.65vw] h-[11.47vw] font-light text-[1.05vw] leading-[2.3vw] tracking-[0.021vw] mt-[1vw] text-[#373747]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries,
          </p>

          <div className="flex mt-[0.5vw]">
            <span className="w-[9.88vw] h-[6.26vw]">
              <p className="w-[4.94vw] h-[4.27vw] font-bold text-[2.63vw] leading-[5.27vw] text-[#000000]">
                +20
              </p>
              <p className="w-[9.88vw] h-[2.3vw] font-normal text-[0.98vw] leading-[2.3vw] text-[#627985]">
                Years Of Experience
              </p>
            </span>

            <span className="w-[10.34vw] h-[6.26vw] mx-[3vw]">
              <p className="w-[5.14vw] h-[4.27vw] font-bold text-[2.63vw] leading-[5.27vw] text-[#000000]">
                +80
              </p>
              <p className="w-[10.34vw] h-[2.3vw] font-normal text-[0.98vw] leading-[2.3vw] text-[#627985]">
                Our Awesome Expert
              </p>
            </span>

            <span className="w-[8.56vw] h-[6.26vw]">
              <p className="w-[6.59vw] h-[4.27vw] font-bold text-[2.63vw] leading-[5.27vw] text-[#000000]">
                +20k
              </p>
              <p className="w-[8.56vw] h-[2.3vw] font-normal text-[0.98vw] leading-[2.3vw] text-[#627985]">
                Happy customer
              </p>
            </span>
          </div>

          <button
            className="w-[13.64vw] h-[3.55vw] rounded-[3.95vw] mt-[2.3vw] bg-[#0073B0]"
            style={{ boxShadow: "0px 4px 35px 0px #0FA98E26" }}
          >
            <p className="w-[8.1vw] h-[1.97vw] font-bold text-[1.18vw] leading-[2.3vw] text-white mx-auto">
              ABOUT MORE
            </p>
          </button>
        </div>
      </div>

      <div className="h-[69.74vw] relative bg-[#F1FAFF] overflow-hidden">
        <div className="absolute w-[2.63vw] h-[2.63vw] rounded-full border-[0.52vw] border-[#0073B0] opacity-20 ml-[8.43vw] top-[6.5vw]" />
        <div className="absolute w-[2.63vw] h-[2.63vw] rounded-full border-[0.52vw] border-[#0073B0] opacity-20 ml-[80.75vw] top-[61vw]" />

        <img
          src="/main/fourth/dotted.svg"
          className="absolute w-[9.36vw] h-[2.63vw] ml-[93.4vw] top-[36.5vw]"
        />
        <img
          src="/main/first/star3.svg"
          className="absolute w-[2.04vw] h-[2vw] ml-[85.29vw] top-[7vw] rotate-35"
        />
        <img
          src="/main/first/star3.svg"
          className="absolute w-[2.04vw] h-[2vw] ml-[5.4vw] top-[36vw] rotate-35"
        />
        <img
          src="/main/first/star3.svg"
          className="absolute w-[2.04vw] h-[2vw] ml-[14.1vw] top-[62.5vw] rotate-35"
        />

        <p className="w-[11.73vw] h-[2.5vw] text-[#0073B0] pt-[4.61vw] ml-[43.96vw] font-bold text-[1.64vw] leading-[1.64vw]">
          Our Services
        </p>
        <p className="w-[49.63vw] h-[8.83vw] ml-[24.98vw] font-bold text-[3.29vw] leading-[4.41vw] text-[#1F1F1F] mt-[1vw] capitalize text-center">
          Our Constantly focused on growth & being better
        </p>

        <div className="grid grid-cols-3 mt-[3.16vw]">
          <div className="w-[25.37vw] h-[19.44vw] bg-[#0073B0] ml-[9.62vw] rounded-[1.31vw]">
            <div className="w-[5.8vw] h-[5.6vw] rounded-[1.31vw] bg-[#2EA2DF] ml-[2.17vw] translate-y-[2.1vw]">
              <img
                src="/about/audit.svg"
                className="w-[2.37vw] h-[2.24vw] ml-[1.71vw] translate-y-[1.64vw] invert brightness-0"
              />
            </div>
            <p className="w-[14.5vw] h-[1.84vw] text-[1.51vw] leading-[1.51vw] text-white ml-[2.17vw] font-bold mt-[4.14vw]">
              Audit & Assurance
            </p>
            <p className="w-[23vw] h-[5.6vw] ml-[2.17vw] font-normal text-[0.92vw] leading-[1.64vw] text-white mt-[0.59vw] capitalize">
              Lorem ipsum dolor sit amet, consectetur aicing elit, sed do
              eiusmod tempor incididunt uet dolore magna aliqua.
            </p>
          </div>

          <div className="w-[25.37vw] h-[19.44vw] ml-[3.04vw] bg-white rounded-[1.31vw] shadow-[0px_4px_65px_0px_#093A3E1A]">
            <div className="w-[5.8vw] h-[5.6vw] rounded-[1.31vw] bg-[#BFE9FF] ml-[2.17vw] translate-y-[2.1vw]">
              <img
                src="/about/horse.svg"
                className="w-[3.49vw] h-[3.49vw] ml-[1.3vw] translate-y-[1vw] "
              />
            </div>
            <p className="w-[12.49vw] h-[1.84vw] text-[1.51vw] font-bold leading-[1.51vw] ml-[2.17vw] mt-[4.14vw]">
              Trades & Stocks
            </p>
            <p className="w-[23vw] h-[5.6vw] ml-[2.17vw] font-normal text-[0.92vw] leading-[1.64vw] text-[#4D696B] mt-[0.59vw] capitalize">
              Lorem ipsum dolor sit amet, consectetur aicing elit, sed do
              eiusmod tempor incididunt uet dolore magna aliqua.
            </p>
          </div>

          <div className="w-[25.37vw] h-[19.44vw] ml-[-3.64vw] bg-white rounded-[1.31vw]">
            <div className="w-[5.8vw] h-[5.6vw] rounded-[1.31vw] bg-[#BFE9FF] ml-[2.17vw] translate-y-[2.1vw]">
              <img
                src="/about/stocks.svg"
                className="w-[2.83vw] h-[2.83vw] ml-[1.41vw] translate-y-[1.44vw]"
              />
            </div>
            <p className="w-[14.43vw] h-[1.84vw] font-bold text-[1.51vw] leading-[1.51vw] text-[#092F32] ml-[2.17vw] mt-[4.64vw]">
              Strategic Planning
            </p>
            <p className="w-[23vw] h-[5.6vw] ml-[2.17vw] font-normal text-[0.92vw] leading-[1.64vw] text-[#4D696B] mt-[0.59vw] capitalize">
              Lorem ipsum dolor sit amet, consectetur aicing elit, sed do
              eiusmod tempor incididunt uet dolore magna aliqua.
            </p>
          </div>

          <div className="w-[25.37vw] h-[19.44vw] bg-white mt-[1.97vw] ml-[9.62vw] rounded-[1.31vw]">
            <div className="w-[5.8vw] h-[5.6vw] rounded-[1.31vw] bg-[#BFE9FF] ml-[2.17vw] translate-y-[2.1vw]">
              <img
                src="/about/audit1.svg"
                className="w-[2.37vw] h-[2.24vw] ml-[1.71vw] translate-y-[1.64vw]"
              />
            </div>
            <p className="w-[14.5vw] h-[1.84vw] text-[1.51vw] leading-[1.51vw] text-[#092F32] ml-[2.17vw] font-bold mt-[4.14vw]">
              Audit & Assurance
            </p>
            <p className="w-[23vw] h-[5.6vw] ml-[2.17vw] font-normal text-[0.92vw] leading-[1.64vw] text-[#4D696B] mt-[0.59vw] capitalize">
              Lorem ipsum dolor sit amet, consectetur aicing elit, sed do
              eiusmod tempor incididunt uet dolore magna aliqua.
            </p>
          </div>

          <div className="w-[25.37vw] h-[19.44vw] ml-[3.04vw] mt-[1.97vw] bg-white rounded-[1.31vw] shadow-[0px_4px_65px_0px_#093A3E1A]">
            <div className="w-[5.8vw] h-[5.6vw] rounded-[1.31vw] bg-[#BFE9FF] ml-[2.17vw] translate-y-[2.1vw]">
              <img
                src="/about/horse.svg"
                className="w-[3.49vw] h-[3.49vw] ml-[1.3vw] translate-y-[1vw] "
              />
            </div>
            <p className="w-[12.49vw] h-[1.84vw] text-[1.51vw] font-bold leading-[1.51vw] ml-[2.17vw] mt-[4.14vw]">
              Trades & Stocks
            </p>
            <p className="w-[23vw] h-[5.6vw] ml-[2.17vw] font-normal text-[0.92vw] leading-[1.64vw] text-[#4D696B] mt-[0.59vw] capitalize">
              Lorem ipsum dolor sit amet, consectetur aicing elit, sed do
              eiusmod tempor incididunt uet dolore magna aliqua.
            </p>
          </div>

          <div className="w-[25.37vw] h-[19.44vw] ml-[-3.64vw] mt-[1.97vw] bg-white rounded-[1.31vw]">
            <div className="w-[5.8vw] h-[5.6vw] rounded-[1.31vw] bg-[#BFE9FF] ml-[2.17vw] translate-y-[2.1vw]">
              <img
                src="/about/stocks.svg"
                className="w-[2.83vw] h-[2.83vw] ml-[1.41vw] translate-y-[1.44vw]"
              />
            </div>
            <p className="w-[14.43vw] h-[1.84vw] font-bold text-[1.51vw] leading-[1.51vw] text-[#092F32] ml-[2.17vw] mt-[4.64vw]">
              Strategic Planning
            </p>
            <p className="w-[23vw] h-[5.6vw] ml-[2.17vw] font-normal text-[0.92vw] leading-[1.64vw] text-[#4D696B] mt-[0.59vw] capitalize">
              Lorem ipsum dolor sit amet, consectetur aicing elit, sed do
              eiusmod tempor incididunt uet dolore magna aliqua.
            </p>
          </div>
        </div>
      </div>
      <div className="h-[39.56vw] bg-[#FFFFFF] overflow-hidden">
        <h1 className="w-[26.03vw] h-[3.62vw] ml-[36.98vw] font-bold text-[2.76vw] leading-[3.62vw] text-[#1F1F1F] mt-[3.88vw]">
          Ratings & Reviews
        </h1>

        <p className="w-[46.47vw] h-[3.95vw] ml-[26.56vw] font-light text-[1.05vw] leading-[1.97vw] text-center pt-[0.79vw]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text{" "}
        </p>

        <div className="flex ml-[9.88vw] mt-[4.68vw]">
          <div className="w-[24.06vw] h-[21.55vw] relative bg-white shadow-[0px_4px_65px_0px_#093a3e1a]">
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
            <img
              src="/main/third/stars.svg"
              className="w-[6.92vw] h-[1.25vw] ml-[9vw]"
            />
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
            <img
              src="/main/third/stars.svg"
              className="w-[6.92vw] h-[1.25vw] ml-[9vw] invert brightness-0"
            />
          </div>

          <div className="w-[24.06vw] h-[21.55vw] relative bg-white shadow-[0px_4px_65px_0px_#093a3e1a]">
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
            <img
              src="/main/third/stars.svg"
              className="w-[6.92vw] h-[1.25vw] ml-[9vw]"
            />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default page;
