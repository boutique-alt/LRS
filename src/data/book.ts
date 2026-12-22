export interface BookChapter {
  number: number;
  title: string;
  subtitle?: string;
  contributor: string;
  page: number;
  parts?: { part: string; title: string; page: number }[];
}

export interface BookFrontMatterItem {
  title: string;
  pages: string;
}

export interface BookReferenceItem {
  code: string;
  title: string;
  subtitle?: string;
  page: number;
}

export const BOOK_DATA = {
  publicationBadge: "An LRS Publication",
  title: "Wills & Bequests",
  subtitle: "Vision to Action",
  tagline:
    "A Practical Guide to Wills, Bequests, Probate, Succession & Estate Planning",
  price: "₹900/-",
  priceRaw: "900/0",
  isbn: "978-81-688761-0-1",
  stats: [
    { value: "405", label: "Frequently Asked Questions" },
    { value: "19", label: "Structured Chapters" },
    { value: "36", label: "Model Drafts (Ch. 19)" },
    { value: "₹900/-", label: "Publication Price" },
  ],
  foreword: {
    author: "Hon'ble Mr. Justice Rajesh Bindal",
    designation: "Former Judge, Supreme Court of India",
    quote:
      "A well-informed citizen is the strongest pillar of a just and compassionate society.",
    fullTextPending: true,
    fullTextPlaceholder:
      "The complete Foreword text by Hon'ble Mr. Justice Rajesh Bindal (Former Judge, Supreme Court of India) from Pages vii–xii of the book will be displayed here once provided.",
  },
  keyFeatures: [
    "405 Frequently Asked Questions covering 18 Chapters",
    "19th Chapter with 36 Model Drafts – Practical & Ready to Use",
    "Simple, Clear & Comprehensive Answers for Laypersons & Professionals",
    "Covers Wills, Bequests, Probate, Succession, Letters of Administration, Estate Planning & more",
    "Based on Indian Laws, Judicial Precedents & Practical Experience",
    "An invaluable reference for Citizens, Legal Practitioners & Students",
  ],
  preliminaries: [
    { title: "About the Author, Editor & Dedication", pages: "i–iv" },
    {
      title: "The Inspiring Will Nani A. Palkhiwalla & Tribute to a Pious Soul",
      pages: "v–vi",
    },
    { title: "Foreword & Messages", pages: "vii–xii" },
    { title: "About Legal Relief Society & Its Vision Statement", pages: "xiii–xiv" },
    { title: "Chairman Message", pages: "xv–xvi" },
    { title: "Preface", pages: "xvii–xviii" },
    { title: "Contents at Glance", pages: "xix–xx" },
    { title: "Detail Contents", pages: "C1–C34" },
  ] as BookFrontMatterItem[],
  chapters: [
    {
      number: 1,
      title: "The Sixth Rule of Life - Write a Will",
      contributor: "Advocate R.D. Kakra, Founder & Chairman - LRS",
      page: 1,
    },
    {
      number: 2,
      title: "Ten Real Family Disputes – Ek Samadhan – The Power of Will",
      contributor: "CA Manjulata Shukla, President - DTPA",
      page: 3,
    },
    {
      number: 3,
      title: "Plan Today – A Will Protects the Family",
      contributor: "CA (IP) Vishnu K Tulsyan, Chairman - EIRC",
      page: 6,
    },
    {
      number: 4,
      title: "How to Make a Valid Will",
      contributor: "Advocate R.D. Kakra & Advocate Madhusudan Kakra",
      page: 8,
      parts: [
        {
          part: "Part A",
          title:
            "Fundamental Concepts, Legal Perquisites, Benefits of writing a Will & Nature of different Wills",
          page: 8,
        },
        {
          part: "Part B",
          title: "Drafting with Precision & Codicil",
          page: 19,
        },
        {
          part: "Part C",
          title: "Execution, Attestation, Special Bequests & Succession",
          page: 27,
        },
        {
          part: "Part D",
          title: "Testamentary Trust, Registration, Safekeeping & Privacy",
          page: 37,
        },
      ],
    },
    {
      number: 5,
      title: "Digital Legacy – Virtual Assets",
      contributor: "CA Shyam Agarwal, Secretary - DTPA",
      page: 47,
    },
    {
      number: 6,
      title: "Probate – And Probate to Possession: The Executor's Final Act",
      contributor: "Dr. Adv. CS Mamta Binani, Former President - ICSI",
      page: 58,
    },
    {
      number: 7,
      title: "The nuances of Intestate Succession",
      contributor: "Advocate R.D. Kakra, Calcutta High Court",
      page: 67,
    },
    {
      number: 8,
      title: "The Sunset of Mandatory Probate: A New Era in Succession Law",
      contributor: "Advocate Kamal Kumar Jain, Former President - DTPA",
      page: 79,
    },
    {
      number: 9,
      title: "From Will to Verdict: Supreme Court Insights on Probate Law",
      contributor: "Advocate Yatindra Nath Gupta, Calcutta High Court",
      page: 87,
    },
    {
      number: 10,
      title: "Taxation – Assessment on Legal Representatives & Executors",
      contributor:
        "Advocate Narayan Prasad Jain, Author - How to Handle Income Tax Problems",
      page: 94,
    },
    {
      number: 11,
      title: "Capital Gains – Movable Legacies",
      subtitle: "Acquisition, Valuation and Sale",
      contributor: "CA S. Krishnan, Author - Taxation of Capital Gains",
      page: 104,
    },
    {
      number: 12,
      title: "H.U.F. Through Will",
      contributor: "Advocate Ashok Parakh, Tax Advocate",
      page: 114,
    },
    {
      number: 13,
      title: "Trust Through Will",
      subtitle: "By Resident Testator and Non-Resident Indian",
      contributor: "CA Mrs. Rano Jain, Ex-member - ITAT & CA Manas Jain",
      page: 119,
    },
    {
      number: 14,
      title: "Testamentary Trust & Succession Planning",
      subtitle: "Securing Legacy and Minimizing Tax Liability",
      contributor: "Advocate R.D. Kakra, Former Secretary General - AIFTP",
      page: 131,
    },
    {
      number: 15,
      title: "NRI Succession & Inheritance",
      contributor: "CA Rajesh Mehta, Former Secretary General - AIFTP",
      page: 156,
    },
    {
      number: 16,
      title: "Islamic Will (Wasiyat)",
      contributor: "Advocate Asim Zafar, GST & I.Tax Litigation Consultant",
      page: 162,
    },
    {
      number: 17,
      title: "The Judicial Pillars (Golden Rules) of Supreme Court Judgements",
      contributor: "Advocate R.D. Kakra",
      page: 167,
    },
    {
      number: 18,
      title: "Core Legal Principles & Safeguards",
      contributor: "Adv. R. D. Kakra",
      page: 175,
    },
  ] as BookChapter[],
  chapter19: {
    number: 19,
    title: "Model Specimen — 36 Model Drafts",
    page: 182,
    tags: ["Ready to Use", "Practical", "Comprehensive"],
    contributors: [
      "Advocate Himadri Mukhopadhyay, Secretary, I.T. Bar Assn. Calcutta",
      "Advocate Ramakant Surelia",
      "Advocate B.K. Upadhya, President, Presidency Small Causes Court",
      "Advocate Dyuti Roy",
      "Advocate Sudha Sharma",
    ],
    summary:
      "The 19th Chapter of Wills & Bequests: Vision to Action provides 36 practical, ready-to-use model Will & bequest specimen drafts tailored for varied family, property, HUF, trust, and NRI scenarios.",
  },
  schedulesAndAppendices: [
    {
      code: "SCHEDULE - I",
      title: "Document checklist for Probate & Letters of Administration",
      page: 262,
    },
    {
      code: "SCHEDULE - II",
      title: "Affidavit of Assets in the High Court at Calcutta",
      page: 264,
    },
    {
      code: "SCHEDULE - III",
      title: "Application of Succession Certificate in the City Civil Court at Calcutta",
      page: 266,
    },
    {
      code: "SCHEDULE - IV",
      title: "Glossary of Essential Legal Terms",
      page: 268,
    },
    {
      code: "SCHEDULE - V",
      title: "Table of Cases",
      page: 269,
    },
    {
      code: "Appendix - 1",
      title: "Gazette Notification",
      subtitle: "The Repealing and Amending Act, 2025",
      page: 274,
    },
    {
      code: "Appendix - 2",
      title: "The Registration Act, 1908 – Relevant Provisions",
      page: 282,
    },
    {
      code: "Appendix - 3",
      title: "The Hindu Succession Act, 1956",
      page: 284,
    },
    {
      code: "Appendix - 4",
      title: "The Hindu Succession (Amendment) Act, 2005",
      page: 300,
    },
  ] as BookReferenceItem[],
  author: {
    name: "Shri R. D. Kakra",
    role: "Author & Editor • Founder Chairman & Trustee, Legal Relief Society",
    credentials: "Advocate, Calcutta High Court | M.Com., LLB (Calcutta University)",
    practisingSince: "1977",
    highlights: [
      "Master of Commerce (M.Com.) and LLB from Calcutta University",
      "Practising Advocate at the Calcutta High Court since 1977 with over four decades of expertise",
      "Specializes in direct taxes litigation, property laws, Trusts, and Succession",
      "National Secretary General of All India Federation of Tax Practitioners (2023)",
      "Former President of Direct Taxes Professionals Association & active member of Income Tax Bar Association",
      "Founder Trustee of Legal Relief Society (LRS), a Registered Trust established on 5th February, 2015",
      "Author of regular legal awareness columns on taxation, wills, and family law in leading dailies and magazines",
    ],
    bioParagraphs: [
      "Shri R. D. Kakra is a Master of Commerce, LLB, and practising Advocate at the Calcutta High Court since 1977. He served as the National Secretary General of the All India Federation of Tax Practitioners for 2023 and previously served as President of the Direct Taxes Professionals Association. He is also an active member of the Income Tax Bar Association.",
      "As Founder Trustee of Legal Relief Society (LRS)—a Registered Trust established in 2015 to promote legal awareness—he leads the Society's mission grounded in its motto: Ethos of Justice – Education – Empowerment. Associated with numerous charitable and social organizations, his articles on taxation and family law appear regularly in dailies and magazines.",
      "Wills & Bequests: Vision to Action is the first publication of Legal Relief Society. Drawing on four decades of distinguished litigation and advisory experience in direct taxes, property laws, Trusts, and Succession, Mr. Kakra has dedicated his work to simplifying complex legal frameworks for both everyday citizens and the professional fraternity.",
    ],
  },
  coAuthor: {
    name: "Madhusudan Kakra",
    role: "Assisted By",
    credentials: "Advocate, Calcutta High Court",
  },
  visionStatement: {
    bookPages: "Pages xiii & xiv",
    heading: "About Legal Relief Society (LRS) — Vision Statement",
    introParagraphs: [
      "Established on the auspicious 5th Day of February, 2015, by practicing Advocates of the Calcutta High Court, the Legal Relief Society (LRS) stands as a premier registered trust committed to its foundational motto: \"Ethos of Justice, Education, and Empowerment.\" Recognized institutionally by the Government of India through its DARPAN registration and with Section 133 of 2025 Act (corresponding to Section 80G of 1961 Act) tax exemption from the Income Tax Department, LRS has dedicated over a decade to bridging the gap between complex jurisprudence and legal awareness and understanding of all branches of the law.",
      "Since its inception, LRS has been a vanguard of professional excellence and civic enlightenment—regularly hosting high-impact seminars, webinars, conferences, and symposia covering Direct Taxes, Indirect Taxes, cyber security guidance, and allied branches of law. LRS in association with All India Federation of Tax Practitioners (AIFTP) organized the National Convention, 2023, as an associate, at Hotel Fairfield by Marriot, Kolkata. This National Conference was inaugurated by Hon'ble Justice Mr. Rajesh Bindal, Judge, Supreme Court of India as chief guest and it was attended by more than 400 members from all over India.",
    ],
    maidenPublication: {
      heading: "Our Maiden Publication",
      body: "The release of Wills & Bequests: Vision to Action marks a historic milestone as the First Official Publication of LRS, announced on the occasion of International Women's Day. This handbook is specifically crafted to serve as an indispensable resource for Advocates, Chartered Accountants, Corporate Professionals, Law Students, and ordinary citizens alike. It fulfills a core social objective of LRS i.e., democratizing legal knowledge and equipping professionals with updated, practical expertise.",
    },
    futureHorizons: {
      heading: "The Road Ahead: Our Future Horizons",
      intro:
        "As we look to the future, LRS is poised for institutional expansion, anchored by a clear, progressive blueprint to further legal education and public service:",
      items: [
        {
          title: "Annual Moot Court Competitions",
          description:
            "LRS research team wishes to organize a prestigious annual Moot Court competition, once in a year, in proud collaboration with the National University of Juridical Sciences (NUJS) and other universities to encourage advocacy skills among the next generation of legal minds.",
        },
        {
          title: "Expansion of Legal Literature",
          description:
            "Continuously striving to author and publish authoritative texts across diverse legal fields to keep professionals ahead of evolving statutory frameworks.",
        },
        {
          title: "The LRS Digital Portal",
          description:
            "For the benefit of Testator/Testatrix, LRS wishes to launch a comprehensive online utility legal portal \"Aapka Will Aapka Adhikar\" to scale our legal awareness services globally, making justice and compliance concepts accessible at the click of a button.",
        },
      ],
    },
    collectiveMission: {
      heading: "A Collective Mission",
      body: "This vision is powered by the intellectual capital and blessings of Former Supreme Court and High Court Judges, Senior Advocates as well as active support of our Corporate Members, Patron Members, and Associate Members. Together, we continue our march towards an empowered society where legal awareness is not a privilege, but a shared national asset.",
    },
  },
  chairmanMessage: {
    bookPages: "Pages xv & xvi",
    heading: "Message from Chairman",
    authorName: "R.D. KAKRA",
    authorTitle: "Advocate • Founder Chairman & Trustee",
    locationDate: "Legal Relief Society, Kolkata • 16th July, 2026",
    paragraphs: [
      "Blessed are we having born in a nation that, in its truest sense, stands as the foundation of humanity. We are uniquely fortunate to live in an era where the eternal values of Indian civilization \"Sanatan\" are marching towards positive, transformative growth, enabling the greater good of humankind.",
      "At the Legal Relief Society, we are profoundly blessed that a galaxy of distinguished Members, Associates and contributors firmly believe in our core motto: \"Ethos of Justice, Education, Empowerment.\" I extend my deepest gratitude to the chapter contributors of this handbook, \"Wills & Bequests: Vision to Action\". They have taken a great deal of pain, drawing upon decades of experience and knowledge, to create a resource that immensely benefits both the legal profession and the common citizens of our country. Yet, as we look at our society, a stark reality confronts us. In India, there is a deep-seated hesitation surrounding succession planning. According to the comprehensive Indian Trust and Wills Report, estate planning remains an extreme anomaly rather than the norm in Indian households. Approximately 80% of our people do not have a Will of their own. Alarmingly, out of this 80%, nearly 62.5% of respondents express absolutely no intention of making a Will in the near future.",
      "The reasons for such low adoption span a complex web of cultural hesitations, psychological barriers, and deep legal misconceptions. The real-world consequences of this negligence are staggering: today, an estimated Rs. 2,25,000 crores worth of unclaimed bank deposits, dividends, insurance payouts, and shares are lying in the government's Investor Education and Protection Fund (IEPF). Countless families are deprived of their rightful inheritance simply because they lack proper testamentary documentation or a valid Will to claim their ancestral assets and properties.",
      "Therefore, the critical first step is to execute a Will. A Will ensures that your nearest and dearest inherit your hard-earned assets exactly in accordance with your wishes, preventing them from being beset with bitter legal disputes at an already traumatic time. If you do not leave a Will, your assets will be divided rigidly according to the laws of intestate succession, such as the Hindu Succession Act, rather than your personal choices.",
      "Historically, the legal probate procedure in metro cities like Kolkata, Mumbai, and Chennai has been time-consuming and expensive. This procedural burden heavily relented and discouraged citizens from making a Will. However, December 26, 2025, marked a historic milestone in Indian legal history. On this day, the Central Government brought about a monumental shift by passing the Repealing and Amending Act, 2025, which successfully deleted Section 213 of the Indian Succession Act, 1925.",
      "As a consequence of this statutory shift, effective from April 1, 2026, the mandatory requirement for Probate has been removed, making it optional across all of India. The process of transferring property has been fundamentally transformed from a tedious judicial procedure into a streamlined administrative one. The legal authority to administer an estate now flows directly from the Will itself, rather than a court-issued Probate.",
      "Recognizing this revolutionary statutory shift, which has drastically simplified the law and granted unprecedented operational freedom to citizens, the Legal Relief Society (LRS) decided to publish this comprehensive handbook. Structured meticulously in an accessible Question-and-Answer format, the book contains 405 questions and answers spanning 19 chapters, supplemented by 36 practical model drafts. It is designed to sharpen the knowledge of our professional community—including advocates and chartered accountants—while serving our core social objective of spreading vital legal awareness among common citizens.",
      "We are confident that the Legal Relief Society will achieve its noble objectives through this publication. This handbook provides a highly practical roadmap for Testators, Executors, and readers, showing them exactly how to draft a valid Will and plan their estate. In doing so, it protects family harmony and helps individuals achieve the ultimate spiritual goal i.e., establishing a meaningful \"Life Beyond Life.\"",
      "On behalf of the Legal Relief Society and on my own behalf, I express my deepest gratitude to our galaxy of contributors for generously sparing their invaluable knowledge and experience for the benefit of the profession and the citizens of this country.",
    ],
  },
};
