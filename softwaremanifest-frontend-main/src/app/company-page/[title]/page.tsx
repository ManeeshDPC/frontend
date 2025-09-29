"use client";
import React, { useState, useEffect, use } from "react";
import Header from "../../../../components/Header";
import Company_Page_Cards from "../../../../components/Company_Page_Cards";
import Hire from "../../../../components/Hire";
import { notFound } from "next/navigation";
import useUserStore from "../../../../store/userStore"; // Adjust path as needed

interface PageProps {
  params: Promise<{ title: string }>;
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

interface Review {
  id: number;
  rating: number;
  review_text: string;
  created_at: string;
  full_name: string;
  profile_picture?: string;
}

const page = ({ params }: PageProps) => {
  const resolvedParams = use(params);
  const user = useUserStore((state) => state.user);
  const [company, setCompany] = useState<Company | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const decodedTitle = decodeURIComponent(resolvedParams.title);
        console.log("Fetching company with title:", decodedTitle);

        const res = await fetch(
          `http://localhost:3001/api/company?title=${encodeURIComponent(
            decodedTitle
          )}`,
          {
            cache: "no-store",
          }
        );

        if (!res.ok) {
          notFound();
          return;
        }

        const companyData: Company = await res.json();
        if (!companyData) {
          notFound();
          return;
        }

        setCompany(companyData);

        // Fetch reviews for this company
        const reviewRes = await fetch(
          `http://localhost:3001/api/review/company/${companyData.id}`
        );
        if (reviewRes.ok) {
          const reviewData = await reviewRes.json();
          console.log("Review data:", reviewData); // Add this line to debug
          setReviews(reviewData);
        }
      } catch (err) {
        console.error("Error fetching company:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [resolvedParams.title]);

  const handleAddReviewClick = () => {
    if (!user) {
      alert("Please sign in to add a review.");
      return;
    }
    setShowReviewForm(true);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !company) {
      alert("Please sign in to add a review.");
      return;
    }
    if (!reviewText.trim()) {
      alert("Please write a review.");
      return;
    }

    try {
      await fetch("http://localhost:3001/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          companyId: company.id,
          userId: user.id,
          rating,
          reviewText,
        }),
      });

      setShowReviewForm(false);
      setReviewText("");
      setRating(5);

      // Refresh reviews
      const res = await fetch(
        `http://localhost:3001/api/review/company/${company.id}`
      );
      if (res.ok) {
        const data = await res.json();
        setReviews(data);
      }
    } catch (err) {
      console.error("Failed to submit review:", err);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#F8F8FF] min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!company) {
    return (
      <div className="bg-[#F8F8FF] min-h-screen flex items-center justify-center">
        Company not found
      </div>
    );
  }

  return (
    <div className="bg-[#F8F8FF]">
      <Header />

      <div className="flex pt-[3vw]">
        <div className="w-[19.38vw] h-[25.51vw] rounded-[0.65vw] ml-[9.55vw] bg-[#FFFFFF] shadow-[0px_4px_19px_0px_#DEDEDE40]">
          <span className="flex mt-[1.71vw]">
            <img
              src="/company-page/house.svg"
              className="w-[1.45vw] h-[1.45vw] ml-[1.51vw]"
            />
            <p className="w-[4.61vw] h-[1.45vw] ml-[0.92vw] font-light text-[1.05vw] leading-[1.47vw] text-[#2F383D]">
              About us
            </p>
          </span>

          <div className="w-[17.93vw] flex h-[3.36vw] rounded-[0.65vw] bg-[#0073B0] ml-[0.59vw] mt-[1.58vw]">
            <img
              src="/company-page/star2.svg"
              className="w-[1.38vw] h-[1.38vw] ml-[0.98vw] mt-[0.92vw]"
            />
            <p className="w-[10.54vw] h-[1.45vw] font-light text-[1.05vw] text-white leading-[1.47vw] ml-[0.92vw] mt-[0.92vw] ">
              Client Reviews ({reviews.length})
            </p>
          </div>

          <span className="flex mt-[1.58vw]">
            <img
              src="/company-page/briefcase.svg"
              className="w-[1.12vw] h-[1.12vw] ml-[1.77vw]"
            />
            <p className="w-[6.26vw] h-[1.45vw] font-light text-[1.05vw] leading-[1.47vw] ml-[0.92vw] text-[#2F383D]">
              Projects (18)
            </p>
          </span>

          <span className="flex mt-[2.57vw]">
            <img
              src="/company-page/processor.svg"
              className="w-[1.38vw] h-[1.38vw] ml-[1.71vw]"
            />
            <p className="w-[4.35vw] h-[1.45vw] font-light text-[1.05vw] leading-[1.47vw] ml-[0.72vw] text-[#2F383D]">
              Services
            </p>
          </span>

          <span className="flex mt-[2.5vw]">
            <img
              src="/company-page/gallery.svg"
              className="w-[1.25vw] h-[1.25vw] ml-[1.71vw]"
            />
            <p className="w-[3.69vw] h-[1.45vw] font-light text-[1.05vw] leading-[1.47vw] ml-[0.72vw] text-[#2F383D]">
              Gallery
            </p>
          </span>

          <span className="flex mt-[2.63vw]">
            <img
              src="/company-page/pie.svg"
              className="w-[1.18vw] h-[1.18vw] ml-[1.67vw] "
            />
            <p className="w-[10.94vw] h-[1.45vw] font-light text-[1.05vw] leading-[1.47vw] ml-[0.65vw] text-[#2F383D]">
              Competitive Analysis
            </p>
          </span>
        </div>

        <div className="w-[58.4vw] rounded-[0.65vw] ml-[2.17vw] bg-[#FFFFFF] shadow-[0_4px_19px_#dedede40]">
          <div className="flex">
            <div className="w-[5.8vw] h-[5.8vw] rounded-[0.65vw] bg-[#E7F3FF] ml-[2.43vw] mt-[1.84vw] overflow-hidden">
              <img
                src={company.logo}
                className="w-[5vw] h-[5.2vw] scale-y-160 scale-x-150 translate-y-[0.7vw] ml-[0.4vw]"
              />
            </div>

            <div className="w-[16.47vw] h-[5.86vw] ml-[2.17vw] mt-[1.77vw]">
              <p className="w-[19.47vw] h-[2.1vw] font-semibold text-[1.2vw] leading-[2.12vw] text-black">
                {company.title}
              </p>
              <p className="w-[10.74vw] mt-[0.4vw] h-[1.31vw] font-normal text-[0.92vw] leading-[1.29vw] text-[#5C6C75]">
                Jaipur, Rajasthan, India
              </p>
              <span className="flex mt-[0.5vw]">
                <span className="w-[5vw] flex h-[1.18vw] font-normal text-[0.85vw] leading-[1.19vw]">
                  <p>
                    {Number(company.rating)} / {company.review_count}
                  </p>
                  <p className="ml-[0.2vw] text-[#5C6C75]"> (258)</p>
                </span>
                <img
                  src="/main/third/stars.svg"
                  className="w-[5.72vw] h-[0.94vw] ml-[0.5vw]"
                />
              </span>
            </div>

            <div className="w-[9.22vw] h-[2.37vw] rounded-[0.39vw] border border-[#C9EDFF] bg-[#E1F5FF] ml-[6.7vw] mt-[1.71vw]">
              <p className="w-[6.52vw] h-[1.38vw] font-light text-[0.98vw] leading-[1.38vw] mx-auto pt-[0.3vw] text-[#323D42]">
                E-commerce
              </p>
            </div>

            <div className="w-[11.66vw] h-[2.37vw] rounded-[0.39vw] border border-[#C9EDFF] bg-[#E1F5FF] ml-[0.98vw] mt-[1.71vw]">
              <p className="w-[8.96vw] h-[1.38vw] font-light text-[0.98vw] leading-[1.38vw] mx-auto pt-[0.3vw] text-[#323D42]">
                10 Year Experience
              </p>
            </div>
          </div>

          <p className="w-[6.59vw] h-[2.04vw] font-semibold text-[1.45vw] leading-[2.03vw] ml-[2.43vw] mt-[1.71vw]">
            About us
          </p>
          <p className="w-[53.72vw] font-light text-[0.85vw] leading-[1.45vw] ml-[2.43vw] mt-[0.5vw] text-[#435057]">
            {company.info}
          </p>

          <button className="w-[9.95vw] h-[2.96vw] rounded-[2.07vw] bg-[#0073B0] ml-[2.43vw] mt-[0.6vw]">
            <p className="w-[6.06vw] h-[1.64vw] font-semibold text-[1.18vw] leading-[0.16vw] text-white mx-auto mt-[1.3vw]">
              Get Quote
            </p>
          </button>

          <div className="w-[53.19vw] h-[0.06vw] bg-[#E6E6E6] ml-[2.63vw] mt-[2.37vw]" />

          <div className="flex mt-[1.45vw] mb-[1vw]">
            <span className="ml-[2.63vw] w-[7.64vw] h-[3.16vw]">
              <p className="w-[5.4vw] h-[1.38vw] font-normal text-[0.98vw] leading-[1.38vw] text-[#72858E]">
                Hourly rate
              </p>
              <p className="w-[7.64vw] h-[1.45vw] font-medium text-[1.05vw] leading-[1.47vw] text-[#0073B0]">
                {Number(company.pricing_min)}$ - {Number(company.pricing_max)}$
              </p>
            </span>

            <span className="w-[6.32vw] h-[3.16vw] ml-[5.2vw]">
              <p className="w-[6.32vw] h-[1.38vw] font-normal text-[0.98vw] leading-[1.38vw] text-[#72858E]">
                No of project
              </p>
              <p className="w-[6.32vw] h-[1.45vw] font-medium text-[1.05vw] leading-[1.47vw] text-[#0073B0]">
                100 Projects
              </p>
            </span>

            <span className="w-[8.3vw] h-[3.16vw] ml-[5.2vw]">
              <p className="w-[7.77vw] h-[1.38vw] font-normal text-[0.98vw] leading-[1.38vw] text-[#72858E]">
                No of employee
              </p>
              <p className="w-[8.3vw] h-[1.45vw] font-medium text-[1.05vw] leading-[1.47vw] text-[#0073B0]">
                {company.employees_min} - {company.employees_max}
              </p>
            </span>
          </div>
        </div>
      </div>

      <div className="w-[58.4vw] rounded-[0.65vw] pb-[1vw] ml-[31.11vw] mt-[1vw] bg-white shadow-[0_4px_19px_0_#dedede40]">
        <div className="pt-[2.1vw] flex items-center">
          <p className=" h-[2.1vw] ml-[2.63vw] font-semibold text-[1.51vw] leading-[2.12vw]">
            {company.title} Reviews ({reviews.length})
          </p>
          <button
            className="w-[10.94vw] h-[2.96vw] bg-[#0073B0] rounded-[2.07vw] ml-[12.23vw]"
            onClick={handleAddReviewClick}
          >
            <p className="w-[7.05vw] h-[1.64vw] font-semibold text-[1.18vw] leading-[1.66vw] text-white mx-auto">
              Add Review
            </p>
          </button>
        </div>
      </div>

      {showReviewForm && (
        <div className="w-[58.4vw] rounded-[0.65vw] ml-[31.11vw] mt-[1vw] bg-white shadow-[0_4px_19px_0_#dedede40] p-[2vw]">
          <form onSubmit={handleReviewSubmit}>
            <div className="mb-[1.5vw]">
              <label className="block mb-[0.5vw] font-semibold text-[1.2vw]">
                Rating
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full p-[0.5vw] border rounded text-[1vw]"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Star{r > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-[1.5vw]">
              <label className="block mb-[0.5vw] font-semibold text-[1.2vw]">
                Review
              </label>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={4}
                className="w-full p-[0.5vw] border rounded text-[1vw]"
                placeholder="Write your review here..."
              />
            </div>
            <div className="flex gap-[1vw]">
              <button
                type="submit"
                className="bg-[#0073B0] text-white px-[2vw] py-[0.5vw] rounded text-[1vw]"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="bg-gray-300 px-[2vw] py-[0.5vw] rounded text-[1vw]"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {reviews.length > 0 && (
        <div className="w-[58.4vw] rounded-[0.65vw] ml-[31.11vw] mt-[1vw] bg-white shadow-[0_4px_19px_0_#dedede40] p-[2vw]">
          <h3 className="font-semibold text-[1.51vw] mb-[1.5vw]">
            User Reviews
          </h3>
          {reviews.map((review) => {
            // Build the correct profile picture URL - notice the /profile_pics/ subdirectory
            const profileImageUrl = review.profile_picture
              ? `http://localhost:3001/uploads/profile_pics/${review.profile_picture}`
              : null;

            return (
              <div
                key={review.id}
                className="mb-[2vw] pb-[1.5vw] border-b border-gray-200 last:border-b-0"
              >
                <div className="flex items-start gap-[1vw]">
                  {profileImageUrl ? (
                    <img
                      src={profileImageUrl}
                      alt={review.full_name}
                      className="w-[3vw] h-[3vw] rounded-full object-cover"
                      onError={(e) => {
                        // Hide the image and show initials instead
                        e.currentTarget.style.display = "none";
                        if (e.currentTarget.nextElementSibling) {
                          (
                            e.currentTarget.nextElementSibling as HTMLElement
                          ).style.display = "flex";
                        }
                      }}
                    />
                  ) : null}

                  {/* Fallback: Show initials instead of broken image */}
                  <div
                    className="w-[3vw] h-[3vw] rounded-full bg-gray-300 flex items-center justify-center text-[1vw] font-semibold text-gray-600"
                    style={{ display: profileImageUrl ? "none" : "flex" }}
                  >
                    {review.full_name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")
                      .toUpperCase()
                      .slice(0, 2)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-[1vw] mb-[0.5vw]">
                      <h4 className="font-semibold text-[1.1vw]">
                        {review.full_name}
                      </h4>
                      <span className="text-[0.9vw] text-gray-500">
                        {new Date(review.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-[0.5vw] mb-[0.5vw]">
                      <span className="text-[1vw] font-medium">
                        Rating: {review.rating}/5
                      </span>
                    </div>
                    <p className="text-[1vw] text-gray-700">
                      {review.review_text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="w-[58.4vw] h-[44.89vw] bg-white rounded-[0.65vw] shadow-[0_4px_19px_0_#dedede40] ml-[31.24vw] mt-[1vw]">
        <p className="w-[9.55vw] h-[2.1vw] ml-[2.63vw] pt-[2.1vw] font-semibold text-[1.51vw] leading-[2.12vw]">
          Projects (10)
        </p>
        <p className="w-[23.26vw] h-[2.04vw] font-medium text-[1.45vw] leading-[2.03vw] text-[#222C31] ml-[2.57vw] mt-[2.84vw]">
          SAAS based Enterprise Software
        </p>
        <p className="w-[53.72vw] h-[5.2vw] ml-[2.63vw] font-light text-[0.85vw] leading-[1.45vw] mt-[1vw] text-[#435057]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type,
        </p>

        <div className="flex ml-[2.63vw]">
          <span className="w-[6.06vw] h-[2.76vw]">
            <p className="text-[0.98vw] leading-[1.38vw] text-[#72858E]">
              Project Price
            </p>
            <p className="font-medium text-[1.05vw] leading-[1.47vw] text-[#0073B0]">
              $199,999
            </p>
          </span>

          <span className="w-[8vw] h-[2.76vw] ml-[6vw]">
            <p className=" text-[0.98vw] leading-[1.38vw] font-normal text-[#72858E]">
              Project duration
            </p>
            <p className="w-[5.27vw] text-[1.05vw] leading-[1.47vw] font-medium text-[#0073B0]">
              10 Months
            </p>
          </span>
        </div>

        <div className="w-[52.53vw] h-[22.01vw] overflow-hidden mt-[0.5vw] ml-[2.5vw]">
          <img
            src="/company-page/company3.png"
            className="translate-y-[-7.8vw]"
          />
        </div>

        <p className="w-[5.8vw] h-[1.45vw] font-medium text-[1.05vw] leading-[1.47vw] text-[#0073B0] ml-[26.3vw] mt-[1vw]">
          Show More
        </p>
        <img
          src="/company-page/arrow-down.svg"
          className="w-[1vw] h-[1vw] ml-[28.8vw] mt-[0.5vw]"
        />
      </div>

      <div className="w-[58.4vw] h-[34.21vw] mt-[1vw] ml-[31.24vw] bg-white shadow-[0_4px_19px_0_#dedede40]">
        <p className="w-[9.55vw] h-[2.1vw] ml-[2.63vw] pt-[2.1vw] font-semibold text-[1.51vw] leading-[2.12vw]">
          Projects (10)
        </p>

        <div className="mt-[4.35vw] grid grid-cols-4 gap-y-[1vw] ml-[2.63vw]">
          <Company_Page_Cards
            image="/company-page/cloud.svg"
            imgw="w-[2.04vw]"
            imgh="h-[1.36vw]"
            text="Cloud-Server Management"
            textw="w-[6.78vw]"
            texth="h-[2.76vw]"
            imgp="pt-[1.5vw]"
          />
          <Company_Page_Cards
            image="/company-page/web.svg"
            imgw="w-[2.08vw]"
            imgh="h-[1.66vw]"
            text="Web Development"
            textw="w-[9.16vw]"
            texth="h-[2.76vw]"
            imgp="pt-[1.5vw]"
          />
          <Company_Page_Cards
            image="/company-page/database.svg"
            imgw="w-[1.63vw]"
            imgh="h-[1.63vw]"
            text="Database Development"
            textw="w-[6.72vw]"
            texth="h-[3.16vw]"
            imgp="pt-[1.3vw]"
          />
          <Company_Page_Cards
            image="/company-page/iot.svg"
            imgw="w-[1.97vw]"
            imgh="h-[1.98vw]"
            text="IoT Development"
            textw="w-[8.37vw]"
            texth="h-[2.76vw]"
            imgp="pt-[1.2vw]"
          />
          <Company_Page_Cards
            image="/company-page/mobile.svg"
            imgw="w-[1.49vw]"
            imgh="h-[1.87vw]"
            text="Mobile Development"
            textw="w-[10.21vw]"
            texth="h-[1.38vw]"
            imgp="pt-[1.2vw]"
          />
          <Company_Page_Cards
            image="/company-page/web.svg"
            imgw="w-[2.08vw]"
            imgh="h-[1.66vw]"
            text="CMS Development"
            textw="w-[9.16vw]"
            texth="h-[1.38vw]"
            imgp="pt-[1.5vw]"
          />
          <Company_Page_Cards
            image="/company-page/design.svg"
            imgw="w-[1.82vw]"
            imgh="h-[1.82vw]"
            text="UI/UX Design"
            textw="w-[6.32vw]"
            texth="h-[1.38vw]"
            imgp="pt-[1.2vw]"
          />
          <Company_Page_Cards
            image="/company-page/testing.svg"
            imgw="w-[2.04vw]"
            imgh="h-[2.04vw]"
            text="Testing & QA"
            textw="w-[6.32vw]"
            texth="h-[1.38vw]"
            imgp="pt-[1.2vw]"
          />
        </div>
      </div>

      <div className="w-[58.4vw] h-[18.78vw] rounded-[0.65vw] bg-white ml-[31.24vw] mt-[1vw] shadow-[0px_4px_19px_0px_#DEDEDE40]">
        <p className="w-[5.53vw] h-[2.3vw] ml-[2.57vw] pt-[2.43vw] font-semibold text-[1.51vw] leading-[2.12vw]">
          Gallery
        </p>

        <div className="ml-[2.57vw] mt-[3.69vw] flex">
          <div className="w-[16.94vw] h-[9.82vw] rounded-[0.65vw] overflow-hidden">
            <img src="/company-page/gallery1.png" />
          </div>

          <div className="w-[16.94vw] h-[9.82vw] rounded-[0.65vw] mx-[1vw] overflow-hidden">
            <img src="/company-page/gallery2.png" />
          </div>

          <div className="w-[16.94vw] h-[9.82vw] rounded-[0.65vw] overflow-hidden">
            <img src="/company-page/gallery3.png" />
          </div>
        </div>
      </div>

      <div className="w-[58.4vw] h-[33.55vw] mb-[5.6vw] rounded-[0.65vw] bg-white ml-[31.24vw] mt-[1vw] shadow-[0px_4px_19px_0px_#DEDEDE40]">
        <p className="w-[16.87vw] h-[2.3vw] font-semibold text-[1.51vw] leading-[2.12vw] ml-[2.57vw] pt-[2.04vw]">
          Competitive Analysis
        </p>

        <div className="flex ml-[14.1vw] mt-[2.5vw]">
          <div className="w-[2.76vw] h-[2.7vw] overflow-hidden">
            <img src="/company-page/comp2.png" className="" />
          </div>

          <div className="w-[4.02vw] h-[2.63vw] ml-[7.84vw] overflow-hidden">
            <img src="/company-page/comp1.png" className="" />
          </div>

          <div className="w-[3.09vw] h-[2.63vw] ml-[10.54vw] overflow-hidden">
            <img src="/company-page/comp3.png" />
          </div>

          <div className="w-[3.55vw] h-[1.77vw] ml-[8.89vw] overflow-hidden">
            <img src="/company-page/comp4.png" />
          </div>
        </div>

        <div className="flex mt-[1vw]">
          <ul className="font-normal text-[0.92vw] ml-[2.2vw] space-y-[1.8vw] leading-[1.29vw] text-[#2F4049]">
            <li className="w-[3.69vw] h-[1.31vw]">Reviews</li>
            <li className="w-[3.69vw] h-[1.31vw]">Projects</li>
            <li className="w-[5.27vw] h-[1.31vw]">Hourly Rate</li>
            <li className="w-[4.74vw] h-[1.31vw]">Fix Budget</li>
            <li className="w-[4.61vw] h-[1.31vw]">Team size</li>
            <li className="w-[6.39vw] h-[2.63vw]">Headquarters</li>
            <li className="w-[7.18vw] h-[3.95vw]">Times Recommended</li>
          </ul>

          <ul className="font-normal text-[0.92vw] ml-[2.2vw] text-center space-y-[1.8vw] leading-[1.29vw] text-[#2F4049]">
            <li className="w-[5.4vw] ml-[1.8vw]">
              <span className="flex items-center">
                <p>5.0</p>
                <img
                  src="/company-page/single-star.svg"
                  className="w-[0.83vw] h-[0.79vw] ml-[0.8vw] mr-[0.4vw]"
                />
                <p>(133)</p>
              </span>
            </li>
            <li>18</li>
            <li>$20 - $25</li>
            <li>$5,000 - $10,000</li>
            <li>100+</li>
            <li>Jaipur, Rajasthan</li>
            <li className="mt-[3.5vw]">84</li>
          </ul>

          <ul className="w-[11.93vw] h-[23.13vw] mt-[-1vw] ml-[2.2vw] pt-[1vw] rounded-[0.65vw] bg-[#0073B0] text-white leading-[1.29vw] text-center space-y-[1.8vw] text-[0.92vw]">
            <li className="w-[5.4vw] ml-[3.1vw]">
              <span className="flex items-center">
                <p>5.0</p>
                <img
                  src="/company-page/single-star.svg"
                  className="w-[0.83vw] h-[0.79vw] ml-[0.8vw] mr-[0.4vw] invert brightness-0"
                />
                <p>(133)</p>
              </span>
            </li>
            <li>18</li>
            <li>$20 - $25</li>
            <li>$5,000 - $10,000</li>
            <li>100+</li>
            <li>Jaipur, Rajasthan</li>
            <li className="mt-[3.5vw]">50</li>
          </ul>

          <ul className="font-normal text-[0.92vw] ml-[3.2vw] text-center space-y-[1.8vw] leading-[1.29vw] text-[#2F4049]">
            <li className="w-[5.4vw] ml-[1.8vw]">
              <span className="flex items-center">
                <p>5.0</p>
                <img
                  src="/company-page/single-star.svg"
                  className="w-[0.83vw] h-[0.79vw] ml-[0.8vw] mr-[0.4vw]"
                />
                <p>(133)</p>
              </span>
            </li>
            <li>18</li>
            <li>$20 - $25</li>
            <li>$5,000 - $10,000</li>
            <li>100+</li>
            <li>Jaipur, Rajasthan</li>
            <li className="mt-[3.5vw]">30</li>
          </ul>

          <ul className="font-normal text-[0.92vw] ml-[3.2vw] text-center space-y-[1.8vw] leading-[1.29vw] text-[#2F4049]">
            <li className="w-[5.4vw] ml-[1.8vw]">
              <span className="flex items-center">
                <p>5.0</p>
                <img
                  src="/company-page/single-star.svg"
                  className="w-[0.83vw] h-[0.79vw] ml-[0.8vw] mr-[0.4vw]"
                />
                <p>(133)</p>
              </span>
            </li>
            <li>18</li>
            <li>$20 - $25</li>
            <li>$5,000 - $10,000</li>
            <li>100+</li>
            <li>Jaipur, Rajasthan</li>
            <li className="mt-[3.5vw]">30</li>
          </ul>
        </div>
      </div>

      <Hire />

      <div className="relative pt-[2vw] overflow-hidden">
        <img
          src="/main/fourth/dotted.svg"
          className="absolute w-[9.36vw] h-[2.63vw] top-[20vw] ml-[90.83vw]"
        />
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
    </div>
  );
};

export default page;
