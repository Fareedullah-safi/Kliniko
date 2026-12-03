"use client";

import Footer from "@/app/(FrontEnd)/(Homepage)/(Navbar&Footer)/KlinikoFooter";
import { NavBar } from "@/app/(FrontEnd)/(Homepage)/(Navbar&Footer)/NavBar";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const FOOTER_API = "/api/kliniko/footer?public=1";
const NAVBAR_API = "/api/navbar";

async function loadPublicData(url, signal) {
  const response = await fetch(url, {
    cache: "no-store",
    signal,
    headers: { Accept: "application/json" },
  });

  const contentType = response.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    throw new Error(`${url} did not return JSON (HTTP ${response.status}).`);
  }

  const body = await response.text();

  if (!body.trim()) {
    throw new Error(`${url} returned an empty response.`);
  }

  let result;

  try {
    result = JSON.parse(body);
  } catch {
    throw new Error(`${url} returned invalid JSON.`);
  }

  if (!response.ok || result?.success === false) {
    throw new Error(
      result?.message || `${url} returned HTTP ${response.status}.`,
    );
  }

  const data = result?.data ?? result;

  // The section API wraps its section payload as data.data.
  // The navbar API returns its payload directly in data.
  if (url.startsWith("/api/kliniko/") && data?.data) {
    return data.data;
  }

  return data;
}

export default function FrontEndLayout({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  const [footerData, setFooterData] = useState(null);
  const [navbarData, setNavbarData] = useState(null);

  useEffect(() => {
    if (isAdmin) return;

    const controller = new AbortController();

    async function loadLayoutData() {
      const [footerResult, navbarResult] = await Promise.allSettled([
        loadPublicData(FOOTER_API, controller.signal),
        loadPublicData(NAVBAR_API, controller.signal),
      ]);

      if (controller.signal.aborted) return;

      if (footerResult.status === "fulfilled") {
        setFooterData(footerResult.value);
      } else {
        console.error("Could not load Kliniko footer:", footerResult.reason);
      }

      if (navbarResult.status === "fulfilled") {
        setNavbarData(navbarResult.value);
      } else {
        console.error("Could not load Kliniko navbar:", navbarResult.reason);
      }
    }

    void loadLayoutData();

    return () => controller.abort();
  }, [isAdmin]);

  if (isAdmin) {
    return <main>{children}</main>;
  }
  console.log("Footer data:", footerData);
  console.log("Navbar data:", navbarData);

  return (
    <>
      <NavBar initialData={navbarData} />
      <main>{children}</main>
      <Footer footerData={footerData} navbarData={navbarData} />
    </>
  );
}
