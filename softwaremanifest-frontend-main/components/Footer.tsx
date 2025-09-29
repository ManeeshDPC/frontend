import React from "react";

type Props = {
  bell?: boolean;
};

const Footer = (props: Props) => {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute w-[16.67vw] h-[16.67vw] bg-[#0073B0] opacity-30 blur-[20.04vw] rounded-full ml-[-1.12vw] top-[20vw]" />
      <img
        src="/main/fourth/dotted.svg"
        className="absolute w-[9.36vw] h-[2.63vw] top-[38vw] ml-[90.83vw]"
      />
      <img
        src="/main/fourth/b-dotted.svg"
        className="w-[7.89vw] h-[8.98vw] absolute ml-[85.43vw] top-[2.5vw]"
      />

      <div className="w-[79.63vw] relative flex h-[15.02vw] rounded-[1.97vw] ml-[9.75vw] mt-[5.27vw] bg-[#0073B0]">
        {props.bell ? (
          <img
            src="/main/fourth/bell.svg"
            className="w-[13.23vw] h-[14.62vw] absolute top-[-4vw] ml-[30vw]"
          />
        ) : (
          ""
        )}

        <img
          src="/footer-spiral.svg"
          className="absolute w-[44.02vw] h-[52.66vw] top-[-23vw] scale-y-115 scale-x-115 ml-[41vw]"
        />
        <p className="w-[23.13vw] h-[6.85vw] text-white font-semibold text-[2.85vw] leading-[3.42vw] ml-[3.92vw] pt-[4.08vw]">
          Got A Question? Ask Away
        </p>

        <form className="w-[38.87vw] z-10 flex h-[5.07vw] rounded-[3.46vw] ml-[11.22vw] bg-white mt-[5vw]">
          <input
            type="text"
            placeholder="Enter your email address here..."
            className="w-[21.29vw] h-[1.91vw] font-light text-[1.38vw] leading-[1.94vw] ml-[1.66vw] text-[#828282] mt-[1.5vw]"
          />

          <div className=" border-[0.2vw] h-[3.2vw] border-[#E0E0E0] bg-[#E0E0E0] mt-[0.8vw] ml-[1.5vw]" />

          <button className="w-[9.82vw] h-[4.08vw] rounded-[2.07vw] bg-[#0073B0] mt-[0.5vw] ml-[3.8vw]">
            <p className="w-[6.39vw] h-[1.91vw] font-bold text-[1.38vw] leading-[1.94vw] text-white mx-auto">
              Subscribe
            </p>
          </button>
        </form>
      </div>

      <div className="mt-[3.29vw] flex ml-[9.82vw]">
        <div>
          <img src="/logo.svg" className="w-[14.1vw] h-[3.36vw]" />

          <p className="w-[27.02vw] mt-[1.45vw] h-[5.33vw] font-light text-[1.05vw] leading-[1.76vw] text-[#545454]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's
          </p>

          <span className="flex space-x-[1vw]">
            <div className="w-[3.29vw] relative h-[3.29vw] rounded-full bg-[#0073B0]">
              <img
                src="/main/fourth/facebook.svg"
                className="absolute w-[0.65vw] h-[1.31vw] ml-[1.3vw] top-[0.8vw]"
              />
            </div>
            <div className="w-[3.29vw] relative h-[3.29vw] rounded-full bg-[#0073B0]">
              <img
                src="/main/fourth/twitter.svg"
                className="w-[1.31vw] h-[1.05vw] absolute ml-[1.1vw] top-[1.1vw]"
              />
            </div>
            <div className="w-[3.29vw] relative h-[3.29vw] rounded-full bg-[#0073B0]">
              <img
                src="/main/fourth/youtube.svg"
                className="w-[1.45vw] h-[1.01vw] absolute ml-[0.9vw] top-[1.1vw]"
              />
            </div>
            <div className="w-[3.29vw] relative h-[3.29vw] rounded-full bg-[#0073B0]">
              <img
                src="/main/fourth/linkedin.svg"
                className="w-[1.25vw] h-[1.25vw] absolute ml-[1.1vw] top-[0.9vw]"
              />
            </div>
          </span>
        </div>

        <div className="ml-[5.53vw]">
          <p className="w-[9.36vw] h-[2.17vw] font-semibold text-[1.31vw] leading-[2.2vw] text-[#19213D]">
            FOR REVIEWER
          </p>

          <ul className="w-[12.32vw] h-[17.99vw] mt-[2vw] font-light text-[1.05vw] leading-[2.54vw] text-[#545454]">
            <li>Research Methodology</li>
            <li>Write a Review</li>
            <li>Find Services</li>
            <li>Find Softwares</li>
            <li>Research</li>
            <li>Blogs</li>
          </ul>
        </div>

        <div className="ml-[8.04vw]">
          <p className="w-[9.16vw] h-[2.17vw] font-semibold text-[1.31vw] leading-[2.2vw] text-[#19213D]">
            FOR BUSINESS
          </p>

          <ul className="w-[8.5vw] h-[12.85vw] mt-[2vw] font-light text-[1.05vw] leading-[2.54vw] text-[#545454]">
            <li>Why Get Listed?</li>
            <li>Pricing</li>
            <li>Media Kit</li>
            <li>Get Listed</li>
            <li>Vender Login</li>
          </ul>
        </div>

        <div className="ml-[9.22vw]">
          <p className="w-[5.99vw] h-[2.17vw] font-semibold text-[1.31vw] leading-[2.2vw] text-[#19213D]">
            ADDRESS
          </p>

          <ul className="w-[7.3vw] h-[10.28vw] mt-[2vw] font-light text-[1.05vw] leading-[2.54vw] text-[#545454]">
            <li>Help Center</li>
            <li>Glossary</li>
            <li>Privacy Policy</li>
            <li>FAQs</li>
          </ul>
        </div>
      </div>

      <div className="h-[2.96vw] bg-[#0073B0]">
        <p className="w-[21.35vw] h-[1.51vw] ml-[38.82vw] font-normal text-[0.92vw] leading-[1.54vw] pt-[0.9vw] text-white">
          © Copyright 2022 By lorem All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
