import { Suspense } from "react";

import KlinikoLoader from "@/app/Components/Kliniko/KlinikoLoader";
import {
  doctorHref,
  doctorSocialLinks,
  doctorText,
} from "@/Lib/Kliniko/doctorProfile";
import { getKlinikoContent } from "@/Lib/Kliniko/getKlinikoContent";

import KlinikoAbout from "./Home/KlinikoAbout";
import KlinikoAppointment from "./Home/KlinikoAppointment";
import KlinikoBlogNews from "./Home/KlinikoBlogNews";
import KlinikoCaseStudy from "./Home/KlinikoCaseStudy";
import KlinikoDoctors from "./Home/KlinikoDoctors";
import KlinikoHero from "./Home/KlinikoHero";
import KlinikoServices from "./Home/KlinikoServices";
import KlinikoTestimonials from "./Home/KlinikoTestimonials";
import KlinikoWhyChoose from "./Home/KlinikoWhyChoose";

const LOADER_DURATION = 3000;

function waitForLoader() {
  return new Promise((resolve) => setTimeout(resolve, LOADER_DURATION));
}

async function HomeContent() {
  const [cms] = await Promise.all([getKlinikoContent(), waitForLoader()]);

  const savedDoctors = (cms.doctors?.cards ?? []).filter(
    (doctor) => doctor?.id && doctorText(doctor.name),
  );

  const doctorCards = savedDoctors.map((doctor) => ({
    id: doctor.id,
    name: doctor.name,
    specialty: doctor.specialty,
    image: doctor.image,
    link: doctorHref(doctor),
    ...doctorSocialLinks(doctor),
  }));

  const doctorOptions = savedDoctors.map((doctor) => ({
    id: doctor.id,
    name: doctorText(doctor.name),
  }));

  return (
    <main className="overflow-x-hidden">
      <KlinikoHero data={cms.hero?.content ?? null} />

      <KlinikoAbout data={cms.about?.content ?? {}} />

      <KlinikoServices
        data={cms.services?.content ?? {}}
        cards={cms.services?.cards ?? []}
      />

      <KlinikoWhyChoose
        data={cms["why-choose"]?.content ?? {}}
        cards={(cms["why-choose"]?.cards ?? []).slice(0, 3)}
      />

      <KlinikoDoctors
        data={cms.doctors?.content ?? {}}
        cards={doctorCards.slice(0, 4)}
      />

      <KlinikoCaseStudy
        data={cms["case-study"]?.content ?? {}}
        cards={cms["case-study"]?.cards ?? []}
      />

      <KlinikoAppointment
        data={cms.appointment?.content ?? {}}
        doctors={doctorOptions}
      />

      <KlinikoTestimonials
        data={cms.testimonials?.content ?? {}}
        cards={cms.testimonials?.cards ?? []}
      />

      <KlinikoBlogNews
        data={cms.blog?.content ?? {}}
        cards={cms.blog?.cards ?? []}
      />
    </main>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={<KlinikoLoader mode="page" label="Loading homepage…" />}
    >
      <HomeContent />
    </Suspense>
  );
}
