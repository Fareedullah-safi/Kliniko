/* global use, db */
// Replace with your actual database name if different
use("kliniko");

db.getCollection("contents").updateOne(
  { _id: ObjectId("6b055afb9545ce82b81c54a6") },
  {
    $set: {
      section: "services",
      content: {
        badge: {
          en: "<p>OUR MEDICAL SERVICES</p>",
        },
        title: {
          en: "<p>Delivering Trusted Medical Care With Precision</p>",
        },
        bannerHeading: {
          en: "<p>Our Services</p>",
        },
        detailsBanner:
          "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop",
        detailsBannerPublicId: "kliniko/images/ua94ozb12zwp17aropoj",
        sidebarTitle: {
          en: "<p>Our Services</p>",
        },
      },
      cards: [
        {
          id: "fb960eba-536f-4c63-8832-2cdab98a07cc",
          title: {
            en: "<p>Advanced Medical Consultation</p>",
          },
          description: {
            en: "<p>Comprehensive consultations, routine examinations, and guidance for everyday health concerns.</p>",
          },
          slug: "advanced-medical-consultation",
          link: "/services/advanced-medical-consultation",
          image:
            "https://res.cloudinary.com/dbz6ftcwo/image/upload/v1795513071/kliniko/images/sr060zubjlvpvczw0qqy.svg",
          imagePublicId: "kliniko/images/sr060zubjlvpvczw0qqy",
          "image-services-details":
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Our advanced medical consultations are designed to provide patients with an in-depth, unhurried assessment of complex or multi-system health concerns. Whether you are dealing with unexplained symptoms or need a reliable second opinion, our senior physicians conduct thorough clinical reviews tailored to your individual history.</p><p>During your consultation, your clinician will review prior laboratory findings, assess your current therapy regimens, and collaborate with you on a structured, evidence-based care roadmap designed to restore lasting wellness.</p>",
          },
        },
        {
          id: "9a5452d2-cfe7-4382-8b17-b60602982fff",
          title: {
            en: "<p>Emergency &amp; Critical Care Service</p>",
          },
          description: {
            en: "<p>Thoughtful medical support for individuals and families across different stages of life.</p>",
          },
          slug: "emergency-critical-care",
          link: "/services/emergency-critical-care",
          image:
            "https://res.cloudinary.com/dbz6ftcwo/image/upload/v1795513314/kliniko/images/sm7zhk9uzx9tdoudy6yp.svg",
          imagePublicId: "kliniko/images/sm7zhk9uzx9tdoudy6yp",
          "image-services-details":
            "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Our emergency and critical care unit is equipped with advanced resuscitation technologies and manned 24/7 by board-certified emergency physicians, trauma nurses, and critical care specialists prepared for immediate triage.</p><p>From acute cardiac episodes and severe respiratory distress to urgent pediatric and trauma stabilization, we provide rapid, coordinated interventions that prioritize patient stabilization, continuous hemodynamic monitoring, and rapid transfer protocols.</p>",
          },
        },
        {
          id: "d3e9caad-6b7b-4a7a-bab3-3b4c490bd4ef",
          title: {
            en: "<p>Diagnostics &amp; Laboratory Services</p>",
          },
          description: {
            en: "<p>Accurate blood tests, imaging, ECG, and other diagnostics for timely medical decisions.</p>",
          },
          slug: "diagnostics-laboratory-services",
          link: "/services/diagnostics-laboratory-services",
          image:
            "https://res.cloudinary.com/dbz6ftcwo/image/upload/v1795513425/kliniko/images/fzqkytwj59qzv3oskask.svg",
          imagePublicId: "kliniko/images/fzqkytwj59qzv3oskask",
          "image-services-details":
            "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Equipped with state-of-the-art diagnostic platforms, our accredited laboratory provides rapid and precise biological analyses including hematology, clinical chemistry, endocrinology, and molecular diagnostics.</p><p>We prioritize minimal turnaround times and strict quality benchmarks so your primary doctor can make informed decisions promptly. Most routine test results are securely uploaded to your digital health portal within hours.</p>",
          },
        },
        {
          id: "efdd29d0-3eec-49bf-a180-675d617839bf",
          title: {
            en: "<p>General Medicine And Primary Care</p>",
          },
          description: {
            en: "<p>Our doctors provide timely checkups and essential medical guidance with complete care.</p>",
          },
          slug: "general-medicine-primary-care",
          link: "/services/general-medicine-primary-care",
          image:
            "https://res.cloudinary.com/dbz6ftcwo/image/upload/v1795513534/kliniko/images/fpig5cpzk4bvxi2bn86d.svg",
          imagePublicId: "kliniko/images/fpig5cpzk4bvxi2bn86d",
          "image-services-details":
            "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Primary care serves as the cornerstone of lifelong wellness. Our general practitioners treat acute illnesses, supervise preventive screenings, and coordinate care across various medical subspecialties whenever advanced treatment is indicated.</p><p>We focus on building strong doctor-patient relationships, taking the time to listen to your concerns, review lifestyle habits, and keep your vaccinations and seasonal checkups up to date.</p>",
          },
        },
        {
          id: "461d48a3-ced1-42de-88eb-02b9a699629e",
          title: {
            en: "<p>Cardiology Consultations</p>",
          },
          description: {
            en: "<p>Meet with a heart specialist to discuss symptoms, review previous heart tests, and plan follow-up care.</p>",
          },
          slug: "cardiology-consultations",
          link: "/services/cardiology-consultations",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/heart-pulse.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Our cardiology department delivers dedicated preventive and therapeutic solutions for coronary heart disease, hypertension, arrhythmias, and heart valve disorders. We utilize non-invasive cardiac evaluation including 12-lead ECG, echocardiograms, and Holter monitoring.</p><p>Your cardiologist will craft an individualized cardiovascular plan focusing on risk factor control, medication optimization, and lifestyle guidance designed to keep your heart healthy and strong.</p>",
          },
        },
        {
          id: "92b6d276-f27c-43ba-9eaa-3beba55f7979",
          title: {
            en: "<p>Pediatric Care</p>",
          },
          description: {
            en: "<p>Bring your child for routine checkups, growth reviews, and questions about their health and development.</p>",
          },
          slug: "pediatric-care",
          link: "/services/pediatric-care",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/baby.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>From newborn wellness evaluations through teenage transitions, our pediatric care focuses on comforting, family-centered medical support. We monitor key developmental milestones, physical growth metrics, and nutritional requirements at every stage.</p><p>Our child-friendly clinics ensure pediatric appointments are gentle, supportive, and stress-free for both parents and kids, providing vaccinations and prompt acute illness management.</p>",
          },
        },
        {
          id: "01ab5420-d601-481a-9fac-57205c81223c",
          title: {
            en: "<p>Orthopedics and Joint Care</p>",
          },
          description: {
            en: "<p>Discuss bone or joint pain, review an injury, and explore ways to get back to everyday activities.</p>",
          },
          slug: "orthopedics-joint-care",
          link: "/services/orthopedics-joint-care",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/bone.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Our orthopedic team specializes in diagnosing and treating musculoskeletal injuries, chronic osteoarthritis, tendonitis, and sports injuries affecting the knees, hips, shoulders, and spine.</p><p>We emphasize conservative care whenever possible—incorporating targeted physical therapy, joint injections, and biomechanical adjustments—before discussing advanced surgical options.</p>",
          },
        },
        {
          id: "b20a35c4-645a-44e4-bb5e-979af785962e",
          title: {
            en: "<p>Neurology Consultations</p>",
          },
          description: {
            en: "<p>Speak with a specialist about headaches, changes in sensation, or concerns affecting balance and movement.</p>",
          },
          slug: "neurology-consultations",
          link: "/services/neurology-consultations",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/brain.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Our neurology specialists offer clinical consultations for patients experiencing chronic migraines, neuropathy, tremors, cognitive changes, or movement disorders. We employ modern imaging and neuro-diagnostic tools to uncover the root causes of nerve system dysfunction.</p><p>Every patient receives a personalized management plan combining evidence-based pharmaceuticals with rehabilitation guidance aimed at preserving cognitive and motor function.</p>",
          },
        },
        {
          id: "68f48f59-b7a7-4767-b2f6-ad821b32e9f3",
          title: {
            en: "<p>Eye Care and Vision Checks</p>",
          },
          description: {
            en: "<p>Book an eye examination to review vision changes, discuss discomfort, or follow up on an eye condition.</p>",
          },
          slug: "eye-care-vision-checks",
          link: "/services/eye-care-vision-checks",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/eye.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Regular vision evaluations protect against progressive conditions like glaucoma, macular degeneration, and diabetic retinopathy. Our clinic features high-precision digital slit-lamps and retinal scanners to evaluate ocular health.</p><p>From updating corrective lens prescriptions to managing chronic dry eyes and computer eye strain, our optometry and ophthalmology specialists ensure your visual acuity remains sharp.</p>",
          },
        },
        {
          id: "dbb030ea-85d9-40ca-ba84-66e0b67ef684",
          title: {
            en: "<p>Hearing and Ear Care</p>",
          },
          description: {
            en: "<p>Have your hearing checked and discuss ear discomfort, ringing in the ears, or difficulty following conversations.</p>",
          },
          slug: "hearing-ear-care",
          link: "/services/hearing-ear-care",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/ear.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Our audiologists and ENT consultants offer audiometric evaluations, tinnitus management, and ear canal hygiene services for both children and adults experiencing hearing loss or inner ear pressure.</p><p>We assess your threshold across sound frequencies in soundproof testing environments and provide guidance on modern hearing aid technology and ear health preservation.</p>",
          },
        },
        {
          id: "924e31b9-be79-4427-8873-8aadbb590484",
          title: {
            en: "<p>Physiotherapy and Rehabilitation</p>",
          },
          description: {
            en: "<p>Work with a physiotherapist on movement, strength, and practical goals for recovery after illness or injury.</p>",
          },
          slug: "physiotherapy-rehabilitation",
          link: "/services/physiotherapy-rehabilitation",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/activity.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Reclaim strength, joint mobility, and pain-free motion with our licensed physical therapists. We combine manual therapy, targeted therapeutic exercise, and posture re-education to treat chronic back pain, post-surgical recovery, and sports injuries.</p><p>Your therapy program is customized to your personal physical milestones, ensuring you safely return to work, sports, and daily activities with confidence.</p>",
          },
        },
        {
          id: "97117baf-a15d-4dc3-8801-7582d5556398",
          title: {
            en: "<p>Diabetes Follow-Up</p>",
          },
          description: {
            en: "<p>Review your blood sugar records, discuss daily routines, and bring questions about your ongoing diabetes care.</p>",
          },
          slug: "diabetes-follow-up",
          link: "/services/diabetes-follow-up",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/droplet.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Managing Type 1 or Type 2 diabetes requires consistent guidance and regular HbA1c tracking. During routine follow-up visits, our endocrinology team evaluates glycemic patterns, tests kidney and foot health, and reviews continuous glucose monitors.</p><p>We work collaboratively with you to fine-tune insulin dosages, discuss meal planning, and prevent long-term diabetic vascular complications.</p>",
          },
        },
        {
          id: "21a41c4d-e31e-4b15-87a2-5255af988813",
          title: {
            en: "<p>Medication Reviews</p>",
          },
          description: {
            en: "<p>Go through your prescriptions and supplements with a clinician and ask questions about your medication schedule.</p>",
          },
          slug: "medication-reviews",
          link: "/services/medication-reviews",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/pill.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Polypharmacy can lead to adverse drug interactions and unnecessary side effects. Our clinical pharmacists and general practitioners provide structured medication reconciliation to ensure every prescription and over-the-counter supplement works safely together.</p><p>We simplify complicated dosage schedules, review potential contraindications, and identify opportunities to safely discontinue redundant therapies.</p>",
          },
        },
        {
          id: "8063196e-e5a0-49d2-a0e6-36fa05dd3c46",
          title: {
            en: "<p>Nutrition Counseling</p>",
          },
          description: {
            en: "<p>Discuss food preferences, meal planning, and practical nutrition goals that fit your daily routine.</p>",
          },
          slug: "nutrition-counseling",
          link: "/services/nutrition-counseling",
          image:
            "https://cdn.jsdelivr.net/npm/lucide-static@0.468.0/icons/apple.svg",
          imagePublicId: "",
          "image-services-details":
            "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop",
          "image-services-detailsPublicId": "",
          "services-details-description": {
            en: "<p>Nutrition is foundational to treating metabolic syndromes, digestive disorders, and cardiovascular risks. Our registered dietitians provide science-backed nutritional coaching tailored to your cultural food choices and lifestyle demands.</p><p>We help you build sustainable eating habits, balance macronutrients, and overcome cravings without relying on restrictive fad diets.</p>",
          },
        },
      ],
      updatedAt: new Date(),
    },
  },
);
