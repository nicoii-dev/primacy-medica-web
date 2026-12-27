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
  // TODO: Add an official Google Maps embed URL for this branch once confirmed by Primacy Medica.
  mapEmbedUrl: string | null;
};

export type Treatment = {
  id: "hemodialysis" | "hdf";
  name: string;
  shortName: string;
  summary: string;
  philhealthNote: string;
  highlights: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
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
    // TODO: Add an official Google Maps embed URL for this branch once confirmed by Primacy Medica.
    mapEmbedUrl: null,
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
    // TODO: Add an official Google Maps embed URL for this branch once confirmed by Primacy Medica.
    mapEmbedUrl: null,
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
    // TODO: Add an official Google Maps embed URL for this branch once confirmed by Primacy Medica.
    mapEmbedUrl: null,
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

export function getBranchBySlug(slug: string): Branch | undefined {
  return branches.find((branch) => branch.slug === slug);
}

export function getFullAddress(branch: Branch): string {
  return `${branch.address}, ${branch.cityLine}`;
}
