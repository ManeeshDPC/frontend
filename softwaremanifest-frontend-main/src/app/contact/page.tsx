import React from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="relative overflow-hidden">
      <Header />
      <img
        src="/main/fourth/dotted.svg"
        className="w-[9.36vw] h-[2.63vw] absolute ml-[-3.49vw] top-[28.5vw]"
      />
      <div className="absolute w-[10.08vw] h-[10.08vw] border-[1.31vw] rounded-full opacity-20 ml-[-3.82vw] top-[100vw] border-[#1088C8]" />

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
          className="w-[2.73vw] absolute top-[5.93vw] h-[3.09vw] ml-[39.15vw]"
        />
        <p className="w-[23.73vw] absolute h-[3.95vw] top-[7.71vw] font-bold text-white text-[3.29vw] ml-[41.99vw] leading-[3.95vw]">
          Contact Us
        </p>
      </div>

      <div className="mt-[6.65vw] flex">
        <div className="w-[25.64vw] h-[20.69vw] rounded-[1.31vw] bg-[#E7F7FF] ml-[9.75vw] pt-[3.03vw]">
          <div className="w-[6.52vw] h-[6.52vw] rounded-[0.79vw] bg-white mx-auto">
            <img
              src="/contact/location.svg"
              className="w-[2.32vw] h-[2.32vw] mx-auto translate-y-[2vw]"
            />
          </div>

          <p className="w-[10.74vw] h-[1.97vw] font-semibold text-[1.45vw] ml-[8vw] mt-[1.71vw] text-black">
            Our Address
          </p>
          <p className="w-[17.99vw] h-[3.75vw] ml-[2.82vw] font-light text-[1.05vw] leading-[1.84vw] text-center text-[#565656] mt-[1.18vw]">
            99 S.T. seoul park pekanbaru avenue. new york - 1200
          </p>
        </div>

        <div className="w-[25.64vw] h-[20.69vw] rounded-[1.31vw] bg-[#0073B0] mx-[1.51vw] pt-[3.03vw]">
          <div className="w-[6.52vw] h-[6.52vw] rounded-[0.79vw] bg-white mx-auto">
            <img
              src="/contact/call.svg"
              className="w-[2.32vw] h-[2.32vw] mx-auto translate-y-[2vw]"
            />
          </div>

          <p className="w-[8.89vw] h-[1.97vw] font-semibold text-[1.45vw] mx-auto mt-[1.71vw] text-white text-center">
            Call Us
          </p>
          <p className="w-[17.99vw] h-[3.69vw] ml-[3.82vw] font-light text-[1.05vw] leading-[1.84vw] text-center text-white mt-[1.18vw]">
            Telephone: +32 123 456 7890 Mobile: +820 123 456 7890
          </p>
        </div>

        <div className="w-[25.64vw] h-[20.69vw] rounded-[1.31vw] bg-[#E7F7FF] pt-[3.03vw]">
          <div className="w-[6.52vw] h-[6.52vw] rounded-[0.79vw] bg-white mx-auto">
            <img
              src="/contact/mail.svg"
              className="w-[1.93vw] h-[1.64vw] mx-auto translate-y-[2.5vw]"
            />
          </div>

          <p className="w-[6.78vw] h-[1.97vw] font-medium text-[1.45vw] ml-[9.2vw] text-center mt-[1.71vw] text-black">
            Email
          </p>
          <p className="w-[17.99vw] h-[3.75vw] ml-[3.82vw] font-light text-[1.05vw] leading-[1.84vw] text-center text-[#565656] mt-[1.18vw]">
            Contact: ezwhisky@gmail.com Webiste: ezwhisky.com
          </p>
        </div>
      </div>

      <div className="w-[79.95vw] relative h-[22.97vw] mb-[27vw] overflow-hidden ml-[9.75vw] rounded-[1.64vw] mt-[4.17vw]">
        <div className="absolute bg-black opacity-60 w-[79.95vw] h-[22.97vw] z-20" />
        <img
          src="/contact/contact.png"
          className="absolute translate-y-[-13.5vw] z-10"
        />
        <p className="w-[24.85vw] z-30 h-[2.9vw] ml-[27.55vw] absolute text-white font-semibold text-[2.76vw] leading-[3.29vw] mt-[3.93vw]">
          Send A Message
        </p>
      </div>

      <div className="w-[73.5vw] absolute top-[70vw] h-[28.87vw] bg-white z-40 ml-[13vw] shadow-[0px_4px_50px_0px_#CEEEFF] rounded-[1.31vw]">
        <span className="flex space-x-[0.5vw] w-[29.79vw] h-[2.83vw] mt-[3.03vw] ml-[20.63vw] font-bold text-[2.63vw] leading-[3.29vw]">
          <p className="">Get In Touch</p>
          <p className="text-[#0073B0] ">With Us</p>
        </span>

        <form className="w-[66.26vw] h-[9.14vw] mt-[3.66vw] ml-[3.61vw]">
          <input
            type="text"
            placeholder="Name*"
            className="w-[32.82vw] h-[3.91vw] rounded-[0.52vw] bg-[#F0F0F0]/80 placeholder:w-[3.91vw] placeholder:h-[1.25vw] font-normal text-[0.98vw] placeholder:pl-[1.48vw] text-[#545454]"
          />
          <input
            type="text"
            placeholder="Email*"
            className="w-[31.84vw] h-[3.91vw] rounded-[0.52vw] bg-[#F3F3F3]/80 ml-[1.39vw] placeholder:w-[4.46vw] placeholder:h-[1.25vw] placeholder:font-normal text-[0.98vw] text-[#545454] placeholder:pl-[1.48vw]"
          />
          <input
            type="text"
            placeholder="Address*"
            className="w-[32.82vw] h-[3.91vw] mt-[1.32vw] rounded-[0.52vw] bg-[#F3F3F3]/80 placeholder:w-[6.49vw] placeholder:h-[1.25vw] placeholder:font-normal text-[0.98vw] text-[#545454] placeholder:pl-[1.48vw]"
          />
          <input
            type="text"
            placeholder="Phone Number*"
            className="w-[31.84vw] h-[3.91vw] mt-[1.32vw] rounded-[0.52vw] bg-[#F5F5F5]/80 ml-[1.39vw] placeholder:w-[9.21vw] placeholder:h-[1.25vw] placeholder:font-normal text-[0.98vw] text-[#545454] placeholder:pl-[1.48vw]"
          />
        </form>

        <button className="w-[11.67vw] h-[3.86vw] mt-[2.74vw] ml-[30.91vw] bg-[#0073B0] rounded-[2.07vw]">
          <p className="w-[6.13vw] h-[1.64vw] mx-auto font-bold text-[1.18vw] leading-[1.66vw] text-white">
            Subscribe
          </p>
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default page;
