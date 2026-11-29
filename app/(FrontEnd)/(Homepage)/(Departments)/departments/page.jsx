import { ArrowRight } from "lucide-react";
import * as motion from "motion/react-client";
import Link from "next/link";
import { Suspense } from "react";

import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import RouteBanner from "@/app/Components/Kliniko/RouteBanner";
import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";

export const metadata = {
  title: "Our Departments | Kliniko",
};

function plainText(value) {
  const text = typeof value === "string" ? value : value?.en;
  if (typeof text !== "string") return "";

  return text
    .replace(/<br\b[^>]*>|<\/(?:p|div|h[1-6]|li)>/gi, " ")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/&nbsp;|&#160;|\u00a0/gi, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

async function DepartmentsContent() {
  const cms = await getKlinikoContent();
  const section = cms.departments ?? {};
  const content = section.content ?? {};

  const departments = (section.cards ?? [])
    .filter((card) => card?.id)
    .map((card) => ({
      id: card.id,
      slug: card.slug?.trim() || String(card.id),
      title: plainText(card.title),
      subtitle: plainText(card.shortDescription),
      image: typeof card.image === "string" ? card.image.trim() : "",
    }))
    .filter((department) => department.title);

  return (
    <main className="min-h-screen bg-[#FAFCFB] text-[#101E50]">
      <RouteBanner
        image={content.detailsBanner || ""}
        heading={content.bannerHeading}
      />

      <div className="mx-auto w-full max-w-[1540px] px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20 2xl:px-6">
        {departments.length === 0 ? (
          <p className="py-8 text-center text-[#52646D]">
            No departments are available yet.
          </p>
        ) : (
          <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((department) => (
              <motion.li
                key={department.id}
                className="min-w-0"
                initial={{ opacity: 0.85 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
              >
                <Link
                  href={`/departments/${encodeURIComponent(department.slug)}`}
                  aria-label={`View ${department.title} department`}
                  className="group flex h-full flex-col rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#117F91]"
                >
                  {department.image && (
                    <div className="aspect-[4/3] overflow-hidden rounded-[24px] bg-[#DCEBE8]">
                      <img
                        src={department.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                      />
                    </div>
                  )}

                  <div
                    className={`relative flex flex-1 flex-col rounded-[18px] border border-[#D5E5E1] bg-white p-5 shadow-[0_8px_24px_rgba(16,30,80,0.06)] transition-colors group-hover:border-[#8CCCD1] sm:p-6 ${
                      department.image ? "mx-3 -mt-9 sm:mx-4" : ""
                    }`}
                  >
                    <h2 className="text-[clamp(1.4rem,2vw,1.9rem)] leading-tight font-bold tracking-[-0.035em]">
                      {department.title}
                    </h2>

                    {department.subtitle && (
                      <p className="mt-3 leading-7 text-[#52646D]">
                        {department.subtitle}
                      </p>
                    )}

                    <div className="mt-auto pt-5">
                      <div className="flex items-center justify-between gap-4 border-t border-[#E1ECE8] pt-4">
                        <span className="text-sm font-bold text-[#106E7D]">
                          View department
                        </span>

                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#E5F5F3] text-[#106E7D] transition-colors group-hover:bg-[#101E50] group-hover:text-white group-focus-visible:bg-[#101E50] group-focus-visible:text-white">
                          <ArrowRight
                            size={21}
                            aria-hidden="true"
                            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

export default function DepartmentsPage() {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading departments…" />}
    >
      <DepartmentsContent />
    </Suspense>
  );
}
