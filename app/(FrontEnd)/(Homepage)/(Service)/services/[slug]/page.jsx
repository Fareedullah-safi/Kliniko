import { ChevronsRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import RouteBanner from "@/app/Components/Kliniko/RouteBanner";
import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";

export const dynamic = "force-dynamic";

/* -------------------------------------------------------------------------- */
/* Multi-Language & Plain Text Extractor (Matches Blog Pattern)               */
/* -------------------------------------------------------------------------- */
function plainText(value, locale = "en") {
  let text = "";
  if (typeof value === "string") {
    text = value;
  } else if (value && typeof value === "object") {
    text = value[locale] || value.en || Object.values(value)[0] || "";
  }
  if (typeof text !== "string") return "";

  return text
    .replace(/<br\b[^>]*>/gi, "\n")
    .replace(/<\/(?:p|div|h[1-6]|li)>/gi, "\n\n")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/ |&#160;|\u00a0/gi, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function serviceHref(card) {
  const rawLink =
    typeof card?.link === "string" ? card.link : card?.link?.en || "";
  const link = rawLink.trim();

  if (link && link !== "/services" && link !== "/services/") {
    return link.startsWith("/") ? link : `/${link}`;
  }

  const slug = plainText(card?.title)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug ? `/services/${slug}` : "/services";
}

function findService(cards, slug) {
  if (!Array.isArray(cards) || !slug) return null;
  const target = slug.toLowerCase().trim();

  return cards.find((card) => {
    if (!card) return false;
    if (card.id === slug) return true;

    const rawLink =
      typeof card.link === "string" ? card.link : card.link?.en || "";
    const linkSlug = rawLink
      .replace(/^\/services\/?/, "")
      .replace(/^\//, "")
      .toLowerCase()
      .trim();

    if (linkSlug && linkSlug === target) return true;

    const titleSlug = plainText(card.title)
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

    return (
      titleSlug === target ||
      (linkSlug && (linkSlug.includes(target) || target.includes(linkSlug))) ||
      (titleSlug && (titleSlug.includes(target) || target.includes(titleSlug)))
    );
  });
}

/* -------------------------------------------------------------------------- */
/* Dynamic Metadata                                                           */
/* -------------------------------------------------------------------------- */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cms = await getKlinikoContent();
  const service = findService(cms.services?.cards ?? [], slug);

  const title = plainText(service?.title) || "Service Details";

  return {
    title: `${title} | Kliniko`,
  };
}

/* -------------------------------------------------------------------------- */
/* Service Details Content Component                                          */
/* -------------------------------------------------------------------------- */
async function ServiceDetailsContent({ params }) {
  const { slug } = await params;
  const cms = await getKlinikoContent();

  const service = findService(cms.services?.cards ?? [], slug);

  if (!service) notFound();

  // 1. Dynamic Detail Content from Card
  const title = plainText(service.title) || "Service Details";
  const subTitle = plainText(service.description);
  const fullDescription =
    plainText(service["services-details-description"]) ||
    plainText(service.servicesDetailsDescription) ||
    subTitle;

  const image =
    service["image-services-details"] ||
    service.imageServicesDetails ||
    service.image ||
    "";

  // 2. Dynamic Sidebar from Backend
  const sidebarTitle =
    plainText(cms.services?.content?.sidebarTitle) || "Our Services";

  const allServices = (cms.services?.cards ?? [])
    .filter((card) => card?.id)
    .map((card) => {
      const href = serviceHref(card);
      const isCurrent =
        card.id === service.id ||
        href.replace(/^\/services\/?/, "").toLowerCase() === slug.toLowerCase();

      return {
        id: card.id,
        title: plainText(card.title),
        href,
        isCurrent,
      };
    })
    .filter((item) => item.title);

  return (
    <main className="min-h-screen bg-white text-[#101E50]">
      {/* Dynamic Backend Route Banner */}
      <RouteBanner image={cms.services?.content?.detailsBanner || ""} />

      <div className="mx-auto w-full max-w-[1540px] px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20 2xl:px-6">
        <div
          className={`grid items-start gap-6 lg:gap-8 ${
            allServices.length
              ? "lg:grid-cols-[minmax(0,2.07fr)_minmax(0,1fr)]"
              : ""
          }`}
        >
          {/* Main Article Container */}
          <article className="min-w-0 overflow-hidden rounded-[20px] bg-[#F1F7F3]">
            {image && (
              <img
                src={image}
                alt={title}
                className="aspect-[5/3] w-full object-cover object-center"
              />
            )}

            <div className="p-6 sm:p-8 xl:p-10">
              {/* Service Title */}
              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.16] font-bold tracking-[-0.035em] text-balance break-words">
                {title}
              </h2>

              {/* Decorative Brand Bars */}
              <div aria-hidden="true" className="mt-5 flex gap-2">
                <span className="h-2 w-14 skew-x-[35deg] rounded-sm bg-[#101E50]" />
                <span className="h-2 w-8 skew-x-[35deg] rounded-sm bg-[#159BAE]" />
              </div>

              {/* Dynamic Subtitle / Short Description */}
              {subTitle && (
                <div className="mt-6 text-lg leading-relaxed font-medium text-[#101E50] sm:text-xl">
                  {subTitle}
                </div>
              )}

              {/* Dynamic Full Clinical Description */}
              {fullDescription && (
                <div className="mt-7 space-y-4 text-base leading-[1.8] text-[#536269] sm:text-lg">
                  {fullDescription.split(/\n{2,}/).map((paragraph, index) => (
                    <p key={index} className="break-words whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* Dynamic Back Link */}
              <Link
                href="/services"
                className="mt-8 inline-flex rounded-sm font-semibold text-[#117F91] underline-offset-4 hover:underline focus-visible:underline"
              >
                Back to Services
              </Link>
            </div>
          </article>

          {/* Dynamic Sidebar */}
          {allServices.length > 0 && (
            <aside className="min-w-0 rounded-[20px] bg-[#F1F7F3]">
              <h2
                id="service-details-sidebar-title"
                className="rounded-t-[20px] bg-[#117F91] px-6 py-5 text-2xl font-bold text-white"
              >
                {sidebarTitle}
              </h2>

              <nav
                aria-labelledby="service-details-sidebar-title"
                className="p-5 sm:p-7"
              >
                <ul className="space-y-2.5">
                  {allServices.map((item) => {
                    const rowClass = `flex min-h-12 items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                      item.isCurrent
                        ? "bg-[#101E50] text-white shadow-sm"
                        : "bg-white text-[#101E50] hover:bg-[#101E50] hover:text-white"
                    }`;

                    const label = (
                      <>
                        <ChevronsRight
                          size={18}
                          aria-hidden="true"
                          className={`shrink-0 ${
                            item.isCurrent ? "text-teal-400" : "text-[#12899B]"
                          }`}
                        />
                        <span className="truncate border-s border-[#D5E5E1] ps-3">
                          {item.title}
                        </span>
                      </>
                    );

                    return (
                      <li key={item.id}>
                        {item.href ? (
                          <Link
                            href={item.href}
                            className={`${rowClass} focus-visible:outline-2 focus-visible:outline-[#117F91]`}
                          >
                            {label}
                          </Link>
                        ) : (
                          <span className={rowClass}>{label}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/* Page Entry Point with Suspense & KlinikoLoader                             */
/* -------------------------------------------------------------------------- */
export default function ServiceDetailsPage({ params }) {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading service details…" />}
    >
      <ServiceDetailsContent params={params} />
    </Suspense>
  );
}
