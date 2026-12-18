export interface PressClipping {
  id: string;
  publication: string;
  section: string;
  date: string;
  title: string;
  authorOrReviewer: string;
  summary: string;
  image: string;
}

export const PRESS_CLIPPINGS: PressClipping[] = [
  {
    id: "sanmarg-oct-18",
    publication: "Sanmarg Ravivariya",
    section: "Dharm Marg • Book Review",
    date: "18 October 2026",
    title:
      "जीवन की जिम्मेदारी और संपत्ति संरक्षण का मार्गदर्शक है 'विल्स एंड बीक्वेस्ट्स - विजन टू एक्शन'",
    authorOrReviewer: "Reviewed by Om Prakash Mishra",
    summary:
      "Detailed review of Legal Relief Society's publication 'Wills & Bequests: Vision to Action' (₹900), highlighting the 'Sixth Rule of Life — Write a Will before passing', the crucial distinction between a Nominee and Legal Owner, and the 19-chapter practical structure with specimen Will drafts.",
    image: "/images/press-sanmarg-oct18.jpg",
  },
  {
    id: "sanmarg-nov-01",
    publication: "Sanmarg Ravivariya",
    section: "विरासत और विधान एवं कानूनी सुरक्षा • Part 1",
    date: "1 November 2026",
    title: "वसीयत और वसीयतनामा — 1: रियासतों का इतिहास, कानूनी परिभाषा और प्रकार",
    authorOrReviewer: "By R. D. Kakra, Advocate, Calcutta High Court",
    summary:
      "Traces the evolution to the Indian Succession Act, 1925, explains Section 2(h) definition of a Will and Unprivileged Wills under Section 63, and covers Joint Wills, Mutual Wills, Contingent Wills, and Living Wills / Advance Medical Directives (AMD).",
    image: "/images/press-sanmarg-nov01.jpg",
  },
  {
    id: "sanmarg-nov-08",
    publication: "Sanmarg Ravivariya",
    section: "विरासत और विधान एवं कानूनी सुरक्षा • Part 2",
    date: "8 November 2026",
    title: "वसीयत और वसीयतनामा — 2: बिना वसीयत मृत्यु का दर्द और परिवारिक संकट",
    authorOrReviewer: "By R. D. Kakra, Advocate, Calcutta High Court",
    summary:
      "Reflects on post-COVID lessons, over ₹2,25,000 crore lying unclaimed in the Investor Education and Protection Fund (IEPF), and the real financial, banking, insurance, and mutation hardships families face after intestate deaths.",
    image: "/images/press-sanmarg-nov08.jpg",
  },
  {
    id: "sanmarg-nov-22",
    publication: "Sanmarg Ravivariya",
    section: "City Marg (Page 4) • Part 4",
    date: "22 November 2026",
    title: "वसीयत और वसीयतनामा — 4: मौन और अनिश्चितता से जन्म लेते विवाद",
    authorOrReviewer: "By R. D. Kakra, Advocate, Calcutta High Court",
    summary:
      "Examines family and business disputes triggered by silence—covering widowed daughters-in-law, unmarried sons' assets, second-marriage complications, business heirship, and multi-city properties—and how a periodic valid Will preserves family harmony.",
    image: "/images/press-sanmarg-nov22.jpg",
  },
];
