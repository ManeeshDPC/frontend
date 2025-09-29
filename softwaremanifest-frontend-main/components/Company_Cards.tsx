import Link from "next/link";
import React from "react";

type Props = {
  title: string;
  employees_min: number;
  employees_max: number;
  rating: number;
  location: string;
  info: string;
  date_founded: string;
  pricing_min: number;
  pricing_max: number;
  review_count: number;
  services: string;
  logo: string;
  link: string;
};

const Company_Cards = (props: Props) => {
  return (
    <div className="w-[79.43vw] h-[22.14vw] bg-white border border-[#E8E8F6] ml-[9.69vw] mb-[0.79vw] flex">
      <div>
        <div className="flex">
          <div
            className={`w-[5.93vw] h-[5.53vw] rounded-[0.65vw] ml-[1.45vw] mt-[1.51vw]`}
          >
            <img src={props.logo} alt="logo"/>
          </div>

          <div>
            <p className="w-[18.25vw] mt-[1.38vw] h-[1.84vw] font-medium text-[1.1vw] leading-[1.84vw] text-black ml-[1.31vw]">
              {props.title}
            </p>
            <p className="w-[17.93vw] h-[1.58vw] font-light text-[0.92vw] leading-[1.29vw] text-[#445359] ml-[1.31vw]">
              Top Mobile App Development Firm
            </p>

            <span className="flex">
              <img
                src="/stars1.png"
                className="w-[6.19vw] h-[1.25vw] ml-[1.21vw]"
              />
              <p className="w-[7.25vw] h-[1.58vw] font-normal text-[0.85vw] ml-[0.4vw] mt-[0.1vw] leading-[1.19vw] text-[#0073B0]">
                {props.rating}
                ({props.review_count})
              </p>
            </span>
          </div>
        </div>

        <div className="w-[27.94vw] h-[0.06vw] bg-[#CCD8DE] opacity-60 ml-[1vw] mt-[1.64vw]" />

        <span className="mt-[1.38vw] flex">
          <div className="flex">
            <div className="w-[1.97vw] ml-[1.45vw] h-[1.97vw] bg-[#0073B0] rounded-full">
              <p className="w-[0.65vw] h-[1.71vw] mt-[0.15vw] font-semibold text-[0.92vw] leading-[1.71vw] text-white mx-auto">
                $
              </p>
            </div>
            <p className="w-[7vw] h-[1.71vw] font-light text-[0.92vw] leading-[1.71vw] text-[#212E35] ml-[0.98vw]">
              ${props.pricing_min} - ${props.pricing_max}/hr
            </p>
          </div>

          <span className="flex">
            <img
              src="/company-list/verify.svg"
              className="w-[1.31vw] h-[1.31vw] ml-[9.09vw]"
            />
            <p className="w-[4.08vw] h-[1.45vw] text-[1.05vw] leading-[1.47vw] ml-[0.72vw] text-[#0073B0] font-medium">
              Verified
            </p>
          </span>
        </span>

        <span className="mt-[0.9vw] flex">
          <div className="w-[1.97vw] ml-[1.45vw] h-[1.97vw] bg-[#0073B0] rounded-full">
            <img
              src="/company-list/people.svg"
              className="w-[1.05vw] mt-[0.4vw] h-[1.05vw] mx-auto"
            />
          </div>
          <p className="w-[5.6vw] h-[1.71vw] font-light text-[0.92vw] leading-[1.71vw] text-[#212E35] ml-[0.98vw]">
            {props.employees_min} - {props.employees_max}
          </p>
        </span>

        <span className="mt-[0.9vw] flex">
          <div className="w-[1.97vw] ml-[1.45vw] h-[1.97vw] bg-[#0073B0] rounded-full">
            <img
              src="/company-list/calendar.svg"
              className="w-[0.85vw] mt-[0.5vw] h-[0.85vw] mx-auto"
            />
          </div>
          <p className="w-[1.97vw] h-[1.71vw] font-light text-[0.92vw] leading-[1.71vw] text-[#212E35] ml-[0.98vw]">
            {props.date_founded}
          </p>
        </span>

        <span className="mt-[0.9vw] flex">
          <div className="w-[1.97vw] ml-[1.45vw] h-[1.97vw] bg-[#0073B0] rounded-full">
            <img
              src="/company-list/location.svg"
              className="w-[1.12vw] mt-[0.4vw] h-[1.12vw] mx-auto"
            />
          </div>
          <p className="w-[8.76vw] h-[1.71vw] font-light text-[0.92vw] leading-[1.71vw] text-[#212E35] ml-[0.98vw]">
            {}
          </p>
        </span>
      </div>

      <div className="w-[0.06vw] h-[22.14vw] opacity-80 bg-[#CCD8DE]" />

      <div className="ml-[1.77vw]">
        <p className="w-[46.2vw] mt-[1.51vw] line-clamp-3 font-light h-[5.53vw] text-[0.92vw] leading-[1.71vw] text-[#5D657B]">
          {props.info}
        </p>

        <div className="w-[45.15vw] h-[6.13vw] rounded-[0.65vw] bg-[#E4F6FF] flex mt-[0.98vw]">
          <div className="w-[3.49vw] h-[3.49vw] rounded-[19.77vw] relative top-[1.31vw] ml-[1.38vw] overflow-hidden"></div>
          <span className="ml-[1.18vw]">
            <p className="w-[36.84vw] h-[1.45vw] font-light text-[0.92vw] mt-[1.18vw] leading-[1.71vw] text-black">
              “We communicated online, but all our meetings were very
              informative, driven D...”
            </p>
            <p className="w-[13.64vw] h-[1.45vw] italic font-normal text-[0.92vw] leading-[1.71vw] text-[#0073B0]">
              Andrew Thompson, Manager
            </p>
          </span>
        </div>

        <div className="flex">
          <button className="w-[12.65vw] h-[3.16vw] rounded-[6.59vw] bg-[#0073B0] ml-[1.18vw] mt-[2.17vw]">
            <span className="flex">
              <Link href={props.link} target="blank" className="w-[6.98vw] h-[1.97vw] font-semibold text-[1.05vw] leading-[1.96vw] text-white ml-[2.17vw]">
                Visit Website
              </Link>
              <img
                src="/company-list/arrow.svg"
                className="w-[0.79vw] h-[0.69vw] ml-[0.3vw] mt-[0.5vw]"
              />
            </span>
          </button>

          <img
            src="/company-list/phone.svg"
            className="w-[1.25vw] h-[1vw] mt-[3.2vw] ml-[11.93vw]"
          />
          <p className="w-[4.35vw] h-[1.97vw] font-medium text-[1.05vw] leading-[1.96vw] text-[#0073B0] mt-[2.76vw] ml-[0.85vw]">
            Contact
          </p>

          <div className="h-[1.45vw] w-[0.06vw] mt-[3.09vw] ml-[3.03vw] bg-[#0073B0]" />

          <img
            src="/company-list/view.svg"
            className="w-[1.31vw] h-[1.31vw] mt-[3.1vw] ml-[2.76vw]"
          />
          <Link href={`/company-page/${encodeURIComponent(props.title)}`} className="w-[6.13vw] h-[1.97vw] ml-[0.79vw] mt-[2.76vw] text-[1.05vw] leading-[1.96vw] text-[#0073B0]">
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Company_Cards;
