import { ServiceItem, DoctorInfo, FAQItem, Testimonial } from '../types';

export const CLINIC_INFO = {
  name: "Faizi Pets Health Clinic",
  shortName: "Faizi Pets Health Clinic",
  displayName: "Faizi Pets Health Clinic",
  tagline: "Veterinary Medicine & Surgery",
  subTagline: "Microbiology-based diagnostic care, vaccinations, surgery, and pet wellness in Bahria Town Rawalpindi.",
  address: "Commercial Dr, Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi",
  fullAddress: "Faizi Pets Health Phase 8 branch, Commercial Dr, opposite Dominion Mall, near Assetz Mart & Rafi Oil Change & Car Wash, Bahria Safari Valley Phase 8, Bahria Town, Rawalpindi, 46300, Pakistan",
  postalCode: "46300",
  phone: "0339-7111786",
  phoneFormatted: "+92 339 7111786",
  phoneRaw: "+923397111786",
  whatsappNumber: "923397111786",
  email: "info@drfaizipets.pk",
  hours: "Open 24/7 (24 Hours / 7 Days a Week)",
  googlePlaceId: "ChIJnT4UNPfz3zgRHNq8fGAYuwY",
  googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=Faizi%20Pets%20Health%20Clinic&destination_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
  googleMapsEmbedUrl: "https://www.google.com/maps?q=place_id:ChIJnT4UNPfz3zgRHNq8fGAYuwY&z=17&output=embed",
  socialLinks: {
    facebook: "https://facebook.com/DrFaiziPetsClinic",
    instagram: "https://instagram.com/DrFaiziPetsClinic",
    whatsapp: "https://wa.me/923397111786"
  }
};

export const DOCTOR_INFO: DoctorInfo = {
  id: 1,
  name: "Dr. Kalimullah Khan",
  title: "Veterinary Microbiologist & Clinic Director",
  image: "/images/webp/doctor-hero.webp",
  degrees: [
    {
      abbr: "DVM",
      full: "Doctor of Veterinary Medicine",
      institution: "University of Agriculture Faisalabad"
    },
    {
      abbr: "M.Phil",
      full: "M.Phil in Physiology",
      institution: "University of Veterinary and Animal Sciences Lahore"
    },
    {
      abbr: "PhD",
      full: "PhD in Microbiology",
      institution: "Quaid-i-Azam University (QAU)"
    }
  ],
  specialties: [
    "Veterinary Microbiology & Diagnostics",
    "Internal Medicine",
    "Vaccine & Immunization Protocols",
    "Emergency Care",
    "Soft Tissue Surgery"
  ],
  bio: "Dr. Kalimullah Khan is a Veterinary Microbiologist with over 16 years of clinical and academic experience. He leads the diagnostic approach at Faizi Pets Health Clinic, focusing on identifying underlying pathogens to inform targeted medical treatments for dogs, cats, birds, and other domestic pets.",
  experienceYears: 16,
  consultationPhilosophy: "Our clinical focus is on thorough diagnosis and clear treatment plans to ensure compassionate, effective care for your pet."
};

/**
 * Doctors array for the Doctor section.
 * Both cards use the identical DoctorCard component and styling.
 * To update a doctor's info, edit the corresponding entry below.
 * Upload the doctor's photo and set the `image` path accordingly.
 */
export const DOCTORS_INFO: DoctorInfo[] = [
  {
    ...DOCTOR_INFO,
    // Tighter crop of the same photo used in the homepage hero, so the
    // doctors card is not an exact duplicate of the hero image.
    image: "/images/webp/doctor-kalim-card.webp",
    bookingCtaLabel: "BOOK CONSULTATION WITH DR. KALIMULLAH"
  },
  {
    id: 2,
    name: "Dr. Zabaat Faizi",
    title: "Veterinary Doctor & Clinic Director",
    image: "/images/webp/doctor2.webp",
    bookingCtaLabel: "BOOK CONSULTATION",
    degrees: [
      { abbr: "DVM", full: "Doctor of Veterinary Medicine", institution: "University of Poonch Rawalakot, AJK" },
      { abbr: "MPhil", full: "MPhil in Animal Nutrition", institution: "University of Sargodha" }
    ],
    specialties: ["Veterinary Medicine", "Animal Nutrition"],
    bio: "Dr. Zabaat Faizi is a dedicated veterinary professional with a strong academic background in animal health and nutrition. After earning a Doctor of Veterinary Medicine (DVM) degree from the University of Poonch Rawalakot (AJK), Dr. Faizi pursued an MPhil in Animal Nutrition at the University of Sargodha, reflecting a commitment to advancing evidence-based veterinary care and animal well-being.",
    experienceYears: 0,
    consultationPhilosophy: "Committed to providing compassionate, science-based veterinary care while promoting the long-term health and well-being of animals."
  }
];

export const CLINIC_SERVICES: ServiceItem[] = [
  {
    id: "home-farm-visits",
    title: "Home & Farm Visits",
    subtitle: "On-Location Veterinary Care",
    iconName: "Truck",
    badge: "Now Available",
    shortDesc: "Comprehensive veterinary consultation, treatment, and vaccination delivered directly at your home or farm.",
    fullDesc: "Prefer professional care in familiar surroundings? Our veterinarian travels to your home or farm to provide complete veterinary services — from clinical consultation and diagnosis to treatment, vaccination, and emergency response where applicable. This mobile service is ideal for pets that stress during travel, households with multiple animals, and farm or livestock owners who need on-location expert care.",
    features: [
      "On-location consultation & clinical diagnosis",
      "Home vaccination & deworming programs",
      "Farm & livestock health management",
      "Treatment & medication administration",
      "Emergency care & rapid response (where applicable)"
    ],
    recommendedFrequency: "As required by your pet's health needs",
    seoTitle: "Home & Farm Veterinary Visits Rawalpindi | Faizi Pets Health Clinic",
    seoDescription: "Home and farm veterinary visits in Bahria Town and Rawalpindi: on-location consultation, diagnosis, treatment and vaccination for pets and farm animals from Faizi Pets Health Clinic, open 24/7. Call 0339-7111786.",
    keywords: ["home visit vet rawalpindi", "farm vet bahria town", "mobile veterinary service rawalpindi", "livestock treatment bahria town"],
    category: "Mobile Veterinary Services"
  },
  {
    id: "treatment-consultation",
    title: "Treatment & Consultation",
    subtitle: "Clinical Diagnosis & Medical Care",
    iconName: "Stethoscope",
    badge: "Core Service",
    shortDesc: "Health assessments, diagnostic testing, and medical treatment plans for dogs, cats, birds, and other pets.",
    fullDesc: "Our consultation department provides physical examinations, laboratory diagnostics and diagnostic evaluations. With on-site microbiology testing, treatment plans are tailored to target identified pathogens and underlying conditions. Where surgery is needed, soft tissue surgeries are performed at the clinic with post-surgery care and follow-up.",
    features: [
      "Laboratory diagnostics & pathogen testing",
      "Soft tissue surgery with post-surgery care",
      "Pathogen testing & targeted treatments",
      "Internal medicine consultations",
      "Vital sign & blood pressure monitoring",
      "Skin & allergy evaluation",
      "Puppy, kitten & senior pet care"
    ],
    recommendedFrequency: "Bi-annually or as recommended by the veterinarian",
    seoTitle: "Veterinary Consultation & Pet Treatment Rawalpindi | Faizi Pets Health Clinic",
    seoDescription: "Veterinary consultation and pet treatment in Bahria Town Phase 8, Rawalpindi, led by Dr. Kalimullah Khan (PhD Microbiology). Laboratory diagnostics, soft tissue surgery and treatment plans for dogs, cats, birds and exotic pets — open 24/7.",
    keywords: ["veterinary consultation rawalpindi", "pet treatment bahria town", "dr faizi pet consultation", "dog doctor rawalpindi", "cat treatment bahria town"],
    category: "Veterinary Clinical Services"
  },
  {
    id: "vaccination",
    title: "Vaccination & Immunization",
    subtitle: "Temperature-Controlled Storage",
    iconName: "Syringe",
    badge: "Cold-Chain System",
    shortDesc: "Rabies, DHPPi, Tricat, and core vaccines stored under strict 2°C–8°C temperature control.",
    fullDesc: "Vaccines require continuous temperature regulation to preserve efficacy. Our dedicated medical refrigeration maintains 2°C–8°C storage conditions for reliable immunization.",
    features: [
      "Canine Core 7-in-1 vaccines",
      "Feline Core 3-in-1 vaccines",
      "Rabies vaccinations",
      "Pet Health Record & Passport issuance",
      "Booster notification alerts"
    ],
    recommendedFrequency: "Annual booster or initial puppy/kitten series",
    seoTitle: "Pet Vaccination & Immunization Rawalpindi | Faizi Pets",
    seoDescription: "Dog and cat vaccination in Bahria Town, Rawalpindi with strict 2°C–8°C cold-chain storage: core 7-in-1, Tricat 3-in-1 and rabies vaccines at Faizi Pets Health Clinic, open 24/7. Call 0339-7111786.",
    keywords: ["pet vaccination rawalpindi", "dog rabies vaccine bahria town", "cat tricat vaccine rawalpindi", "pet passport bahria town"],
    category: "Preventive Care & Immunization"
  },
  {
    id: "deworming",
    title: "Deworming & Parasite Control",
    subtitle: "Internal & External Protection",
    iconName: "Bug",
    shortDesc: "Weight-calibrated deworming, flea and tick treatments, and ear mite management.",
    fullDesc: "Parasites can affect your pet's health and comfort. We provide bodyweight-calibrated treatments for internal worms, fleas, ticks, and ear mites.",
    features: [
      "Fecal testing for intestinal parasites",
      "Targeted oral deworming medication",
      "Topical flea and tick prevention",
      "Ear mite treatment and cleaning",
      "Preventive healthcare guidance"
    ],
    recommendedFrequency: "Every 3 months for adult dogs and cats",
    seoTitle: "Pet Deworming & Tick Flea Treatment Rawalpindi | Faizi Pets",
    seoDescription: "Pet deworming and flea and tick treatment in Bahria Town, Rawalpindi: weight-calibrated deworming, parasite prevention and ear mite care for dogs and cats at Faizi Pets Health Clinic, open 24/7.",
    keywords: ["dog deworming rawalpindi", "cat flea treatment bahria town", "pet tick prevention rawalpindi"],
    category: "Parasite Control & Wellness"
  },
  {
    id: "grooming",
    title: "Grooming & Hygiene",
    subtitle: "Bathing, Trimming & Coat Care",
    iconName: "Scissors",
    shortDesc: "Haircuts, medicated baths, nail trimming, and ear hygiene for dogs and cats.",
    fullDesc: "Our grooming service provides gentle bathing and grooming using suitable, medicated, or hypoallergenic shampoos tailored to your pet's skin condition.",
    features: [
      "Breed-appropriate haircuts and de-matting",
      "Medicated and hypoallergenic baths",
      "Nail clipping and paw care",
      "Ear cleaning",
      "Sanitary trimming"
    ],
    recommendedFrequency: "Every 3 to 6 weeks depending on coat type",
    seoTitle: "Pet Grooming & Medicated Baths Rawalpindi | Faizi Pets",
    seoDescription: "Dog and cat grooming in Bahria Town Phase 8, Rawalpindi: breed haircuts, medicated and hypoallergenic baths, nail trimming and ear hygiene at Faizi Pets Health Clinic. Book on WhatsApp 0339-7111786.",
    keywords: ["dog grooming bahria town", "cat grooming rawalpindi", "pet bath rawalpindi", "dog haircut bahria town"],
    category: "Grooming & Hygiene"
  },
  {
    id: "boarding",
    title: "Pet Boarding & Care",
    subtitle: "Overnight & Short-Term Stay",
    iconName: "Home",
    badge: "24/7 Veterinary Oversight",
    shortDesc: "Climate-controlled lodging with daily exercise and 24/7 veterinary supervision.",
    fullDesc: "When traveling or away, pets stay in clean, individual climate-controlled rooms with daily exercise on our outdoor lawn and continuous staff supervision.",
    features: [
      "Individual sanitized lodging",
      "Supervised outdoor exercise area",
      "Fresh water and custom feeding schedules",
      "Daily updates provided upon request",
      "On-site veterinary monitoring"
    ],
    recommendedFrequency: "Short-term & extended stay available",
    seoTitle: "24/7 Pet Boarding & Lodging Rawalpindi | Faizi Pets",
    seoDescription: "Pet boarding in Bahria Town Phase 8, Rawalpindi: clean, climate-controlled lodging with daily exercise, custom feeding and 24/7 veterinary supervision at Faizi Pets Health Clinic. Call 0339-7111786.",
    keywords: ["pet boarding rawalpindi", "dog hostel bahria town", "cat hotel rawalpindi"],
    category: "Pet Accommodations & Care"
  },
  {
    id: "food-accessories",
    title: "Pharmacy & Pet Care Products",
    subtitle: "Medicines, Diets & Supplies Available at Clinic",
    iconName: "ShoppingBag",
    shortDesc: "Veterinary medicines, prescription diets, quality pet food, and accessories in stock.",
    fullDesc: "We stock veterinary medicines, therapeutic prescription diets, supplements, quality pet food, and essential care accessories available directly at our clinic counter.",
    features: [
      "Veterinary prescription medicines & supplements",
      "Therapeutic diets (Renal, Gastrointestinal, Hypoallergenic)",
      "Quality dog & cat food brands",
      "Collars, leashes, harnesses & carriers",
      "Dental care products and toys"
    ],
    recommendedFrequency: "Available in-store during clinic hours",
    seoTitle: "Veterinary Medicines & Pet Food Rawalpindi | Faizi Pets",
    seoDescription: "Veterinary pharmacy and pet supplies in Bahria Town, Rawalpindi: prescription medicines and diets, quality pet food, supplements and accessories at Faizi Pets Health Clinic, open 24/7.",
    keywords: ["pet food bahria town", "prescription diet rawalpindi", "veterinary pharmacy rawalpindi"],
    category: "Veterinary Pharmacy & Products"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "gmap-1",
    name: "Safa Khan",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tOaVgxZzNaamRTVFVOdE1WSk1TbFZUTkc1TGNsRRAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOkNiX1g3ZjdSTUNtMVJMSlVTNG5LclE%7C%7C?hl=en",
    text: "I had a wonderful experience at Faizi Pets Health. The staff is friendly, helpful, and highly professional. They genuinely care about the health and well-being of pets and take the time to explain everything clearly. The clinic is clean, well-organized, and offers quality medicines and pet products at reasonable prices. I highly recommend Faizi Pets Health to anyone looking for trustworthy and excellent pet care. Great service, expert guidance, and outstanding customer care. Thank you",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-2",
    name: "Hamid Masood",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25ZMGJWOWxPRUpZYjNCR01UQjFkM3BhYWxOclRrRRAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOnY0bV9lOEJYb3BGMTB1d3paalNrTkE%7C%7C?hl=en",
    text: "I had an excellent experience at Faizi Pets Health Phase 8 Branch. The staff is professional, friendly, and genuinely cares about the well-being of pets. The veterinarian explained everything clearly and provided the best treatment for my pet. The clinic is clean, well-managed, and offers prompt service. Highly recommended for anyone looking for reliable pet healthcare in Rawalpindi.",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-3",
    name: "Chilli Milli",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tSaVVYSklURWhaU0ZNeVEwVXdibGhpU0VnMFZHYxAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOkRiUXJITEhZSFMyQ0UwblhiSEg0VGc%7C%7C?hl=en",
    text: "Outstanding service from start to finish. The clinic is clean, well-maintained, and the team is highly professional. They handled my pet with great care and compassion. I truly appreciate their dedication and expertise",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-4",
    name: "Chaudhry Tahir Ubaid Taj Official",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25aell6RlJiRVJOVDJkeVgweDBNMnB5WnpSd1FtYxAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOnZzYzFRbERNT2dyX0x0M2pyZzRwQmc%7C%7C?hl=en",
    text: "Excellent pet care clinic! The doctor is highly competent and caring, the environment is very clean and pleasant, and the treatment of pets is outstanding. Highly recommended if you are looking for the best care for your pets at the Phase 8 branch.",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-5",
    name: "Bhu sojhanda",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xWNlN6TlFZazl5ZG0xWVNrNWpabVprUlVSUGVXYxAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOlV6SzNQYk9ydm1YSk5jZmZkRURPeWc%7C%7C?hl=en",
    text: "Excellent pet clinic! The doctor and staff are very kind, professional, and caring. They treated my pet with great attention and explained everything clearly. The clinic is clean, service is excellent, and the prices are reasonable. Highly recommended for anyone looking for quality pet care.",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-6",
    name: "Muhammad Abbas Naqvi",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tRM1QyaHlNRXhWVG5Cak1WVmZiRWhTUW13dFowRRAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOkQ3T2hyMExVTnBjMVVfbEhSQmwtZ0E%7C%7C?hl=en",
    text: "I had a wonderful experience at Faizi Pets Health Clinic. The vets are kind, patient, and treat pets with so much love. The staff makes you feel welcome, and the clinic is neat and comfortable. A great place where you know your pet is in safe hands",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-7",
    name: "Muhammad Tasleem",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21seFgxcE1VMkpMY2pKMlgzZHFRekEyYmpCblJIYxAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOmlxX1pMU2JLcjJ2X3dqQzA2bjBnRHc%7C%7C?hl=en",
    text: "My personal experience was so good. My pet (dog) was ill and had a multiple problems but now it has got stable and recovered with good life and heath. thank you faizi pets heath clinic and professional doctors .",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-8",
    name: "Shanaver Majeed",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xsdmQxRXpOVzVQTTBkdlpuTnVOME5NWmxac1kxRRAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOllvd1EzNW5PM0dvZnNuN0NMZlZsY1E%7C%7C?hl=en",
    text: "Excellent care, friendly staff, and professional service. They treated my pet with compassion and made the whole experience stress-free. Highly recommended!",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-9",
    name: "Mano Noor",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25KaU1XWmxUM3BDVWxJdGFrVkRlWE00TkZsSVRrRRAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOnJiMWZlT3pCUlItakVDeXM4NFlITkE%7C%7C?hl=en",
    text: "Very professional and reliable clinic. They not only care about pets but also provide genuine advice. The best part is the friendly environment and excellent services.",
    reviewTime: "Google Maps Review"
  },
  {
    id: "gmap-10",
    name: "hey ridaa",
    stars: 5,
    title: "Faizi Pets Health Phase 8 branch",
    url: "https://www.google.com/maps/search/?api=1&query=Faizi%20Pets%20Health%20Phase%208%20branch&query_place_id=ChIJnT4UNPfz3zgRHNq8fGAYuwY",
    reviewUrl: "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tWTmNtNTVUalJ2YWxoNU9EUjRaa1ZOVUhSek4wRRAB!2m1!1s0x0:0x6bb18607cbcda1c!3m1!1s2@1:CAIQACodChtycF9oOkVNcm55TjRvalh5ODR4ZkVNUHRzN0E%7C%7C?hl=en",
    text: "IT WAS AN AMAZING EXPERIENCE WITH THIS CLINIC! I never trust easily but they have gained massive respect and trust from my side. They kept my cat so well during her boarding for the spaying surgery. The surgery they performed was so amazing, such a small incision, and beautifully done. They told me if the cat is on heat they will give her anti-heat injection first so that the organs are calmed down then after two days they performed the surgery, they kept my cat for 5 days ( 2 days prior surgery & 3 days post surgery ), gave her proper 3 days antibiotics and injections after her surgery during her stay. And during this wholeeee procedure, Dr. Amna kept sharing my baby's snaps with me, showing me her all day activities. Oh and the charges were realllyyy reasonable plus they gave me first time discount also! This was my first experience, and this clinic has gained a customer 💕💕💕 much love for taking care of my baby.",
    reviewTime: "Google Maps Review"
  }
];

export const FAQS: FAQItem[] = [
  {
    category: "General",
    question: "Where is Faizi Pets Health Clinic located?",
    answer: "We are located at Faizi Pets Health, Commercial Dr, Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi — opposite Dominion Mall. You can easily find us on Google Maps by searching for 'Faizi Pets Health Clinic'."
  },
  {
    category: "Emergency",
    question: "Is the clinic open for late-night pet emergencies?",
    answer: "Yes! Faizi Pets Health Clinic is open 24 Hours a Day, 7 Days a Week, 365 days a year. Our emergency team and doctor are always available on-site for immediate medical care, trauma response, or urgent consultations."
  },
  {
    category: "General",
    question: "Who leads the medical team at Faizi Pets Health Clinic?",
    answer: "Our medical team is led by Dr. Kalimullah Khan, a senior Veterinary Microbiologist with a DVM from UAF, M.Phil in Physiology from UVAS, and a PhD in Veterinary Microbiology."
  },
  {
    category: "Vaccinations",
    question: "Why is cold-chain storage important for pet vaccinations?",
    answer: "Vaccines contain live attenuated or inactivated proteins that degrade rapidly if exposed to ambient temperature. Our continuous cold-chain refrigeration keeps vaccines strictly between 2°C and 8°C, ensuring maximum immunologic protection for your pet."
  },
  {
    category: "Services",
    question: "What animals do you treat at the clinic?",
    answer: "We specialize in dogs, cats, birds, rabbits, and exotic pets, as well as providing consultation for farm animals when required."
  },
  {
    category: "Boarding",
    question: "What are the requirements for boarding my pet?",
    answer: "Pets must be fully vaccinated (with proof in their health passport) and free of fleas/ticks. We provide individual sanitized rooms, fresh water 24/7, custom feeding according to your schedule, and access to our outdoor play area."
  },
  {
    category: "Services",
    question: "How do I book an appointment or inquire about services?",
    answer: "You can click the 'Book Appointment' button on our website to send an automated WhatsApp message directly to 0339-7111786, or call us directly at any time."
  }
];
