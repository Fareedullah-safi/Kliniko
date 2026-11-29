import { ArrowLeft } from "lucide-react";
import * as motion from "motion/react-client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import RouteBanner from "@/app/Components/Kliniko/RouteBanner";
import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";

function plainText(value) {
  const text = typeof value === "string" ? value : value?.en;
  if (typeof text !== "string") return "";

  return text
    .replace(/<br\b[^>]*>/gi, "\n")
    .replace(/<\/(?:p|div|h[1-6]|li)>/gi, "\n\n")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/&nbsp;|&#160;|\u00a0/gi, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function getDepartment(params) {
  const [{ slug }, cms] = await Promise.all([params, getKlinikoContent()]);

  const matches = (cms.departments?.cards ?? []).filter(
    (card) => card?.id && (card.slug?.trim() || String(card.id)) === slug,
  );

  if (matches.length !== 1) notFound();

  return matches[0];
}

export async function generateMetadata({ params }) {
  const department = await getDepartment(params);

  return {
    title: `${plainText(department.title)} | Kliniko`,
    description: plainText(department.shortDescription),
  };
}

async function DepartmentDetailsContent({ params }) {
  const department = await getDepartment(params);

  const title = plainText(department.title);
  const subtitle = plainText(department.shortDescription);
  const description = plainText(department.description);
  const image =
    typeof department.image === "string" ? department.image.trim() : "";

  return (
    <main className="min-h-screen bg-white text-[#101E50]">
      <RouteBanner image={image} heading={title} />

      <article
        aria-label={title}
        className="mx-auto w-full max-w-[1540px] px-6 py-10 sm:px-10 sm:py-14 lg:px-12 lg:py-16 2xl:px-6"
      >
        {image && (
          <motion.div
            initial={{ opacity: 0.85 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden rounded-[20px]"
          >
            <img
              src={image}
              alt=""
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-center sm:aspect-[2/1] lg:aspect-[3/1]"
            />
          </motion.div>
        )}

        {subtitle && (
          <p className="mt-7 border-s-4 border-[#159BAE] ps-5 text-[clamp(1.3rem,2.2vw,2rem)] leading-snug font-semibold tracking-[-0.025em] sm:mt-9 sm:ps-7">
            {subtitle}
          </p>
        )}

        {description && (
          <div className="mt-7 w-full space-y-5 border-t border-[#D5E5E1] pt-7 text-base leading-8 text-[#465B65] sm:mt-9 sm:space-y-6 sm:pt-9 sm:text-lg">
            {description.split(/\n{2,}/).map((paragraph, index) => (
              <p key={index} className="break-words whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
        )}

        <Link
          href="/departments"
          className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#117F91] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#101E50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#117F91]"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
          />
          Back to all departments
        </Link>
      </article>
    </main>
  );
}

export default function DepartmentDetailsPage({ params }) {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading department…" />}
    >
      <DepartmentDetailsContent params={params} />
    </Suspense>
  );
}
