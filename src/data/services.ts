export interface ConsultationTier {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  audience: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICES_DATA = {
  eyebrow: "Our Services",
  headline: "Pan-India Will Drafting & Estate Consultation",
  leadCopy:
    "Legal Relief Society facilitates structured, legally sound drafting of Wills by experienced advocates and professionals across India—helping individuals and families translate legal awareness into lasting protection.",
  willDraftingHighlight: {
    title: "Drafting of Will by Experienced Advocates & Professionals (Pan India)",
    description:
      "Whether you reside in Kolkata, Delhi, Mumbai, Bengaluru, or overseas as an NRI with assets in India, our panel connects you with seasoned advocates and professionals experienced in succession, taxation, trusts, and probate laws.",
    steps: [
      {
        step: "01",
        title: "Initial Consultation & Intake",
        description:
          "Share your family structure, movable & immovable assets, and succession goals through a structured confidential consultation.",
      },
      {
        step: "02",
        title: "Expert Legal Drafting",
        description:
          "Experienced advocates and professionals prepare a clear, customized Will aligned with applicable succession and tax laws.",
      },
      {
        step: "03",
        title: "Execution & Safeguard Guidance",
        description:
          "Receive practical guidance on proper attestation, witnesses, optional registration, and safe custody of the executed Will.",
      },
    ],
  },
  consultationTiers: [
    {
      id: "general",
      badge: "General Outreach",
      title: "Consultation to General Members",
      subtitle: "Introductory Legal Awareness & Will Guidance",
      audience: "Open to General Members & Citizens seeking clarity",
      highlights: [
        "Guidance on fundamentals of Will making and succession planning",
        "Clarification on common misconceptions (Nominee vs Legal Heir, Intestate risk)",
        "Direction on documentation checklist before formal Will drafting",
        "[Specific General Member consultation terms/schedule — Pending from LRS]",
      ],
      featured: false,
    },
    {
      id: "paid",
      badge: "Priority Service",
      title: "Consultation to Paid Members",
      subtitle: "Dedicated Advocate & Professional Advisory",
      audience: "For Paid, Associate, Patron & Corporate Members",
      highlights: [
        "Priority consultation scheduling with experienced advocates & professionals",
        "Comprehensive review for complex assets (HUF, Trusts, Business, NRI holdings)",
        "End-to-end coordination for Pan-India Will drafting services",
        "[Specific Paid Member fee privileges & turnaround — Pending from LRS]",
      ],
      featured: true,
    },
  ] as ConsultationTier[],
};
