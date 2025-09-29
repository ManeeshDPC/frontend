import React from "react";
import Hire from "../../../components/Hire";
import Header from "../../../components/Header";
import Company_Cards from "../../../components/Company_Cards";
import Footer from "../../../components/Footer";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ service: string }>;
}

interface Company {
  id: number;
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
}

export default async function Page({ params }: PageProps) {
  const awaitedParams = await params;
  const { service } = awaitedParams;
  const decodedService = decodeURIComponent(service);

  const res = await fetch(
    `http://localhost:3001/api/companies?service=${encodeURIComponent(
      decodedService
    )}`,
    {
      cache: "no-store",
    }
  );
  const companies: Company[] = await res.json();
  if (!companies || companies.length === 0) {
    notFound();
  }

  return (
    <div className="bg-[#F4F5FF] relative overflow-hidden">
      <Header />
      <Hire />

      <div className="absolute w-[10.08vw] h-[10.08vw] border-[1.31vw] rounded-full opacity-20 ml-[-5vw] top-[207vw] border-[#1088C8]" />
      <div className="w-[79.82vw] h-[7.91vw] flex bg-[#0073B0] ml-[9.55vw] mt-[3.16vw]">
        <span className="ml-[2.1vw] mt-[1.18vw]">
          <p className="w-[2.9vw] h-[1.12vw] font-normal text-[0.85vw] leading-[1.19vw] text-white">
            Sort By
          </p>
          <div className="w-[12.98vw] h-[3.16vw] bg-white mt-[0.5vw]">
            <p className="w-[5.27vw] h-[1.38vw] font-light text-[0.98vw] leading-[1.38vw] ml-[1.31vw] pt-[0.85vw] text-black">
              Sponsored
            </p>
          </div>
        </span>

        <span className="mt-[1.18vw] ml-[1.05vw]">
          <p className="w-[5vw] h-[1.12vw] font-normal text-[0.85vw] leading-[1.19vw] text-white">
            Hourly Rate
          </p>
          <div className="w-[12.98vw] h-[3.16vw] bg-white mt-[0.5vw]">
            <p className="w-[3.03vw] h-[1.38vw] font-light text-[0.98vw] leading-[1.38vw] ml-[1.31vw] pt-[0.85vw] text-black">
              Select
            </p>
          </div>
        </span>

        <span className="mt-[1.18vw] ml-[1.05vw]">
          <p className="w-[4.87vw] h-[1.12vw] font-normal text-[0.85vw] leading-[1.19vw] text-white">
            Employees
          </p>
          <div className="w-[12.98vw] h-[3.16vw] bg-white mt-[0.5vw]">
            <p className="w-[3.03vw] h-[1.38vw] font-light text-[0.98vw] leading-[1.38vw] ml-[1.31vw] pt-[0.85vw] text-black">
              Select
            </p>
          </div>
        </span>

        <span className="mt-[1.18vw] ml-[1.05vw]">
          <p className="w-[4.87vw] h-[1.12vw] font-normal text-[0.85vw] leading-[1.19vw] text-white">
            Location
          </p>
          <div className="w-[12.98vw] h-[3.16vw] bg-white mt-[0.5vw]">
            <p className="w-[3.03vw] h-[1.38vw] font-light text-[0.98vw] leading-[1.38vw] ml-[1.31vw] pt-[0.85vw] text-black">
              Select
            </p>
          </div>
        </span>

        <button className="w-[8.96vw] h-[2.7vw] rounded-[6.59vw] border border-white mt-[3.16vw] ml-[3.23vw]">
          <p className="w-[6.78vw] h-[2.37vw] text-white font-medium text-[0.85vw] leading-[1.66vw] mx-auto pt-[0.4vw]">
            Advanced Filter
          </p>
        </button>

        <button className="w-[7.71vw] h-[2.7vw] bg-white rounded-[6.59vw] ml-[0.92vw] mt-[3.16vw]">
          <p className="w-[3.23vw] h-[1.45vw] font-semibold text-[1.05vw] leading-[1.47vw] uppercase text-[#0073B0] mx-auto">
            Apply
          </p>
        </button>
      </div>

      <h1 className="w-[42.25vw] h-[3.23vw] font-medium text-[1.31vw] leading-[1.84vw] text-black mt-[2.5vw] ml-[9.69vw]">
        List of the Top {decodedService}
      </h1>

      {companies.map((company) => (
        <Company_Cards
          key={company.id}
          title={company.title}
          employees_min={Number(company.employees_min)}
          employees_max={Number(company.employees_max)}
          rating={company.rating}
          location={company.location}
          info={company.info}
          date_founded={company.date_founded}
          pricing_min={Number(company.pricing_min)}
          pricing_max={Number(company.pricing_max)}
          review_count={company.review_count}
          services={company.services}
          logo={company.logo}
          link={company.link}
        />
      ))}
      <Footer />
    </div>
  );
}
