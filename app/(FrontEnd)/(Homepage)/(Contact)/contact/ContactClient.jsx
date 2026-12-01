// app/(FrontEnd)/(Homepage)/(Contact)/contact/ContactClient.jsx
"use client";

import { motion } from "framer-motion";
import {
  Bandage,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  PhoneCall,
  User,
} from "lucide-react";
import { useState } from "react";

// Helper to safely render rich-text HTML or raw string
function renderRichText(field, lang = "en", fallback = "") {
  if (!field) return fallback;
  if (typeof field === "string") return field;
  return field[lang] || field.en || fallback;
}

export default function ContactClient({ footerData, lang = "en" }) {
  const content = footerData?.content || {};

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // REAL API SUBMISSION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await res.json();

      if (data.success) {
        setIsSubmitted(true);
        setFormState({
          firstName: "",
          lastName: "",
          email: "",
          service: "",
          message: "",
        });
      } else {
        alert(data.message || "Failed to submit message. Please try again.");
      }
    } catch (err) {
      alert("A connection error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // CMS Content with safe fallbacks
  const addressLabel = renderRichText(
    content.contactAddressLabel,
    lang,
    "<p>Our Location / Address</p>",
  );
  const address = renderRichText(
    content.contactAddress,
    lang,
    renderRichText(
      content.address,
      lang,
      "<p>40 Broklyn Golden Street,<br/>United State Of America</p>",
    ),
  );

  const phoneLabel = renderRichText(
    content.contactPhoneLabel,
    lang,
    "<p>Our Contact Number</p>",
  );
  const phone = renderRichText(
    content.contactPhone,
    lang,
    renderRichText(
      content.phone,
      lang,
      "<p>(000) 920-448-963<br/>(000) 920-448-999</p>",
    ),
  );

  const emailLabel = renderRichText(
    content.contactEmailLabel,
    lang,
    "<p>Our Official Email Address</p>",
  );
  const email = renderRichText(
    content.contactEmail,
    lang,
    renderRichText(
      content.email,
      lang,
      "<p>info@kliniko.com<br/>example@kliniko.com</p>",
    ),
  );

  const mapEmbedUrl =
    content.mapEmbedUrl ||
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.254363518!2d-74.1197637309489!3d40.69766374936354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s";

  return (
    <main className="w-full bg-[#fcfdfd] py-12 text-[#0c1e40] md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* --- Top Section: 3 Contact Cards + Contact Form --- */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: 3 Contact Cards with Hover Effect */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            {/* Card 1: Address */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="group relative flex cursor-pointer items-start justify-between overflow-hidden rounded-3xl border border-[#d9ebe9] bg-[#eef7f6] p-7 shadow-sm transition-all duration-300 ease-in-out hover:border-[#0c1e40] hover:bg-[#0c1e40] hover:shadow-xl"
            >
              <div className="z-10 max-w-[70%]">
                <div
                  className="text-xl leading-snug font-bold text-[#0c1e40] transition-colors duration-300 group-hover:text-white [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: addressLabel }}
                />
                <div
                  className="mt-3 text-sm leading-relaxed text-[#4b5b6d] transition-colors duration-300 group-hover:text-gray-200 [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: address }}
                />
              </div>

              {/* Icon Badge */}
              <div className="z-10 flex h-13 w-13 items-center justify-center rounded-2xl border border-[#0d9990]/20 bg-white text-[#0c1e40] shadow-sm transition-all duration-300 group-hover:border-transparent group-hover:bg-[#4b57ee] group-hover:text-white">
                <MapPin className="h-6 w-6" />
              </div>

              {/* Watermark Icon */}
              <MapPin className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 text-[#0d9990]/10 transition-colors duration-300 group-hover:text-white/5" />
            </motion.div>

            {/* Card 2: Phone */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.08 }}
              className="group relative flex cursor-pointer items-start justify-between overflow-hidden rounded-3xl border border-[#d9ebe9] bg-[#eef7f6] p-7 shadow-sm transition-all duration-300 ease-in-out hover:border-[#0c1e40] hover:bg-[#0c1e40] hover:shadow-xl"
            >
              <div className="z-10 max-w-[70%]">
                <div
                  className="text-xl leading-snug font-bold text-[#0c1e40] transition-colors duration-300 group-hover:text-white [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: phoneLabel }}
                />
                <div
                  className="mt-3 text-sm leading-relaxed text-[#4b5b6d] transition-colors duration-300 group-hover:text-gray-200 [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: phone }}
                />
              </div>

              <div className="z-10 flex h-13 w-13 items-center justify-center rounded-2xl border border-[#0d9990]/20 bg-white text-[#0c1e40] shadow-sm transition-all duration-300 group-hover:border-transparent group-hover:bg-[#4b57ee] group-hover:text-white">
                <PhoneCall className="h-6 w-6" />
              </div>

              <PhoneCall className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 text-[#0d9990]/10 transition-colors duration-300 group-hover:text-white/5" />
            </motion.div>

            {/* Card 3: Email */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.16 }}
              className="group relative flex cursor-pointer items-start justify-between overflow-hidden rounded-3xl border border-[#d9ebe9] bg-[#eef7f6] p-7 shadow-sm transition-all duration-300 ease-in-out hover:border-[#0c1e40] hover:bg-[#0c1e40] hover:shadow-xl"
            >
              <div className="z-10 max-w-[70%]">
                <div
                  className="text-xl leading-snug font-bold text-[#0c1e40] transition-colors duration-300 group-hover:text-white [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: emailLabel }}
                />
                <div
                  className="mt-3 text-sm leading-relaxed text-[#4b5b6d] transition-colors duration-300 group-hover:text-gray-200 [&>p]:m-0"
                  dangerouslySetInnerHTML={{ __html: email }}
                />
              </div>

              <div className="z-10 flex h-13 w-13 items-center justify-center rounded-2xl border border-[#0d9990]/20 bg-white text-[#0c1e40] shadow-sm transition-all duration-300 group-hover:border-transparent group-hover:bg-[#4b57ee] group-hover:text-white">
                <Mail className="h-6 w-6" />
              </div>

              <Mail className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 text-[#0d9990]/10 transition-colors duration-300 group-hover:text-white/5" />
            </motion.div>
          </div>

          {/* Right Column: "Get In Touch" Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-[#d9ebe9] bg-[#f2f7f6] p-8 sm:p-12 lg:col-span-8"
          >
            <div className="mb-8 text-center">
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0d9990] uppercase">
                <Bandage className="h-4 w-4 rotate-45" />
                <span>Contact Us</span>
                <Bandage className="h-4 w-4 -rotate-45" />
              </div>
              <h2 className="text-3xl font-extrabold text-[#0c1e40] sm:text-4xl">
                Get In Touch
              </h2>
            </div>

            {isSubmitted ? (
              <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
                <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-600" />
                <h3 className="text-xl font-bold text-[#0c1e40]">
                  Message Sent!
                </h3>
                <p className="mt-1 text-gray-600">
                  Thank you. We will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-5 inline-block cursor-pointer text-xs font-semibold text-[#0d9990] underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* First Name */}
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="First Name"
                      value={formState.firstName}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          firstName: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-10 text-sm text-[#0c1e40] placeholder-gray-400 transition-colors focus:border-[#4b57ee] focus:bg-[#eaf1ff] focus:outline-none"
                    />
                    <User className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  </div>

                  {/* Last Name */}
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Last Name"
                      value={formState.lastName}
                      onChange={(e) =>
                        setFormState({ ...formState, lastName: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-10 text-sm text-[#0c1e40] placeholder-gray-400 transition-colors focus:border-[#4b57ee] focus:bg-[#eaf1ff] focus:outline-none"
                    />
                    <User className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Email */}
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-10 text-sm text-[#0c1e40] placeholder-gray-400 transition-colors focus:border-[#4b57ee] focus:bg-[#eaf1ff] focus:outline-none"
                    />
                    <Mail className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  </div>

                  {/* Service Selection */}
                  <div className="relative">
                    <select
                      value={formState.service}
                      onChange={(e) =>
                        setFormState({ ...formState, service: e.target.value })
                      }
                      className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-10 text-sm text-[#4b5b6d] transition-colors focus:border-[#4b57ee] focus:bg-[#eaf1ff] focus:outline-none"
                    >
                      <option value="">Select Service</option>
                      <option value="Dental Consultation">
                        Dental Consultation
                      </option>
                      <option value="Cardiology">Cardiology</option>
                      <option value="General Checkup">General Checkup</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Neurology">Neurology</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    rows={4}
                    required
                    placeholder="Message here..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white p-4 text-sm text-[#0c1e40] placeholder-gray-400 transition-colors focus:border-[#4b57ee] focus:bg-[#eaf1ff] focus:outline-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0c1e40] py-4 font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#142850] disabled:opacity-75"
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* --- Bottom Section: Full-Width Embedded Map --- */}
        {mapEmbedUrl && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-12 h-[450px] w-full overflow-hidden rounded-3xl border border-[#d9ebe9] bg-gray-100 shadow-sm"
          >
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location Map"
              className="h-full w-full"
            />
          </motion.div>
        )}
      </div>
    </main>
  );
}
