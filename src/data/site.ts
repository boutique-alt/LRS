export interface NavItem {
  label: string;
  href: string;
}

export interface BankDetailField {
  label: string;
  value: string;
  pending?: boolean;
}

export const SITE_INFO = {
  shortName: "LRS",
  fullName: "Legal Relief Society",
  establishedYear: "2015",
  entityType: "A Registered Trust",
  mottoPrimary: "Ethos of Justice - Education - Empowerment",
  mottoSecondary: "Access to Justice for All",
  pillars: [
    {
      title: "Legal Awareness",
      description:
        "Demystifying succession, property laws, wills, and statutory frameworks for citizens, families, and professionals across India.",
    },
    {
      title: "Access to Justice",
      description:
        "Bridging the gap between complex legal formalisms and everyday citizens through practical publications and advocate-led guidance.",
    },
    {
      title: "Cyber Security Guidance",
      description:
        "Promoting awareness around digital legacy, virtual assets, and modern legal safeguards in an increasingly connected society.",
    },
  ],
  contact: {
    address:
      "R D Kakra, Advocate, 2, India Exchange Place, 2nd Floor, R.no 16, UCO Bank Building, Infront of Jute House, Kolkata - 700001",
    cityState: "Kolkata, West Bengal • Pan-India Outreach",
    phone: "[Official Phone / Helpline — Pending]",
    email: "[Official Contact Email — Pending]",
    officeHours: "Mon – Sat: 10:30 AM – 6:30 PM",
    mapEmbedUrl: "", // Paste Google Maps Embed iframe URL when available
    mapDirectionsUrl: "", // Paste Google Maps share link when available
    pendingNotice:
      "Helpline numbers, official email, Google Maps embed link, and bank details will be updated upon client confirmation.",
  },
  bankDetails: [
    {
      label: "Account Name",
      value: "Legal Relief Society (Verify Exact Title)",
      pending: true,
    },
    {
      label: "Bank Name & Branch",
      value: "[Bank Name & Branch — Pending from LRS]",
      pending: true,
    },
    {
      label: "Account Number",
      value: "[Account Number — Pending from LRS]",
      pending: true,
    },
    {
      label: "IFSC Code",
      value: "[IFSC Code — Pending from LRS]",
      pending: true,
    },
    {
      label: "Account Type",
      value: "[Savings / Current / Trust — Pending]",
      pending: true,
    },
  ] as BankDetailField[],
  navItems: [
    { label: "Home", href: "/" },
    { label: "Vision", href: "/vision" },
    { label: "About Us", href: "/about" },
    { label: "Publication", href: "/publication" },
    { label: "FAQ", href: "/faq" },
    { label: "Services", href: "/services" },
    { label: "Membership", href: "/membership" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
};
