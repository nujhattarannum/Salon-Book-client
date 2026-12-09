
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { apiRequest } from "@/lib/api";

interface SalonService {
  _id: string;
  name: string;
  category: string;
  price: number;
  duration: number;
  description: string;
  image: string;
  isActive: boolean;
}

// Images for each salon category
const categoryImages: Record<string, string> = {
  "haircut & styling":
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85",

  "hair coloring":
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85",

  "hair treatment":
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85",

  "facial & skincare":
    "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85",

  makeup:
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",

  "manicure & pedicure":
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",

  "spa & massage":
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85",

  "eye care":
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85",
};

const fallbackImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=85";

const SalonServiceCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await apiRequest<
          { services?: SalonService[] } | SalonService[]
        >("/services", {
          method: "GET",
          requireAuth: false,
        });

        const serviceList: SalonService[] = Array.isArray(data)
          ? data
          : data.services || [];

        const activeServices = serviceList.filter(
          (service) => service.isActive === true
        );

        const uniqueCategories = [
          ...new Set(
            activeServices.map((service) => service.category.trim())
          ),
        ];

        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Category fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="bg-[#F9F9F9] py-20 md:py-24">
      <div className="max-w-[1450px] mx-auto px-6 md:px-12">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4">
            <span className="w-12 md:w-20 h-px bg-neutral-400" />

            <p className="uppercase tracking-[0.25em] text-xs text-[#C87D6B]">
              Discover Your Beauty
            </p>

            <span className="w-12 md:w-20 h-px bg-neutral-400" />
          </div>

          <h2 className="font-editorial text-4xl md:text-6xl mt-4 text-[#1E1E1E]">
            Explore by Category
          </h2>

          <p className="text-neutral-500 mt-4 text-sm md:text-base">
            Find the perfect service for your next beauty moment.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="aspect-[4/5] bg-neutral-200 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Category Cards */}
        {!loading && categories.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
            {categories.map((category) => {
              const image =
                categoryImages[category.toLowerCase().trim()] ||
                fallbackImage;

              return (
                <Link
                  key={category}
                  href={`/services?category=${encodeURIComponent(category)}`}
                  className="group relative isolate aspect-[4/5] overflow-hidden bg-neutral-200"
                >
                  {/* Background Image */}
                  <div
                    role="img"
                    aria-label={`${category} beauty service`}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${image}")`,
                    }}
                  />

                  {/* Dark Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition duration-500 group-hover:from-black/85" />

                  {/* Category Content */}
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 flex items-end justify-between gap-2">
                    <h3 className="font-editorial text-white text-lg md:text-2xl leading-tight">
                      {category}
                    </h3>

                    <span className="shrink-0 w-9 h-9 flex items-center justify-center rounded-full bg-[#C87D6B] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#C87D6B] group-hover:-translate-y-1">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  {/* Hover Border */}
                  <div className="absolute inset-0 border border-white/0 group-hover:border-white/50 transition duration-300 pointer-events-none" />
                </Link>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && categories.length === 0 && (
          <p className="text-center text-neutral-500 py-10">
            Categories will appear once services are available.
          </p>
        )}
      </div>
    </section>
  );
};

export default SalonServiceCategories;
