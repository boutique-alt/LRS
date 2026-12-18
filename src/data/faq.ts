export type FaqDisplayRule = "full" | "4-faqs" | "2-faqs" | "listing-only";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  isPlaceholder?: boolean;
}

export interface ChapterFaqGroup {
  chapterNumber: number;
  chapterTitle: string;
  displayRule: FaqDisplayRule;
  ruleLabel: string;
  faqs: FaqEntry[];
  draftTopics?: string[];
}

export const FAQ_CHAPTERS: ChapterFaqGroup[] = [
  {
    chapterNumber: 1,
    chapterTitle: "The Sixth Rule of Life - Write a Will",
    displayRule: "full",
    ruleLabel: "Full Chapter FAQs",
    faqs: [
      {
        id: "ch1-q1",
        question:
          "Chapter 1 FAQs (Full Set) — Pending Exact Book Content Upload",
        answer:
          "This section is configured to publish the complete set of FAQs and answers from Chapter 1 ('The Sixth Rule of Life - Write a Will') of Wills & Bequests: Vision to Action. Once the book PDF or chapter pages are shared, every FAQ from Chapter 1 will appear here in full.",
        isPlaceholder: true,
      },
      {
        id: "ch1-q2",
        question: "Why is writing a Will considered the 'Sixth Rule of Life'?",
        answer:
          "[Summary from Sanmarg Review pending full book text]: Alongside life's five foundational pillars—prayer, reading, earning, thought, and effort—writing a timely Will ensures lifelong earnings and family harmony remain protected rather than left to uncertainty.",
        isPlaceholder: true,
      },
    ],
  },
  {
    chapterNumber: 2,
    chapterTitle: "Ten Real Family Disputes – Ek Samadhan – The Power of Will",
    displayRule: "full",
    ruleLabel: "Full Chapter FAQs",
    faqs: [
      {
        id: "ch2-q1",
        question:
          "Chapter 2 FAQs (Full Set) — Pending Exact Book Content Upload",
        answer:
          "This section is configured to display the complete set of FAQs from Chapter 2 covering real-world family dispute scenarios (such as disputes involving widow daughter-in-law, unmarried son's property, second marriages, business heirship, and multi-city assets) and how a valid Will resolves them.",
        isPlaceholder: true,
      },
    ],
  },
  {
    chapterNumber: 3,
    chapterTitle: "Plan Today – A Will Protects the Family",
    displayRule: "full",
    ruleLabel: "Full Chapter FAQs",
    faqs: [
      {
        id: "ch3-q1",
        question:
          "Chapter 3 FAQs (Full Set) — Pending Exact Book Content Upload",
        answer:
          "This section will house all FAQs and detailed answers from Chapter 3 ('Plan Today – A Will Protects the Family'), including practical insights on avoiding intestate complications, frozen accounts, and prolonged succession hurdles.",
        isPlaceholder: true,
      },
    ],
  },
  {
    chapterNumber: 4,
    chapterTitle: "How to Make a Valid Will",
    displayRule: "4-faqs",
    ruleLabel: "4 Selected FAQs",
    faqs: [
      {
        id: "ch4-q1",
        question: "FAQ 1 of 4 (Chapter 4) — Pending Book Content",
        answer:
          "Per LRS specification, exactly 4 selected FAQs with answers from Chapter 4 ('How to Make a Valid Will', Section 63 of the Indian Succession Act, 1925, execution & attestation rules) will be displayed here.",
        isPlaceholder: true,
      },
      {
        id: "ch4-q2",
        question: "FAQ 2 of 4 (Chapter 4) — Pending Book Content",
        answer:
          "Slot reserved for the 2nd selected FAQ & answer from Chapter 4 of Wills & Bequests: Vision to Action.",
        isPlaceholder: true,
      },
      {
        id: "ch4-q3",
        question: "FAQ 3 of 4 (Chapter 4) — Pending Book Content",
        answer:
          "Slot reserved for the 3rd selected FAQ & answer from Chapter 4 of Wills & Bequests: Vision to Action.",
        isPlaceholder: true,
      },
      {
        id: "ch4-q4",
        question: "FAQ 4 of 4 (Chapter 4) — Pending Book Content",
        answer:
          "Slot reserved for the 4th selected FAQ & answer from Chapter 4 of Wills & Bequests: Vision to Action.",
        isPlaceholder: true,
      },
    ],
  },
  ...[
    { num: 5, title: "Digital Legacy – Virtual Assets" },
    {
      num: 6,
      title: "Probate – And Probate to Possession: The Executor's Final Act",
    },
    { num: 7, title: "The nuances of Intestate Succession" },
    { num: 8, title: "The Sunset of Mandatory Probate: A New Era" },
    {
      num: 9,
      title: "From Will to Verdict: Supreme Court Insights on Probate Law",
    },
    {
      num: 10,
      title: "Taxation – Assessment on Legal Representatives & Executors",
    },
    { num: 11, title: "Capital Gains – Movable Legacies" },
    { num: 12, title: "H.U.F. Through Will" },
    { num: 13, title: "Trust Through Will" },
    { num: 14, title: "Testamentary Trust & Succession Planning" },
    { num: 15, title: "NRI Succession & Inheritance" },
    { num: 16, title: "Islamic Will (Wasiyat)" },
    {
      num: 17,
      title: "The Judicial Pillars (Golden Rules) of Supreme Court Judgements",
    },
    { num: 18, title: "Core Legal Principles & Safeguards" },
  ].map((ch) => ({
    chapterNumber: ch.num,
    chapterTitle: ch.title,
    displayRule: "2-faqs" as const,
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: `ch${ch.num}-q1`,
        question: `FAQ 1 of 2 (Chapter ${ch.num}: ${ch.title}) — Pending Book Content`,
        answer: `Per LRS specification, the 1st selected FAQ with its answer from Chapter ${ch.num} will be published here once extracted from the book.`,
        isPlaceholder: true,
      },
      {
        id: `ch${ch.num}-q2`,
        question: `FAQ 2 of 2 (Chapter ${ch.num}: ${ch.title}) — Pending Book Content`,
        answer: `Per LRS specification, the 2nd selected FAQ with its answer from Chapter ${ch.num} will be published here once extracted from the book.`,
        isPlaceholder: true,
      },
    ],
  })),
  {
    chapterNumber: 19,
    chapterTitle: "36 Model Drafts – Practical & Ready to Use",
    displayRule: "listing-only",
    ruleLabel: "Listing Only • Available in Book",
    faqs: [],
    draftTopics: [
      "Complete list of the 36 Model Will & Bequest Draft titles from Chapter 19 will appear here (listing only, without full draft text).",
      "To access all 36 ready-to-use, practical, and comprehensive specimen drafts, order your copy of Wills & Bequests: Vision to Action (₹900/-).",
    ],
  },
];
