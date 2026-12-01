import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  X,
  ZoomIn,
} from "lucide-react";
import * as motion from "motion/react-client";
import { cookies } from "next/headers";
import Script from "next/script";
import { Suspense } from "react";
import sanitizeHtml from "sanitize-html";

import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import RouteBanner from "@/app/Components/Kliniko/RouteBanner";
import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";

const ring =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159BAE]";
const control =
  "absolute z-10 grid size-12 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white [&[hidden]]:hidden";

function text(field, locale) {
  const values = typeof field === "string" ? { en: field } : field || {};
  const entries = new Map(
    Object.entries(values).map(([k, v]) => [k.toLowerCase(), v]),
  );
  const codes = [];
  let code = locale.toLowerCase();
  while (code) {
    codes.push(code);
    const end = code.lastIndexOf("-");
    if (end < 0) break;
    code = code.slice(0, end);
  }
  for (const key of [...codes, "en"]) {
    const value = entries.get(key);
    if (typeof value !== "string") continue;
    const clean = sanitizeHtml(
      value.replace(/<br\b[^>]*>|<\/(?:p|div|li|h[1-6])>/gi, " "),
      {
        allowedTags: [],
        allowedAttributes: {},
      },
    )
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
    if (clean) return clean;
  }
  return "";
}

function imageUrl(image) {
  const value = typeof image === "string" ? image : image?.url;
  if (typeof value !== "string") return "";
  const url = value.trim();
  if (/[\\\u0000-\u001f]/.test(url)) return "";
  if (/^\/(?!\/)/.test(url)) return url;
  try {
    const parsed = new URL(url);
    return ["https:", "http:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

// Fixed browser code. All CMS values travel through React-rendered attributes.
const interactions = `
if (!customElements.get("kliniko-album-browser")) {
  customElements.define("kliniko-album-browser", class extends HTMLElement {
    connectedCallback() {
      this.listeners = new AbortController();
      const options = { signal: this.listeners.signal };
      const dialog = () => this.querySelector("dialog");

      this.addEventListener("click", event => {
        const button = event.target.closest?.("button");
        if (button?.hasAttribute("data-album")) {
          const panel = this.querySelectorAll("[data-panel]")[Number(button.dataset.album)];
          if (!panel) return;
          this.albumButton = button;
          this.panel = panel;
          this.querySelector("[data-list]").hidden = true;
          panel.hidden = false;
          for (const img of panel.querySelectorAll("img[data-src]")) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
          }
          panel.querySelector("[data-back]").focus();
          this.scrollIntoView({ block: "start" });
        } else if (button?.hasAttribute("data-back")) {
          this.panel.hidden = true;
          this.panel = null;
          this.querySelector("[data-list]").hidden = false;
          this.albumButton.focus();
        } else if (button?.hasAttribute("data-photo")) {
          this.photos = [...this.panel.querySelectorAll("[data-photo]")];
          this.trigger = button;
          this.show(this.photos.indexOf(button));
          dialog().setAttribute("aria-label", this.panel.querySelector("h2").textContent);
          for (const arrow of dialog().querySelectorAll("[data-step]")) {
            arrow.hidden = this.photos.length < 2;
          }
          dialog().showModal();
          this.oldOverflow = document.body.style.overflow;
          document.body.style.overflow = "hidden";
          dialog().querySelector("[data-close]").focus();
        } else if (button?.hasAttribute("data-step")) {
          this.move(Number(button.dataset.step));
        } else if (button?.hasAttribute("data-close") || event.target === dialog()) {
          dialog().close();
        }
      }, options);

      this.addEventListener("keydown", event => {
        if (!dialog()?.open || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const forward = event.key === "ArrowRight" ? 1 : -1;
        this.move(getComputedStyle(this).direction === "rtl" ? -forward : forward);
      }, options);

      this.addEventListener("close", () => {
        this.unlock();
        if (this.trigger?.isConnected) this.trigger.focus({ preventScroll: true });
      }, { ...options, capture: true });

      this.addEventListener("error", event => {
        if (event.target instanceof HTMLImageElement) event.target.hidden = true;
      }, { ...options, capture: true });

      for (const img of this.querySelectorAll("img[src]")) {
        if (img.complete && !img.naturalWidth) img.hidden = true;
      }
    }

    disconnectedCallback() {
      this.listeners?.abort();
      this.unlock();
    }

    unlock() {
      if (this.oldOverflow === undefined) return;
      document.body.style.overflow = this.oldOverflow;
      this.oldOverflow = undefined;
    }

    move(step) {
      const count = this.photos.length;
      this.show((this.index + step + count) % count);
    }

    show(index) {
      this.index = index;
      const button = this.photos[index];
      const img = this.querySelector("[data-full]");
      img.hidden = false;
      img.alt = button.getAttribute("aria-label");
      img.src = button.querySelector("img").src;
      const format = new Intl.NumberFormat(this.lang);
      this.querySelector("output").textContent =
        format.format(index + 1) + " / " + format.format(this.photos.length);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        img.getAnimations().forEach(animation => animation.cancel());
        img.animate([{ opacity: 0.7 }, { opacity: 1 }], { duration: 160 });
      }
    }
  });
}
`;

function Heading({ title, subtitle }) {
  return (
    <>
      <h2
        dir="auto"
        className="mb-3 text-3xl font-extrabold tracking-tight text-[var(--foreground,#111827)] sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p
          dir="auto"
          className="mx-auto max-w-2xl font-medium text-[var(--muted,#6b7280)]"
        >
          {subtitle}
        </p>
      )}
    </>
  );
}

function Cover({ album, index }) {
  return (
    <button
      type="button"
      data-album={index}
      aria-controls={`album-panel-${index}`}
      className={`group relative aspect-[4/3] overflow-hidden rounded-3xl border border-[var(--border,#e5e7eb)] bg-[#162a34] text-start shadow-md transition-shadow hover:shadow-2xl motion-safe:transition-all motion-safe:duration-500 motion-safe:hover:-translate-y-2 ${ring}`}
    >
      <ImageIcon
        aria-hidden="true"
        className="absolute inset-0 m-auto size-10 text-white/35"
      />
      {album.cover && (
        <>
          <img
            src={album.cover}
            alt=""
            loading={index < 2 ? "eager" : "lazy"}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-xl"
          />
          <img
            src={album.cover}
            alt=""
            loading={index < 2 ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        </>
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
      />
      <span className="absolute inset-x-0 bottom-0 block p-6 text-white">
        <span
          dir="auto"
          className="block text-2xl font-bold tracking-tight drop-shadow-md"
        >
          {album.title}
        </span>
        {album.subtitle && (
          <span dir="auto" className="mt-1 line-clamp-2 text-xs text-white/85">
            {album.subtitle}
          </span>
        )}
      </span>
    </button>
  );
}

function AlbumPanel({ album, index, numbers }) {
  return (
    <section id={`album-panel-${index}`} data-panel="" hidden>
      <header className="mb-10 text-center">
        <button
          type="button"
          data-back=""
          aria-label="Back to albums"
          className={`mb-4 inline-grid size-11 place-items-center rounded-xl border border-[var(--border,#e5e7eb)] bg-[var(--surface,#fff)] text-[var(--accent,#1e8a8a)] shadow-sm hover:bg-[var(--accent,#1e8a8a)] hover:text-white ${ring}`}
        >
          <ArrowLeft size={18} aria-hidden="true" className="rtl:rotate-180" />
        </button>
        <Heading title={album.title} subtitle={album.subtitle} />
      </header>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
        {album.photos.map((photo, i) => (
          <button
            key={`${i}-${photo.url}`}
            type="button"
            data-photo=""
            aria-haspopup="dialog"
            aria-label={
              photo.alt || `${album.title} · ${numbers.format(i + 1)}`
            }
            className={`group relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 shadow-sm hover:shadow-2xl motion-safe:transition-all motion-safe:duration-500 motion-safe:hover:-translate-y-1 dark:bg-gray-800 ${ring}`}
          >
            <ImageIcon
              aria-hidden="true"
              className="absolute inset-0 m-auto text-gray-400"
            />
            <img
              data-src={photo.url}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <ZoomIn
                size={40}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-white drop-shadow-lg"
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Lightbox() {
  return (
    <dialog
      aria-label="Photo viewer"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black/95 p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-md open:flex open:items-center open:justify-center"
    >
      <button
        type="button"
        data-close=""
        aria-label="Close photo"
        className={`${control} end-4 top-4 sm:end-6 sm:top-6`}
      >
        <X size={32} aria-hidden="true" />
      </button>
      <button
        type="button"
        data-step="-1"
        aria-label="Previous photo"
        className={`${control} start-2 top-1/2 -translate-y-1/2 lg:start-8`}
      >
        <ChevronLeft
          size={44}
          strokeWidth={1.5}
          aria-hidden="true"
          className="rtl:rotate-180"
        />
      </button>
      <button
        type="button"
        data-step="1"
        aria-label="Next photo"
        className={`${control} end-2 top-1/2 -translate-y-1/2 lg:end-8`}
      >
        <ChevronRight
          size={44}
          strokeWidth={1.5}
          aria-hidden="true"
          className="rtl:rotate-180"
        />
      </button>
      <ImageIcon
        aria-hidden="true"
        className="pointer-events-none absolute -z-0 size-10 text-white/30"
      />
      <img
        data-full=""
        alt=""
        className="relative max-h-[85dvh] max-w-[90vw] rounded-xl object-contain shadow-2xl select-none"
      />
      <output
        dir="ltr"
        className="pointer-events-none absolute bottom-6 text-sm font-semibold tracking-[0.2em] text-white/70"
      />
    </dialog>
  );
}

async function AlbumsContent() {
  const [cms, store] = await Promise.all([getKlinikoContent(), cookies()]);
  let locale = "en";
  try {
    locale =
      Intl.getCanonicalLocales(store.get("site-language")?.value || "en")[0] ||
      "en";
  } catch {
    // Older cookies may contain an invalid language code.
  }

  const section = cms.albums ?? {};
  const content = section.content ?? {};
  const numbers = new Intl.NumberFormat(locale);
  const albums = (Array.isArray(section.cards) ? section.cards : [])
    .filter((card) => card?.id)
    .map((card) => {
      const photos = (Array.isArray(card.images) ? card.images : [])
        .map((image) => ({
          url: imageUrl(image),
          alt: text(image?.alt, locale),
        }))
        .filter((photo) => photo.url);
      return {
        id: String(card.id),
        title: text(card.title, locale),
        subtitle: text(card.subtitle, locale),
        cover: imageUrl(card.coverImage) || photos[0]?.url || "",
        photos,
      };
    });

  return (
    <main className="min-h-screen bg-[var(--background,#f9fafb)]">
      <RouteBanner image={imageUrl(content.bannerImage)} />
      <kliniko-album-browser
        lang={locale}
        className="block scroll-mt-24 px-4 pt-6 pb-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-[90rem]">
          <div data-list="">
            <header className="mb-10 text-center">
              <Heading
                title={text(content.title, locale)}
                subtitle={text(content["sub-title"], locale)}
              />
            </header>
            <motion.div
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-6 motion-reduce:opacity-100! sm:grid-cols-2 lg:grid-cols-3 xl:gap-8"
            >
              {albums.map((album, index) => (
                <Cover key={album.id} album={album} index={index} />
              ))}
            </motion.div>
          </div>
          {albums.map((album, index) => (
            <AlbumPanel
              key={album.id}
              album={album}
              index={index}
              numbers={numbers}
            />
          ))}
        </div>
        <Lightbox />
      </kliniko-album-browser>
      <Script id="kliniko-album-browser-v1" strategy="afterInteractive">
        {interactions}
      </Script>
    </main>
  );
}

export default function AlbumsPage() {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading Albums..." />}
    >
      <AlbumsContent />
    </Suspense>
  );
}
