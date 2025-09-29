"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "./Header";

const services = [
  "Mobile App Development",
  "Software Development",
  "Web Development",
  "E-commerce Development",
  "Web Designing (UI/UX)",
  "Blockchain Technology",
  "Digital Marketing",
  "SEO",
  "Advertising",
  "Game Development",
  "Testing Services",
  "Low Code/No Code",
  "Web3",
  "Metaverse Development",
  "Cloud Computing Services",
  "Big Data & BI",
  "AR & VR Development",
  "IoT Development",
  "Artificial Intelligence",
  "Business Services",
  "Writing Services",
  "Translation Services",
  "IT Services",
  "BPO Services",
  "Admin Services",
  "Law Firms",
  "Engineering Services",
  "Animation & Multimedia",
  "Implementation Services",
  "DevOps",
  "Bot Development",
  "Robotic Process Automation",
  "Web Hosting",
  "Progressive Web App",
  "Supply Chain & Logistics",
  "Real Estate",
];

const popularCategories = [
  "Mobile App Development",
  "Web Development",
  "Software Development",
  "E-commerce Development",
  "Digital Marketing",
  "Web Designing (UI/UX)",
  "IT Services",
];

type Props = {};

function Top({}: Props) {
  const [query, setQuery] = useState<string>("");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredServices = query
    ? services.filter((service) =>
        service.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setShowDropdown(true);
  };

  const onSelect = (service: string) => {
    setQuery(service);
    setShowDropdown(false);
  };

  const isValidQuery = services.some(
    (service) => service.toLowerCase() === query.trim().toLowerCase()
  );

  const onSearch = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isValidQuery) {
      const encodedQuery = encodeURIComponent(query.trim());
      router.push(`/${encodedQuery}`);
    }
  };

  return (
    <div>
      <Header main={true} />
      <div className="h-[39.6vw] relative bg-[#F4F5FF]">
        <img
          src="/main/first/star1.svg"
          className="absolute w-[2.83vw] h-[2.83vw] top-[vw] ml-[29.13vw]"
        />

        <img
          src="/main/first/star2.svg"
          className="absolute w-[2.42vw] h-[2.42vw] ml-[54.38vw] top-[1.51vw]"
        />

        <img
          src="/main/first/star3.svg"
          className="absolute w-[2.93vw] h-[2.93vw] ml-[48.58vw] top-[19.7vw]"
        />
        <div className="flex">
          <div className="mt-[3.49vw]">
            <h2 className="w-[13.77vw] h-[2.37vw] text-[#0073B0] italic font-bold text-[1.97vw] leading-[2.37vw] ml-[9.82vw]">
              Reviews and
            </h2>

            <h1 className="w-[44.69vw] h-[9.49vw] ml-[9.7vw] text-[3.88vw] leading-[4.74vw] mt-[0.59vw] font-extrabold text-[#16171C]">
              Ratings of Top Service Companies
            </h1>

            <p className="w-[36.38vw] h-[6.13vw] text-[1.12vw] leading-[2.01vw] font-light mt-[1.7vw] text-[#21213E] ml-[9.82vw]">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since{" "}
            </p>

            <div
              ref={wrapperRef}
              className="relative w-[40.01vw] h-[4.68vw] ml-[9.82vw] bg-white rounded-[6.59vw] mt-[2.9vw]"
            >
              <input
                type="text"
                placeholder="What are you looking for"
                className="w-full h-[4.68vw] pl-[2.24vw] pr-[12vw] text-[0.98vw] rounded-[6.59vw] focus:outline-none"
                value={query}
                onChange={onInputChange}
                onFocus={() => setShowDropdown(true)}
                aria-autocomplete="list"
                aria-controls="services-list"
                aria-expanded={showDropdown}
                aria-haspopup="listbox"
              />
              <button
                className={`absolute right-[0.8vw] top-[0.4vw] w-[9.95vw] h-[3.88vw] bg-[#0073B0] rounded-[6.59vw] ${isValidQuery ? `cursor-pointer` : `cursor-not-allowed`}`}
                onClick={onSearch}
                disabled={!isValidQuery}
                aria-label="Search"
              >
                <p className="text-white font-semibold text-[1.18vw] leading-[1.66vw]">
                  Search
                </p>
              </button>

              {showDropdown && (
                <div
                  id="services-list"
                  role="listbox"
                  className="absolute z-30 w-full max-h-[50vw] overflow-y-auto bg-white border border-gray-300 rounded-md mt-[0.2vw] shadow-lg text-[0.9vw]"
                >
                  {query === "" ? (
                    <div className="p-[1vw]">
                      <p className="font-semibold mb-[0.5vw]">
                        Popular Categories
                      </p>
                      <ul>
                        {popularCategories.map((item) => (
                          <li
                            key={item}
                            role="option"
                            tabIndex={-1}
                            className="px-[0.8vw] py-[0.5vw] cursor-pointer hover:bg-[#F0F4FF]"
                            onClick={() => onSelect(item)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ")
                                onSelect(item);
                            }}
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : filteredServices.length > 0 ? (
                    <ul>
                      {filteredServices.map((service) => (
                        <li
                          key={service}
                          role="option"
                          tabIndex={-1}
                          className="px-[0.8vw] py-[0.5vw] cursor-pointer hover:bg-[#F0F4FF]"
                          onClick={() => onSelect(service)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ")
                              onSelect(service);
                          }}
                        >
                          {service}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="p-[1vw] text-center text-gray-500">
                      No results found
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="absolute w-[31.32vw] h-[31.32vw] rounded-full ml-[55.99vw] bg-[#0073B0] top-[6.09vw]" />

          <img
            src="/main/top/woman.png"
            className="absolute top-[-3.5vw] w-[42.87vw] h-[43vw] ml-[57vw]"
          />
          <div className="absolute top-[4.68vw] ml-[80.64vw] w-[11.18vw] h-[9.79vw] space-y-[0.5vw] rounded-[1.1vw] p-[1.1vw] bg-[#FFFFFF]/60 backdrop-blur-[0.69vw] shadow-[0px_0.32vw_0.65vw_0px_#33303040]">
            <img
              src="/main/top/briefcase.svg"
              className="w-[2.91vw] h-[2.91vw] mx-auto"
            />

            <p className="w-[4.35vw] h-[1.77vw] font-semibold text-[1.66vw] mx-auto leading-[1.73vw] text-[#4F4F4F] ">
              10.5K
            </p>

            <p className="w-[8.96vw] h-[1.77vw] mx-auto font-medium text-[1.1vw] leading-[1.73vw] text-[#333333]">
              Top Companies
            </p>
          </div>

          <div className="absolute ml-[55.2vw] top-[23.66vw] w-[10.32vw] h-[9.17vw] rounded-[1.1vw] p-[1.1vw] bg-[#FFFFFF]/60 backdrop-blur-[0.69vw] shadow-[0px_0.32vw_0.65vw_0px_#33303040]">
            <img
              src="/main/top/flash.svg"
              className="w-[2.91vw] h-[2.91vw] mx-auto"
            />

            <p className="w-[8.1vw] h-[3.49vw] text-[1.1vw] mx-auto font-medium mt-[0.5vw] text-center leading-[1.73vw] text-[#333333] ">
              It only takes a few seconds
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Top;
