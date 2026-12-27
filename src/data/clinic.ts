export type BranchSlug = "agusan-puerto" | "uptown" | "initao";

export type Branch = {
  slug: BranchSlug;
  name: string;
  shortName: string;
  address: string;
  cityLine: string;
  locality: string;
  region: string;
  postalCode: string;
  phone: string;
  phoneTel: string;
  email: string;
  // TODO: Confirm the official operating days and shift schedule for this branch with Primacy Medica before publishing.
  shiftSchedule: string;
  // TODO: Confirm the exact clinic pin with Primacy Medica; these free OpenStreetMap embeds are centered on the verified street/area.
  mapEmbedUrl: string;
  mapLinkUrl: string;
};

export type Treatment = {
  id: "hemodialysis" | "hdf";
  name: string;
  shortName: string;
  summary: string;
  philhealthNote: string;
  highlights: string[];
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FacilityImage = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export type ChecklistSection = {
  title: string;
  items: string[];
};

export type QuickGuideItem = {
  title: string;
  description: string;
};

export const clinic = {
  name: "Primacy Medica Dialysis Center",
  status:
    "DOH-licensed and PhilHealth-accredited freestanding dialysis clinics in Cagayan de Oro City and Misamis Oriental",
  description:
    "Primacy Medica Dialysis Center provides standard hemodialysis and HDF dialysis in Cagayan de Oro City and Misamis Oriental, with DOH-licensed and PhilHealth-accredited freestanding clinics and B. Braun Dialog+ machines.",
  domain: "primacymedica.com",
  facebookUrl: "https://www.facebook.com/PrimacyMedica?mibextid=ZbWKwL",
  healthspaceUrl: "https://healthspace.ph",
  equipment: "B. Braun Dialog+ machines",
  areaServed: ["Cagayan de Oro City", "Misamis Oriental"],
} as const;

export const branches: Branch[] = [
  {
    slug: "agusan-puerto",
    name: "Agusan-Puerto",
    shortName: "Agusan-Puerto",
    address: "Citi Cycle Plaza Bldg, Tin-ao, Agusan, Puerto",
    cityLine: "Cagayan de Oro City, 9000 Misamis Oriental",
    locality: "Cagayan de Oro City",
    region: "Misamis Oriental",
    postalCode: "9000",
    phone: "0917 116 9107",
    phoneTel: "+639171169107",
    email: "pmdcpuerto@gmail.com",
    // TODO: Confirm the official operating days and shift schedule for this branch with Primacy Medica before publishing.
    shiftSchedule:
      "Schedule to be confirmed with the clinic. Please call or message the branch before visiting.",
    // TODO: Confirm the exact clinic pin with Primacy Medica; this free OpenStreetMap embed is centered on Tin-ao, Puerto.
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=124.7408%2C8.4928%2C124.7528%2C8.5008&layer=mapnik&marker=8.4968144%2C124.7467625",
    mapLinkUrl:
      "https://www.openstreetmap.org/?mlat=8.4968144&mlon=124.7467625#map=16/8.4968144/124.7467625",
  },
  {
    slug: "uptown",
    name: "Uptown (Upper Carmen)",
    shortName: "Uptown",
    address: "Masterson Avenue, Carmen",
    cityLine: "Cagayan de Oro City, 9000 Misamis Oriental",
    locality: "Cagayan de Oro City",
    region: "Misamis Oriental",
    postalCode: "9000",
    phone: "0960 379 4000",
    phoneTel: "+639603794000",
    email: "pmdccarmen@gmail.com",
    // TODO: Confirm the official operating days and shift schedule for this branch with Primacy Medica before publishing.
    shiftSchedule:
      "Schedule to be confirmed with the clinic. Please call or message the branch before visiting.",
    // TODO: Confirm the exact clinic pin with Primacy Medica; this free OpenStreetMap embed is centered on Masterson Avenue, Upper Carmen.
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=124.6200%2C8.4630%2C124.6340%2C8.4735&layer=mapnik&marker=8.4683175%2C124.6270744",
    mapLinkUrl:
      "https://www.openstreetmap.org/?mlat=8.4683175&mlon=124.6270744#map=16/8.4683175/124.6270744",
  },
  {
    slug: "initao",
    name: "Initao",
    shortName: "Initao",
    address: "Zone 2, Butuan - Cagayan de Oro - Iligan Road, Pagahan",
    cityLine: "Initao, 9022 Misamis Oriental",
    locality: "Initao",
    region: "Misamis Oriental",
    postalCode: "9022",
    phone: "0961 842 6895",
    phoneTel: "+639618426895",
    email: "pmdc.initao@primacymedica.com",
    // TODO: Confirm the official operating days and shift schedule for this branch with Primacy Medica before publishing.
    shiftSchedule:
      "Schedule to be confirmed with the clinic. Please call or message the branch before visiting.",
    // TODO: Confirm the exact clinic pin with Primacy Medica; this free OpenStreetMap embed is centered on Pagahan, Initao.
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=124.2760%2C8.4480%2C124.2960%2C8.4650&layer=mapnik&marker=8.4564261%2C124.2859597",
    mapLinkUrl:
      "https://www.openstreetmap.org/?mlat=8.4564261&mlon=124.2859597#map=16/8.4564261/124.2859597",
  },
];

export const treatments: Treatment[] = [
  {
    id: "hemodialysis",
    name: "Standard hemodialysis",
    shortName: "Hemodialysis",
    summary:
      "Standard hemodialysis is covered under the PhilHealth package with no enrollment fee.",
    philhealthNote: "Covered under the PhilHealth package with no enrollment fee.",
    highlights: [
      "Covered under the PhilHealth package",
      "No enrollment fee",
      "Provided at DOH-licensed, PhilHealth-accredited freestanding clinics",
    ],
  },
  {
    id: "hdf",
    name: "HDF dialysis",
    shortName: "HDF dialysis",
    summary: "HDF dialysis is available for a low additional fee.",
    philhealthNote: "Available for a low additional fee.",
    highlights: [
      "Available as an HDF option",
      "Low additional fee applies",
      "Ask the branch to confirm availability and scheduling",
    ],
  },
];

export const services: ServiceItem[] = [
  {
    title: "Standard hemodialysis",
    description:
      "Outpatient dialysis performed on B. Braun Dialog+ machines with DF filters, covered under the PhilHealth outpatient hemodialysis package (up to 156 sessions per calendar year for eligible CKD5 patients) with no enrollment fee and zero session co-payment.",
  },
  {
    title: "Hemodiafiltration (HDF)",
    description:
      "Advanced convective-and-diffusive dialysis run on B. Braun Dialog+ machines for a low additional fee per session.",
  },
  {
    title: "Internal medicine",
    description:
      "Listed as a facility service alongside the dialysis unit on HealthSpace Philippines.",
  },
  {
    title: "Body composition analysis",
    description:
      "Offered via an on-site Body Composition Analyzer (introduced at the Puerto branch) to help assess fluid and body status.",
  },
  {
    title: "Ultrapure water treatment",
    description:
      "Supported by a Double Pass Reverse Osmosis (RO) system supplying ultrapure water for dialysis sessions.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Is Primacy Medica licensed and accredited?",
    answer:
      "Yes. Primacy Medica Dialysis Center operates DOH-licensed and PhilHealth-accredited freestanding dialysis clinics in Cagayan de Oro City and Misamis Oriental.",
  },
  {
    question: "What dialysis treatments are available?",
    answer:
      "Primacy Medica offers standard hemodialysis and HDF dialysis. Standard hemodialysis is covered under the PhilHealth package with no enrollment fee. HDF dialysis is available for a low additional fee.",
  },
  {
    question: "What machines does the clinic use?",
    answer:
      "Primacy Medica uses B. Braun Dialog+ machines for dialysis treatment.",
  },
  {
    question: "Which branch should I contact?",
    answer:
      "Choose the branch closest to you: Agusan-Puerto, Uptown (Upper Carmen), or Initao. Each branch page includes direct call, email, and Facebook contact options.",
  },
  {
    question: "Do I need to pay an enrollment fee for standard hemodialysis?",
    answer:
      "Standard hemodialysis is covered under the PhilHealth package with no enrollment fee. For personal coverage questions and current requirements, please confirm with your chosen branch.",
  },
];

export const facilityImages: FacilityImage[] = [
  {
    src: "/images/facility_1.jpg",
    alt: "Primacy Medica dialysis facility interior with dialysis chairs and equipment",
    title: "Comfortable treatment area",
    description: "A clean, calm space designed for patient comfort during dialysis sessions.",
  },
  {
    src: "/images/facility_2.jpg",
    alt: "Primacy Medica dialysis machines and care area",
    title: "B. Braun Dialog+ machines",
    description: "Dialysis care supported by B. Braun Dialog+ machines in a monitored setting.",
  },
  {
    src: "/images/facility_3.jpg",
    alt: "Primacy Medica clinic facility area",
    title: "Welcoming clinic environment",
    description: "A freestanding clinic environment serving patients in CDO and Misamis Oriental.",
  },
];

export const checklistSections: ChecklistSection[] = [
  {
    title: "Before you contact the branch",
    items: [
      "Choose the branch most convenient for you (Agusan-Puerto, Uptown, or Initao).",
      "Prepare a short note about your preferred schedule and whether you need hemodialysis or HDF dialysis.",
      "Have a list of questions ready, such as slot availability and what documents to bring.",
      "If you are transferring, note your current dialysis schedule and branch details.",
    ],
  },
  {
    title: "Documents and details to confirm",
    items: [
      "Ask the branch which PhilHealth documents or member details are needed for your visit.",
      "Bring any doctor’s referral, prescription, or treatment instructions you already have.",
      "Bring a valid personal ID and any clinic documents requested by the branch.",
      "Confirm if there are branch-specific requirements for new or transferring patients.",
    ],
  },
  {
    title: "On the day of your visit",
    items: [
      "Arrive early enough to confirm your slot and complete any paperwork.",
      "Bring your personal essentials for treatment as advised by the clinic.",
      "Confirm your next schedule before leaving, if applicable.",
      "Ask the staff if anything is unclear—clinic staff can guide you on the next steps.",
    ],
  },
];

export const philhealthQuickGuide: QuickGuideItem[] = [
  {
    title: "Standard hemodialysis",
    description: "Covered under the PhilHealth package with no enrollment fee.",
  },
  {
    title: "HDF dialysis",
    description: "Available for a low additional fee.",
  },
  {
    title: "Before you visit",
    description: "Contact the branch to confirm schedule, slot availability, and the documents you should bring.",
  },
];

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `https://${clinic.domain}/#organization`,
      name: clinic.name,
      url: `https://${clinic.domain}/`,
      sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
      email: "pmdc.initao@primacymedica.com",
    },
    ...branches.map((branch) => ({
      "@type": "MedicalClinic",
      "@id": `https://${clinic.domain}/branches/${branch.slug}/#clinic`,
      name: `${clinic.name} - ${branch.name}`,
      description: clinic.status,
      url: `https://${clinic.domain}/branches/${branch.slug}/`,
      telephone: branch.phone,
      email: branch.email,
      medicalSpecialty: "Dialysis",
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.address,
        addressLocality: branch.locality,
        addressRegion: branch.region,
        postalCode: branch.postalCode,
        addressCountry: "PH",
      },
      parentOrganization: {
        "@id": `https://${clinic.domain}/#organization`,
      },
      sameAs: [clinic.facebookUrl, clinic.healthspaceUrl],
      areaServed: clinic.areaServed,
    })),
  ],
};

export function getBranchBySlug(slug: string): Branch | undefined {
  return branches.find((branch) => branch.slug === slug);
}

export function getFullAddress(branch: Branch): string {
  return `${branch.address}, ${branch.cityLine}`;
}
