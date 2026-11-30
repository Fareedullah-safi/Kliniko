import { ArrowDown, Bandage } from "lucide-react";
import { cookies } from "next/headers";
import { Suspense } from "react";
import sanitizeHtml from "sanitize-html";

import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import RouteBanner from "@/app/Components/Kliniko/RouteBanner";
import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";

const container =
  "mx-auto w-full max-w-[1540px] px-5 sm:px-8 lg:px-12 2xl:px-6";

function translated(field, language = "en") {
  if (typeof field === "string") return field.trim();
  if (!field || typeof field !== "object") return "";

  const values = new Map(
    Object.entries(field).map(([code, value]) => [
      code.toLowerCase(),
      typeof value === "string" ? value.trim() : "",
    ]),
  );

  let code = String(language || "en").toLowerCase();

  while (code) {
    const value = values.get(code);
    if (value) return value;

    const separator = code.lastIndexOf("-");
    if (separator < 0) break;

    code = code.slice(0, separator);
  }

  return values.get("en") || "";
}

function labelHtml(field, language) {
  const value = translated(field, language);

  return sanitizeHtml(
    value.replace(/<br\b[^>]*>|<\/(?:p|div|h[1-6])>/gi, " "),
    {
      allowedTags: [],
      allowedAttributes: {},
    },
  ).trim();
}

function plainText(html = "") {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;|\u00a0/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function storyHtml(field, language) {
  return sanitizeHtml(translated(field, language), {
    allowedTags: [
      "p",
      "div",
      "br",
      "h2",
      "h3",
      "h4",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
    ],
    allowedAttributes: {
      a: ["href", "title", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href || "";
        const isExternal = /^https?:\/\//i.test(href);
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(isExternal ? { rel: "noopener noreferrer" } : {}),
          },
        };
      },
    },
  }).trim();
}

function hasText(html) {
  if (!html) return false;
  return Boolean(html.replace(/<[^>]*>|&nbsp;|&#160;|\u00a0/gi, "").trim());
}

function imageUrl(value) {
  return typeof value === "string" ? value.trim() : "";
}

function ClinicStoryBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#EEF6F5] print:hidden"
    >
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        focusable="false"
        className="absolute top-0 left-1/2 h-auto w-[64rem] max-w-none -translate-x-1/2 sm:w-[92rem] 2xl:w-full"
      >
        <defs>
          <linearGradient
            id="about-story-wash"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="65%"
          >
            <stop offset="0%" stopColor="#E0F1EF" />
            <stop offset="52%" stopColor="#F2F8F7" />
            <stop offset="100%" stopColor="#E6EFF6" />
          </linearGradient>

          <linearGradient
            id="about-story-fade"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="70%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </linearGradient>

          <mask id="about-story-edge">
            <rect width="1440" height="800" fill="url(#about-story-fade)" />
          </mask>

          <pattern
            id="about-story-dots"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.15" fill="#6BA3A1" />
          </pattern>
        </defs>

        <g mask="url(#about-story-edge)">
          <rect width="1440" height="800" fill="url(#about-story-wash)" />

          <g stroke="#74A9A8" opacity="0.24">
            <circle cx="-80" cy="460" r="270" />
            <circle cx="-80" cy="460" r="298" />
            <circle cx="-80" cy="460" r="326" />

            <circle cx="1460" cy="20" r="200" />
            <circle cx="1460" cy="20" r="224" />
            <circle cx="1460" cy="20" r="248" />
          </g>

          <path
            d="M0 184h64l11-11 11 13 11-36 12 60 12-26h124"
            stroke="#539E9F"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity="0.48"
          />

          <rect
            x="1268"
            y="348"
            width="144"
            height="108"
            fill="url(#about-story-dots)"
            opacity="0.4"
          />
        </g>
      </svg>
    </div>
  );
}

function ExperienceCard({ number, caption }) {
  return (
    <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-[#10234B] px-4 py-3.5 text-white shadow-[0_20px_44px_-14px_rgba(10,32,62,0.52)] sm:rounded-[24px] sm:px-7 sm:py-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-10 -top-10 size-28 rounded-full bg-[#50CCCF]/20 blur-2xl"
      />

      <span
        aria-hidden="true"
        className="absolute inset-y-4 start-0 w-[3.5px] rounded-e-full bg-gradient-to-b from-[#6CE5E8] to-[#14858D] sm:inset-y-5"
      />

      <strong
        dir="auto"
        className="relative block text-[clamp(1.85rem,4vw,3.9rem)] leading-none font-bold tracking-[-0.055em] tabular-nums"
        dangerouslySetInnerHTML={{ __html: number }}
      />

      {hasText(caption) && (
        <span
          dir="auto"
          className="relative mt-1.5 block max-w-[15ch] text-[0.75rem] leading-snug font-medium text-pretty text-[#D8EFECE6] sm:mt-2 sm:text-sm"
          dangerouslySetInnerHTML={{ __html: caption }}
        />
      )}
    </div>
  );
}

function ClinicPhotos({ clinicImage, teamImage, number, caption, altText }) {
  const primary = clinicImage || teamImage;
  if (!primary) return null;

  const showTeamPhoto = Boolean(
    clinicImage && teamImage && clinicImage !== teamImage,
  );

  return (
    <div className="relative isolate mx-auto w-full max-w-[660px] lg:me-0">
      <div className="relative aspect-[1.08] sm:aspect-[1.2] lg:aspect-[1.12]">
        {/* Architectural offset frame */}
        <div
          aria-hidden="true"
          className="absolute end-0 top-[3.5%] h-[72%] w-[82%] rounded-[28px] border border-[#B2D6D2] bg-white/40 sm:rounded-[38px]"
        />

        {/* Primary clinic photo */}
        <div
          className={`absolute start-[2.5%] top-0 w-[92%] overflow-hidden rounded-[24px] bg-[#DCECE9] shadow-[0_24px_60px_-24px_rgba(16,35,75,0.28)] ring-1 ring-[#10234B]/8 sm:rounded-[34px] ${
            showTeamPhoto ? "h-[82%]" : "h-[92%]"
          }`}
        >
          <img
            src={primary}
            alt={altText || ""}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10234B]/15 via-transparent to-transparent"
          />
        </div>

        {/* Secondary overlapping photo */}
        {showTeamPhoto && (
          <div className="absolute end-0 bottom-0 w-[48%] overflow-hidden rounded-[20px] border-[5px] border-[#F4F8F6] bg-[#DCECE9] shadow-[0_22px_48px_-18px_rgba(16,35,75,0.42)] ring-1 ring-[#10234B]/10 sm:rounded-[28px] sm:border-[7px]">
            <img
              src={teamImage}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[1.48] w-full object-cover object-center"
            />
          </div>
        )}

        {/* Floating experience badge */}
        {hasText(number) && (
          <div className="absolute start-0 bottom-[4%] z-10 max-w-[48%]">
            <ExperienceCard number={number} caption={caption} />
          </div>
        )}
      </div>
    </div>
  );
}

function ClinicStory({ html }) {
  return (
    <article
      id="clinic-story"
      tabIndex={-1}
      className="relative isolate scroll-mt-24 border-b border-[#DCE8E5] focus:outline-none"
    >
      <ClinicStoryBackground />

      <div className={`${container} relative z-10 py-12 sm:py-16 lg:py-24`}>
        <div className="kliniko-story-paper mx-auto max-w-[60rem]">
          <div className="mx-auto max-w-[68ch]">
            <div
              aria-hidden="true"
              className="mb-7 flex items-center gap-2.5 sm:mb-9"
            >
              <span className="h-[5px] w-12 rounded-full bg-[#0E838B]" />
              <span className="h-[5px] w-2.5 rounded-full bg-[#64D4D1]" />
            </div>

            <div
              dir="auto"
              className="kliniko-about-story"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </div>

      <style>{`
        .kliniko-story-paper {
          position: relative;
          padding: clamp(1.75rem, 5vw, 4.75rem);
          background: #ffffff;
          border: 1px solid #d7e6e3;
          border-radius: clamp(1.25rem, 2.2vw, 2rem);
          box-shadow:
            0 1px 2px rgb(16 35 75 / 4%),
            0 24px 64px -32px rgb(16 35 75 / 18%);
        }

        .kliniko-about-story {
          color: #344b57;
          font-size: clamp(1.0625rem, 1rem + 0.22vw, 1.1875rem);
          line-height: 1.85;
          overflow-wrap: break-word;
          white-space: pre-line;
        }

        .kliniko-about-story p {
          margin: 0;
        }

        .kliniko-about-story p + p {
          margin-block-start: 1.15em;
        }

        .kliniko-about-story p:empty,
        .kliniko-about-story p:has(> br:only-child) {
          display: none;
        }

        .kliniko-about-story > p:first-child,
        .kliniko-about-story > :is(h2, h3):first-child + p {
          color: #163447;
          font-size: clamp(1.2rem, 1.08rem + 0.5vw, 1.48rem);
          line-height: 1.65;
          font-weight: 450;
        }

        .kliniko-about-story :is(h2, h3, h4) {
          margin-block: 1.75em 0.6em;
          color: #10234b;
          font-weight: 650;
          line-height: 1.22;
          text-wrap: balance;
        }

        .kliniko-about-story h2 {
          border-inline-start: 3.5px solid #0e838b;
          padding-inline-start: 0.6em;
          font-size: clamp(1.5rem, 1.25rem + 0.95vw, 2.15rem);
          letter-spacing: -0.03em;
        }

        .kliniko-about-story h3 {
          font-size: clamp(1.28rem, 1.12rem + 0.6vw, 1.68rem);
          letter-spacing: -0.02em;
        }

        .kliniko-about-story h4 {
          font-size: 1.15em;
        }

        .kliniko-about-story :is(strong, b) {
          color: #10234b;
          font-weight: 650;
        }

        .kliniko-about-story :is(ul, ol) {
          margin-block: 1.2em;
          padding-inline-start: 1.45em;
        }

        .kliniko-about-story ul { list-style: disc; }
        .kliniko-about-story ol { list-style: decimal; }
        .kliniko-about-story li + li { margin-block-start: 0.45em; }
        .kliniko-about-story li::marker { color: #0e838b; }

        .kliniko-about-story blockquote {
          margin: 1.85em 0;
          padding: 1.15em 1.4em;
          border-inline-start: 4px solid #0e838b;
          border-radius: 0.75rem;
          background: #f1f8f7;
          color: #1d404b;
          font-size: 1.06em;
          line-height: 1.72;
        }

        .kliniko-about-story a {
          color: #086b76;
          font-weight: 500;
          text-decoration: underline;
          text-decoration-thickness: 1.5px;
          text-underline-offset: 0.2em;
          transition: color 150ms ease;
        }

        .kliniko-about-story a:hover {
          color: #10234b;
        }

        .kliniko-about-story a:focus-visible {
          outline: 2px solid #087a84;
          outline-offset: 3px;
          border-radius: 2px;
        }

        .kliniko-about-story > :first-child { margin-block-start: 0; }
        .kliniko-about-story > :last-child { margin-block-end: 0; }
        .kliniko-about-story:dir(rtl) { line-height: 2; }
        .kliniko-about-story:dir(rtl) h2 { letter-spacing: normal; }

        @media (max-width: 639px) {
          .kliniko-story-paper {
            padding: 1.75rem 1.25rem;
          }
        }

        @media print {
          .kliniko-story-paper {
            max-width: none;
            padding: 0;
            border: 0;
            background: white;
            box-shadow: none;
          }
        }
      `}</style>
    </article>
  );
}

// Why Choose Us — Image-free header + high-density Bento Grid that scales to 100+ cards
function AboutWhyChoose({ section, language }) {
  const content = section?.content ?? {};
  const cards = Array.isArray(section?.cards) ? section.cards : [];

  const badge = labelHtml(content.badge, language);
  const title = labelHtml(content.title, language);
  const description = labelHtml(content.description, language);

  const features = cards
    .filter(Boolean)
    .map((card) => ({
      id: card.id,
      icon: imageUrl(card.icon),
      title: labelHtml(card.title, language),
      description: labelHtml(card.description, language),
    }))
    .filter((card) => hasText(card.title) || hasText(card.description));

  if (!features.length) return null;

  const hasIntroContent =
    hasText(badge) || hasText(title) || hasText(description);

  // Adaptive grid columns so 1, 2, 4, or 100+ cards always look balanced
  const gridColumns =
    features.length === 1
      ? "max-w-2xl"
      : features.length === 2 || features.length === 4
        ? "md:grid-cols-2"
        : "md:grid-cols-2 xl:grid-cols-3";

  return (
    <section
      aria-labelledby={hasText(title) ? "about-why-choose-title" : undefined}
      className="relative isolate overflow-hidden bg-gradient-to-b from-white via-[#F7FBFA] to-white"
    >
      <div className={`${container} py-14 sm:py-20 lg:py-26`}>
        {/* Section Header Banner (No Image) */}
        {hasIntroContent && (
          <div className="relative isolate mb-8 overflow-hidden rounded-[26px] bg-[#10234B] px-6 py-8 text-white shadow-[0_24px_60px_-28px_rgba(16,35,75,0.45)] sm:mb-12 sm:rounded-[32px] sm:px-10 sm:py-11 lg:px-14 lg:py-13">
            {/* Subtle ambient medical glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -end-20 -top-24 -z-10 size-80 rounded-full bg-[#19929A]/28 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -start-20 -bottom-28 -z-10 size-72 rounded-full bg-[#50CCCF]/15 blur-3xl"
            />

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-12">
              <div className="min-w-0">
                {hasText(badge) && (
                  <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/7 px-3.5 py-1.5 backdrop-blur-xs sm:mb-5">
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full bg-[#64D4D1]"
                    />
                    <span
                      dir="auto"
                      className="text-xs font-semibold tracking-wider text-[#B7EAE5] uppercase sm:text-sm"
                      dangerouslySetInnerHTML={{ __html: badge }}
                    />
                  </div>
                )}

                {hasText(title) && (
                  <h2
                    id="about-why-choose-title"
                    dir="auto"
                    className="max-w-[22ch] text-[clamp(1.85rem,3.3vw,3.35rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance"
                    dangerouslySetInnerHTML={{ __html: title }}
                  />
                )}
              </div>

              {hasText(description) && (
                <div className="min-w-0 lg:border-s lg:border-white/14 lg:ps-10">
                  <p
                    dir="auto"
                    className="max-w-[54ch] text-base leading-relaxed text-[#D4E6EA] sm:text-[1.0625rem]"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Scalable Multi-Column Feature Grid (Optimized for 1 to 100+ cards) */}
        <ul
          role="list"
          className={`grid gap-4 sm:gap-5 lg:gap-6 ${gridColumns}`}
        >
          {features.map((feature, index) => {
            const stepNumber = String(index + 1).padStart(2, "0");

            return (
              <li
                key={feature.id || index}
                className="group relative flex flex-col justify-between rounded-[22px] border border-[#D8E7E4] bg-white p-6 shadow-[0_2px_10px_-4px_rgba(16,35,75,0.05)] transition-all duration-200 [contain-intrinsic-size:auto_210px] [content-visibility:auto] hover:-translate-y-0.5 hover:border-[#8ECBC6] hover:shadow-[0_20px_42px_-24px_rgba(16,35,75,0.2)] sm:rounded-[24px] sm:p-7"
              >
                {/* Top Accent Line on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-7 top-0 h-[3px] origin-center scale-x-0 rounded-b-full bg-gradient-to-r from-[#087C86] to-[#50CCCF] transition-transform duration-200 group-hover:scale-x-100"
                />

                <div>
                  {/* Card Top Bar: Icon + Index Badge */}
                  <div className="mb-5 flex items-center justify-between gap-4">
                    {feature.icon ? (
                      <div className="grid size-13 shrink-0 place-items-center rounded-2xl border border-[#CBE4E0] bg-gradient-to-b from-[#F4FAF9] to-[#E6F4F1] transition-transform duration-200 group-hover:scale-105 sm:size-14">
                        <img
                          src={feature.icon}
                          alt=""
                          width={30}
                          height={30}
                          loading="lazy"
                          decoding="async"
                          className="size-7 object-contain sm:size-7.5"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#CBE4E0] bg-[#EEF8F6] text-sm font-bold text-[#087C86] tabular-nums"
                      >
                        {stepNumber}
                      </div>
                    )}

                    <span
                      aria-hidden="true"
                      className="inline-flex items-center rounded-full bg-[#F1F7F6] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#5E8C8A] tabular-nums transition-colors group-hover:bg-[#E3F3F1] group-hover:text-[#086F79]"
                    >
                      {stepNumber}
                    </span>
                  </div>

                  {/* Card Title */}
                  {hasText(feature.title) && (
                    <h3
                      dir="auto"
                      className="text-lg leading-snug font-semibold tracking-[-0.02em] text-[#10234B] transition-colors group-hover:text-[#086F79] sm:text-xl"
                      dangerouslySetInnerHTML={{ __html: feature.title }}
                    />
                  )}

                  {/* Card Description */}
                  {hasText(feature.description) && (
                    <p
                      dir="auto"
                      className="mt-2.5 text-[0.95rem] leading-relaxed text-[#475D66] sm:text-base"
                      dangerouslySetInnerHTML={{
                        __html: feature.description,
                      }}
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

async function AboutContent() {
  const [cms, cookieStore] = await Promise.all([
    getKlinikoContent(),
    cookies(),
  ]);

  const about = cms?.about?.content ?? {};
  const language = cookieStore.get("site-language")?.value || "en";

  const badge = labelHtml(about.badge, language);
  const title = labelHtml(about.title, language);
  const button = labelHtml(about.buttonText, language);
  const number = labelHtml(about.experienceNumber, language);
  const caption = labelHtml(about.experienceLabel, language);
  const story = storyHtml(about.fullDescription, language);

  const bannerImage = imageUrl(about.detailsBanner);
  const teamImage = imageUrl(about.Left);
  const clinicImage = imageUrl(about.RightImage);

  const hasPhoto = Boolean(teamImage || clinicImage);
  const showStory = hasText(story);

  return (
    <main
      lang={language}
      className="min-h-screen bg-white text-[#10234B] selection:bg-[#086F79] selection:text-white"
    >
      {/* Image from About Kliniko. Heading and breadcrumb from Navbar. */}
      <RouteBanner image={bannerImage} />

      <section
        aria-labelledby={hasText(title) ? "about-clinic-title" : undefined}
        className="relative isolate overflow-hidden border-b border-[#DCE8E4] bg-[#F4F8F6]"
      >
        {/* Ambient architectural background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_16%,rgba(148,210,202,0.34),transparent_55%),radial-gradient(ellipse_at_12%_88%,rgba(183,222,216,0.28),transparent_50%)]"
        />

        <div
          className={`${container} grid items-center gap-11 py-12 sm:py-16 lg:gap-14 lg:py-22 xl:py-26 ${
            hasPhoto ? "lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]" : ""
          }`}
        >
          <div className="min-w-0">
            {hasText(badge) && (
              <div className="mb-6 inline-flex items-center gap-3 rounded-2xl border border-[#C6E2DD] bg-white/85 p-1.5 pe-4 shadow-2xs backdrop-blur-xs sm:mb-8">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#EAF6F4] text-[#087C86]">
                  <Bandage size={19} strokeWidth={1.9} aria-hidden="true" />
                </span>

                <span
                  dir="auto"
                  className="text-sm leading-snug font-semibold tracking-wide text-[#1D565D] sm:text-[0.9375rem]"
                  dangerouslySetInnerHTML={{ __html: badge }}
                />
              </div>
            )}

            {/* RouteBanner already renders the page h1. */}
            {hasText(title) && (
              <h2
                id="about-clinic-title"
                dir="auto"
                className="max-w-[19ch] text-[clamp(2.25rem,4.8vw,5rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance text-[#10234B]"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}

            {showStory && hasText(button) && (
              <div className="mt-8 sm:mt-10">
                <a
                  href="#clinic-story"
                  className="group inline-flex min-h-13 items-center gap-4 rounded-full bg-[#086F79] py-2 ps-6 pe-2.5 text-[0.95rem] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(8,111,121,0.55)] transition-all duration-200 hover:bg-[#10234B] hover:shadow-[0_16px_32px_-10px_rgba(16,35,75,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#086F79]"
                >
                  <span
                    dir="auto"
                    dangerouslySetInnerHTML={{ __html: button }}
                  />
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/16 transition-colors group-hover:bg-white/22">
                    <ArrowDown
                      size={17}
                      aria-hidden="true"
                      className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-y-0.5"
                    />
                  </span>
                </a>
              </div>
            )}

            {!hasPhoto && hasText(number) && (
              <div className="mt-8 w-fit">
                <ExperienceCard number={number} caption={caption} />
              </div>
            )}
          </div>

          {hasPhoto && (
            <ClinicPhotos
              clinicImage={clinicImage}
              teamImage={teamImage}
              number={number}
              caption={caption}
              altText={plainText(title || badge)}
            />
          )}
        </div>
      </section>

      {showStory && <ClinicStory html={story} />}
      <AboutWhyChoose section={cms?.["why-choose"]} language={language} />
    </main>
  );
}

export default function AboutPage() {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading about Kliniko…" />}
    >
      <AboutContent />
    </Suspense>
  );
}
