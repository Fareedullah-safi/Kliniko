import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";
import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import RouteBanner from "@/app/Components/Kliniko/RouteBanner";
import { Suspense } from "react";
import ContactClient from "./ContactClient";

// Async component that fetches CMS data
async function ContactContent() {
  let footerDoc = null;
  let navmenuDoc = null;

  try {
    const cmsData = await getKlinikoContent("footer");

    if (cmsData?.footer || cmsData?.navmenu) {
      footerDoc = cmsData.footer;
      navmenuDoc = cmsData.navmenu;
    } else {
      footerDoc = cmsData;
      navmenuDoc = await getKlinikoContent("navmenu").catch(() => null);
    }
  } catch (error) {
    console.error("Error loading contact CMS data:", error);
  }

  // 1. Title from navmenu
  const pageTitle =
    navmenuDoc?.content?.contact?.en ||
    navmenuDoc?.content?.contactUs?.en ||
    "Contact Us";

  // 2. Banner image from footer section (handles string URL or object { url })
  const rawBanner = footerDoc?.content?.contactBannerImage;
  const bannerImage =
    typeof rawBanner === "object" ? rawBanner?.url : rawBanner;

  return (
    <>
      <RouteBanner
        title={pageTitle}
        bannerImage={bannerImage}
        bgImage={bannerImage}
        image={bannerImage}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: pageTitle, href: "/contact" },
        ]}
      />

      <ContactClient footerData={footerDoc} lang="en" />
    </>
  );
}

// Main Page Component with Suspense & KlinikoLoader
export default function ContactPage() {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading contact details…" />}
    >
      <ContactContent />
    </Suspense>
  );
}
