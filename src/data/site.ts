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
  bookOrderFormUrl: "https://forms.gle/wf3Fin4qWBb7URt69",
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
      "2, India Exchange Place, 2nd Floor, Room No. 16, Kolkata - 700001",
    addressLandmark:
      "UCO Bank Building (Infront of Jute House) • C/o R. D. Kakra, Advocate",
    cityState: "Kolkata, West Bengal • Pan-India Outreach",
    phone: "033-40064477",
    phoneSummary: "033-40064477 • +91 98310 52151",
    mobileNumbers: ["9831052151", "9831725033", "7980828838"],
    email: "legalreliefsociety@gmail.com",
    officeHours: "Mon – Sat: 10:30 AM – 6:30 PM",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=2,+India+Exchange+Place,+Kolkata,+West+Bengal+700001&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=2+India+Exchange+Place+Kolkata+700001",
    panNumber: "AABTL2380D",
    upiId: "QR919831725033-0099@unionbankofindia",
    upiQrImage: "/images/lrs-upi-qr.png",
  },
  bankDetails: [
    {
      label: "Account Name",
      value: "Legal Relief Society",
    },
    {
      label: "Bank Name & Branch",
      value: "Union Bank of India — Ezra Street Branch, Kolkata",
    },
    {
      label: "Account Number",
      value: "007011010000099",
    },
    {
      label: "IFSC Code",
      value: "UBIN0800708",
    },
    {
      label: "Trust PAN Number",
      value: "AABTL2380D",
    },
    {
      label: "BHIM / UPI ID",
      value: "QR919831725033-0099@unionbankofindia",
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
