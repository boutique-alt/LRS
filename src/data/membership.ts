export interface MembershipTier {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  feeNote: string;
  benefits: string[];
  featured?: boolean;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "corporate",
    name: "Corporate Member",
    shortTag: "Organizations & Institutions",
    description:
      "Designed for companies, firms, and institutions supporting legal awareness initiatives and seeking structured estate/legal literacy sessions for leadership and teams.",
    feeNote: "[Contribution / Fee details — Pending from LRS]",
    benefits: [
      "Institutional association with Legal Relief Society",
      "Access to LRS legal awareness literature & workshops",
      "[Additional Corporate tier benefits — Pending from LRS]",
    ],
  },
  {
    id: "patron",
    name: "Patron Member",
    shortTag: "Distinguished Supporters",
    description:
      "For senior benefactors and leaders championing LRS's mission of 'Access to Justice for All' and sustained legal education programs.",
    feeNote: "[Contribution / Fee details — Pending from LRS]",
    benefits: [
      "Recognition among LRS Patron contributors",
      "Priority access to LRS publications and paid consultation privileges",
      "[Additional Patron tier benefits — Pending from LRS]",
    ],
    featured: true,
  },
  {
    id: "associate-life",
    name: "Associate Member (Life)",
    shortTag: "Long-Term Association",
    description:
      "A lifetime membership category for advocates, tax professionals, and citizens committed to enduring participation in LRS initiatives.",
    feeNote: "[One-time Fee details — Pending from LRS]",
    benefits: [
      "Lifetime Associate affiliation with Legal Relief Society",
      "Ongoing updates on LRS seminars, articles, and publications",
      "[Additional Life Associate benefits — Pending from LRS]",
    ],
  },
  {
    id: "associate",
    name: "Associate Member",
    shortTag: "Professionals & Citizens",
    description:
      "For legal practitioners, chartered accountants, students, and active citizens collaborating with LRS awareness programs.",
    feeNote: "[Annual Fee details — Pending from LRS]",
    benefits: [
      "Participation in LRS awareness drives and seminars",
      "Access to member consultation channels",
      "[Additional Associate tier benefits — Pending from LRS]",
    ],
  },
  {
    id: "general",
    name: "General Member",
    shortTag: "Public Membership",
    description:
      "Entry-level membership welcoming citizens who wish to stay informed on wills, succession rights, and civic legal education.",
    feeNote: "[Fee / Registration details — Pending from LRS]",
    benefits: [
      "Access to General Member legal awareness consultations",
      "Updates on LRS articles and future publications",
      "[Additional General tier benefits — Pending from LRS]",
    ],
  },
];
