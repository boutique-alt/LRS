export type FaqDisplayRule = "full" | "4-faqs" | "2-faqs" | "listing-only";

export interface FaqNumberedItem {
  title?: string;
  body: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  paragraphs?: string[];
  bullets?: string[];
  numberedItems?: FaqNumberedItem[];
  noteTitle?: string;
  noteBody?: string;
  quote?: {
    text: string;
    attribution?: string;
  };
  defaultOpen?: boolean;
  isPlaceholder?: boolean;
}

export interface ChapterFaqGroup {
  chapterNumber: number;
  chapterTitle: string;
  subtitle?: string;
  bookPage?: number;
  displayRule: FaqDisplayRule;
  ruleLabel: string;
  faqs: FaqEntry[];
  draftTopics?: string[];
}

export const FAQ_CHAPTERS: ChapterFaqGroup[] = [
  // CHAPTER 1 — FULL CHAPTER CONTENT (Pages 1–2)
  {
    chapterNumber: 1,
    chapterTitle: "The Sixth Rule of Life - Write a Will",
    subtitle: "From Vision to Living Shield: Philosophy & Practical Necessity",
    bookPage: 1,
    displayRule: "full",
    ruleLabel: "Full Chapter Content",
    faqs: [
      {
        id: "ch1-s1",
        defaultOpen: true,
        question:
          "The Sixth Rule of Life & Spiritual Perspective: Life Beyond Life",
        answer:
          "Life in its truest sense is not merely about existing; it is an art of conscious actions, harmonious relationship, and leaving behind a legacy of peace.",
        paragraphs: [
          "Life in its truest sense is not merely about existing; it is an art of conscious actions, harmonious relationship, and leaving behind a legacy of peace. To live happily and to spread happiness to everyone around us, humanity has long turned into five profound pillars of wisdom that anchor our daily conduct. These are also the teaching of Lord Buddha:",
        ],
        numberedItems: [
          { body: "Before you pray, Believe." },
          { body: "Before you speak, Listen." },
          { body: "Before you spend, Earn." },
          { body: "Before you write, Think." },
          { body: "Before you quit, Try." },
          {
            title: "The Sixth Rule Added by Legal Relief Society",
            body: "Before you die, Write - WILL",
          },
        ],
        noteTitle: "The Spiritual Perspective: Life Beyond Life",
        noteBody:
          "As Legal Relief Society meditated on these five principles, it realized that they all share a single heartbeat: Common Intention—teaching everyone how to live with grace, purpose, and presence. Yet, observing families fractured by silence and legacies dissolved by confusion, LRS recognized a missing pillar. Spiritually, we are not owners of our life's work; we are merely Managers managing the affairs. In course of life we earn and accumulate resources, wealth, wisdom and memories—to leave this world without a Will is to leave assigned work unfinished. Writing a Will is the ultimate act of Sacred Release: acknowledging mortality with quiet confidence, ensuring lifetime energy flows towards peace rather than conflict, and creating a 'Life Beyond Life'. Many view Will writing as a cold legal formality, but LRS invites every Testator to view a Will as a Living Shield—the final word of a life well-lived and the first line of defence for the family left behind.",
      },
      {
        id: "ch1-s2",
        defaultOpen: true,
        question: "The Practical Necessity: Why You Cannot Wait",
        answer:
          "From a legal standpoint, a Will is the only instrument that ensures your intentions are transformed into actions. Without it, you die 'Intestate', meaning the State (under statutory succession law) rather than your heart decides the fate of your legacy.",
        paragraphs: [
          "From a legal standpoint, a Will is the only instrument that ensures your intentions are transformed into actions. Without it, you are 'Intestate', meaning the State (Hindu law) decides—not your heart—the fate of your legacy. Further, this sixth rule of wisdom (Write a Will) blesses you and your family as under:",
        ],
        numberedItems: [
          {
            title: "The Power of Choice vs. The Rule of Law",
            body: "Without a Will, your assets are distributed according to a rigid, impersonal legal formula. This often results in your spouse, children or siblings receiving shares that may not align with their actual needs or your wishes. A Will allows you to bypass these 'one-size-fits-all' laws and provide specifically for those who need it most.",
          },
          {
            title: "Appointing Your 'Voice' (The Executor)",
            body: "A Will allows you to choose a trusted Executor—someone you know is capable of handling your affairs with integrity. Without an Executor, the court will appoint an Administrator. Why leave your life's work in the hands of a stranger or a court-appointed official when you can choose a loved one who understands your values?",
          },
          {
            title: "The Guardianship of the Future",
            body: "For those with minor children or dependents, this is the most critical legal function of all. A Will is your only opportunity to legally name the person you trust to raise your children. Without appointing a guardian, their future is left to the discretion of a Judge who never knew you.",
          },
          {
            title: "Preserving Family Harmony",
            body: "Grief is enough without the added burden of legal battles. A clear, well-drafted Will acts as a lighthouse, guiding your family through the storm of loss. It eliminates guesswork and prevents the 'he-said, she-said' disputes that can tear even the closest families apart for generations.",
          },
        ],
      },
      {
        id: "ch1-s3",
        defaultOpen: true,
        question: "The Reality: A Will Is Not for the Dead; It Is for the Living",
        answer:
          "It is the most practical way to say 'I love you' one last time. By writing a Will now, you ensure that your life's work serves the people you love rather than the system you leave behind.",
        paragraphs: [
          "A Will is not for the dead; it is for the living. It is the most practical way to say 'I love you' one last time. By writing it now, you ensure that your life's work serves the people you love, rather than the system you leave behind.",
        ],
        quote: {
          text: "A Will is not merely a legal instrument disposing of assets, it is the final testament of a person's life philosophy, values and stewardship.",
        },
      },
    ],
  },

  // CHAPTER 2 — FULL CHAPTER CONTENT (Pages 3–5)
  {
    chapterNumber: 2,
    chapterTitle: "Ten Real Family Disputes – Ek Samadhan – The Power of Will",
    subtitle: "Real-Life Litigation Examples & LRS Guidance",
    bookPage: 3,
    displayRule: "full",
    ruleLabel: "Full Chapter Content",
    faqs: [
      {
        id: "ch2-s1",
        defaultOpen: true,
        question: "Why Dying Intestate Turns Silence Into Litigation",
        answer:
          "When we fail to document our intentions through a formal Will, we trade family harmony for courtroom conflict.",
        paragraphs: [
          "'Man is inherently a social animal', yet we often neglect the most critical social obligation we owe to those we leave behind. In our forefathers' time there was a proverb stating that the causes of disputes in life are JAR–JARA–JORU (Wealth, land and women). This holds good even in the 21st century: journeying through life, we navigate with casual optimism, assuming 'things will work out' for our loved ones. However, in the eyes of law, a casual approach to one's legacy almost inevitably leads to a legal casualty.",
          "When a Hindu person dies without leaving a Will, the property devolves according to statutory succession laws—The Hindu Succession Act, 1956. However, in reality, such situations frequently result in family disputes and long legal battles. The ten real-life disputes below serve as a lesson that the silence of the deceased (intestate succession) harms peace, harmony, and love among the living.",
        ],
      },
      {
        id: "ch2-s2",
        defaultOpen: true,
        question:
          "Ten Real-Life Family Disputes When No Will Is Executed",
        answer:
          "Real-life dispute scenarios illustrating serious legal problems that arise when a Will is not written during life.",
        numberedItems: [
          {
            title: "Dispute between Widow and In-Laws",
            body: "A young married man dies suddenly leaving behind his wife and minor child. His parents claim equal rights in the self-acquired properties of the deceased, while the widow believes the property should belong mainly to her and the child. Such conflicts often lead to partition or civil suits in court, forcing both parties into years of litigation.",
          },
          {
            title: "Property of Unmarried Son",
            body: "An unmarried, highly educated earning son dies without a Will. His mother claims the property, while brothers and married sisters also demand shares. Under law, succession follows the statutory order under the Hindu Succession Act, 1956, but emotional disputes frequently escalate into court proceedings.",
          },
          {
            title: "Second Marriage Complications",
            body: "A person remarries after the death of his first spouse without writing a Will. After his death, children from the first marriage and the second wife and her son begin disputes over the property. Without a clear declaration of intention, prolonged legal battles arise and continue for years.",
          },
          {
            title: "Business Heirship Disputes",
            body: "A businessman dies suddenly without making a Will. Children disagree over control and management of the business and business property, causing the enterprise to suffer losses or even collapse due to internal disputes and acrimony.",
          },
          {
            title: "Property Purchased in Joint Name",
            body: "Many people purchase property jointly with family members without clarifying each co-owner's share in the conveyance deed; hence after death, heirs claim different proportions, leading to litigation.",
          },
          {
            title: "Guardian for Minor Children",
            body: "If both parents die unexpectedly without writing a Will or appointing a guardian, disputes may arise among relatives over who should care for the minor children and manage their property—a painful reality witnessed widely during the 2020/2021 COVID crisis.",
          },
          {
            title: "Dispute Among Siblings",
            body: "Where parents die without leaving a Will, siblings may fight over ancestral or self-acquired property. Such cases often remain pending in courts for decades.",
          },
          {
            title: "Property Located in Different Cities",
            body: "A person owning properties in several locations dies intestate; different heirs or even strangers take possession of separate properties, leading to complicated legal disputes and partition suits—especially involving ancestral village houses and agricultural land.",
          },
          {
            title: "Unclear Distribution of Jewellery and Personal Assets",
            body: "Gold jewellery and sentimental items often become the cause of emotional disputes among family members when the deceased never expressed clear distribution intentions during life.",
          },
          {
            title: "Litigation & Draining Family Resources",
            body: "Many families spend years and huge legal expenses fighting cases that could easily have been prevented by a simple Will written during the owner's lifetime.",
          },
        ],
      },
      {
        id: "ch2-s3",
        defaultOpen: true,
        question:
          "Ek Samadhan, The Power of a Will & LRS Team Guidance on Nominations",
        answer:
          "To overcome all ten disputes, the only decisive solution is writing a legally valid Will during lifetime while in sound mind—and ensuring past nominations do not contradict the Will.",
        paragraphs: [
          "Conclusion — Moral and Legal Lesson: The ten real-life legal disputes above are not merely isolated stories of family discord; they are cautionary tales of preventable tragedies. The chaos was never caused by a lack of love or wealth within families—it was caused entirely by the high cost of silence. Failing to write a Will means dying intestate, creating conflict instead of security.",
          "The One Decisive Solution — Ek Samadhan: To overcome all these disputes, the sole solution is writing a Will by a person during life, in good health and sound mind, with a legally valid declaration of intent. Writing proves 'Life Beyond Life' in the heart of a loving family and is a sincere act of responsibility, foresight, and care.",
          "The Power of a Will — From Vision to Action: Writing, execution, and registration of a Will fulfills your desired goal for distribution of assets (Movable / Immovable / Digital), resulting in an ultimate instrument of peace and clarity.",
        ],
        noteTitle: "LRS Team Guidance: Nominee vs. Legal Owner",
        noteBody:
          "A Testator while executing a Will must review any nominations casually made in past years. Any contradiction between a nomination and a Will sets the stage for bitter litigation among surviving family members. Under well-settled law (though widely misunderstood by laypersons), a Nominee is merely a Trustee—Not the Owner. Hence a Testator must take meticulous care while drafting their Last Will to align and rectify any mismatch.",
        quote: {
          text: "Do not leave your reputation to chance, or your belongings to dispute. Write your own final chapter, so that your life's blueprint remains exactly as you designed it.",
          attribution: "Adapted from Sanskrit Shloka Translation",
        },
      },
    ],
  },

  // CHAPTER 3 — FULL CHAPTER CONTENT (Pages 6–7)
  {
    chapterNumber: 3,
    chapterTitle: "Plan Today – A Will Protects the Family",
    subtitle: "The Architect of Peace, Moral Stewardship & Periodic Review",
    bookPage: 6,
    displayRule: "full",
    ruleLabel: "Full Chapter Content",
    faqs: [
      {
        id: "ch3-s1",
        defaultOpen: true,
        question:
          "A Will: The Architect of Peace, Clarity & Five Core Benefits",
        answer:
          "Because death is uncertain, a responsible person must plan the orderly transfer of property through a Will—turning the casualty of uncertainty into certainty of intent.",
        paragraphs: [
          "Life is beautiful, but it is also uncertain. No human being knows when the invisible hand of Yamraj, the God of death in Hindu Mythology, may suddenly call a person away from this world. Death does not see age, wealth, health, or status—it may come to a young athlete, a singer on stage, a successful professional, or a healthy individual in the prime of life.",
          "In modern times, we repeatedly witness unfortunate incidents where individuals in their forties or early fifties suffer sudden heart attacks, accidents, or unexpected medical emergencies. The tragic experience of the global COVID-19 pandemic further reminded humanity that life can change in a moment, leaving bereaved families facing not only emotional loss but also legal and financial uncertainty. Because death is uncertain, a responsible person must plan the orderly transfer of his or her property.",
          "A Will is more than a legal document; it is an instrument of peace. It replaces the 'casualty' of uncertainty with the 'certainty' of intent. By clearly outlining the distribution of property and succession, you remove guesswork from heirs and shield your family from external pressures and internal misunderstandings.",
        ],
        numberedItems: [
          {
            title: "Clarity of Intention",
            body: "It clearly states how property should be distributed.",
          },
          {
            title: "Protection of Family Members",
            body: "It safeguards the financial future of spouse and children.",
          },
          {
            title: "Prevention of Litigation",
            body: "It minimizes disputes among legal heirs.",
          },
          {
            title: "Appointment of Executor",
            body: "A trusted person can be appointed to execute the wishes of the testator or testatrix.",
          },
          {
            title: "Guardianship of Minor Child / Children",
            body: "Parents can nominate a guardian anticipating a situation where both parents pass away unexpectedly.",
          },
        ],
      },
      {
        id: "ch3-s2",
        defaultOpen: true,
        question:
          "The Moral vs. Legal Duty & Writing Early / Periodic Review",
        answer:
          "A Will should be treated as a 'Living Document'—written early in life and reviewed after major milestones or every five years.",
        paragraphs: [
          "The Moral vs. Legal Duty: While statutory intestate law provides a cold, generic framework for succession, your moral duty is to provide a personalized roadmap reflecting the specific needs, contributions, and vulnerabilities of your family members. Fulfilling this legal formality is the highest form of moral stewardship.",
          "Write Early, Review Periodically: Procrastination leads many to assume a Will is only for sunset years. However, a responsible step is to treat a Will as a 'Living Document' written early—especially after marriage or the birth of a child—and updated as life evolves. The law permits modifying a Will through a 'Codicil' or revoking and writing a fresh Will at any time during the Testator's lifetime.",
        ],
        bullets: [
          "Review after major life events such as marriage, birth of first child, marriage of a child, birth of grandchildren, purchase of property, or death of a family member.",
          "Update every five years, or whenever the Testator desires or significant changes occur in personal or financial life.",
        ],
      },
      {
        id: "ch3-s3",
        defaultOpen: true,
        question:
          "A Wise and Responsible Step: Protecting Loved Ones During Your Lifetime",
        answer:
          "Preparing a Will does not invite death—just like life insurance or financial planning, it ensures accumulated wealth and savings pass smoothly without litigation.",
        paragraphs: [
          "A Wise and Responsible Step: Preparing a Will does not mean inviting death; rather, it reflects wisdom and responsible planning. Just as a person secures life through insurance or financial planning, writing a Will ensures that one's lifework, accumulated wealth, and savings are protected and passed on smoothly.",
          "In conclusion, every responsible individual should treat preparing a Will as a pious and prudent duty towards family. Though life is uncertain, thoughtful planning protects loved ones even when we are no longer present. Execute this crucial harmonious document ASAP (as soon as possible) so it leaves no room for litigation and protects your family during your lifetime.",
        ],
        quote: {
          text: "Death is not the end of authorship. Through your final testament, you continue to shape the world, protect your loved ones, and complete the blue-print of your existence.",
          attribution: "Traditional Estate Maxim",
        },
      },
    ],
  },

  // CHAPTER 4 — EXACTLY 4 SELECTED FAQs (Pages 8–9: Q.4.1 to Q.4.4)
  {
    chapterNumber: 4,
    chapterTitle: "How to Make a Valid Will",
    subtitle: "Fundamental Concepts & Legal Prerequisites",
    bookPage: 8,
    displayRule: "4-faqs",
    ruleLabel: "4 Selected FAQs",
    faqs: [
      {
        id: "ch4-q1",
        defaultOpen: true,
        question: 'What is the History of the word "Will"?',
        answer:
          "The word 'Will' in general speaking means 'WISH IN LAST LIFE'. The concept originates from Roman Law (Testamentum), based on 'Voluntas testatoris est lex' (allowing control over property after death).",
        paragraphs: [
          'The word "Will" in general speaking way is called as "WISH IN LAST LIFE". The concept of Will originates from Roman Law (Testamentum). It was based on the principle "Voluntas testatoris est lex". This principle allowed a person to control property after death.',
          "In India before British rule, the concept of property transfer was governed by religious personal laws. The British introduced the uniform framework—the Indian Succession Act, 1865—which was later consolidated into the Indian Succession Act, 1925 (as amended up to date).",
        ],
      },
      {
        id: "ch4-q2",
        question:
          'What is a "Will"? Whether a Will is a Permanent Document?',
        answer:
          "A Will is a legal testamentary declaration of intention regarding distribution of property after death under Section 2(h) of the Indian Succession Act, 1925. It is NOT a permanent or rigid document and may be altered via a Codicil or revoked during the Testator's lifetime.",
        paragraphs: [
          'A "Will" is a testamentary disposition—a legal declaration made by a person regarding the distribution of his or her movable and immovable property made during lifetime but intended to take effect only after the death of the Testator or Testatrix. Key elements: it must be legal, relate to movable/immovable property, and can be modified or altered during the Testator\'s lifetime.',
          '"Will" is defined in Section 2(h) of the Indian Succession Act, 1925 as an instrument by which the Testator/Testatrix expresses desire in writing regarding how his/her property is to be distributed and enjoyed by beneficiary(ies) after death.',
          "A Will is not a permanent or rigid document. Section 3(64) of the General Clauses Act stipulates that 'Will' includes a 'codicil'—any writing making voluntary changes, explaining, altering, or adding to its disposition executed by the Testator/Testatrix, treated as an integral part of the Will (also defined in Section 2(b) of the Indian Succession Act, 1925). The Supreme Court in Uma Devi Nambiar v. T.C. Sidhan, 2004 (2) SCC 321 has summed up the definition and characteristics of a Will.",
        ],
      },
      {
        id: "ch4-q3",
        question:
          "What is the difference between a Vasiyatnama, Wasiyat, Ichha-Patra and Will and what is the progressive development of the concept?",
        answer:
          "All four terms refer to the same concept—a living person's declaration for post-death property distribution—varying by cultural/legal tradition (Islamic vs Hindu/Sanskrit vs Statutory).",
        paragraphs: [
          "All of these terms refer to the same concept: a declaration of intention made during a person's life regarding distribution of property among beneficiaries after death. 'Wasiyat' and 'Vasiyatnama' / 'Wasiyatnama' are commonly used in Islamic Law, while 'Ichha-Patra' is a Sanskrit term used by Hindus. The term 'Will' was used and defined in the Hindu Wills Act, 1870.",
          "Prior to the Hindu Wills Act, 1870, a Hindu Will could be made orally, on stamp paper/rubber stamp of the respective 'Raj Wada / Riyasat', and could be revoked by parole. In 1929, oral/parole revocation was abolished, and Section 70 of the Indian Succession Act, 1925 was made applicable to all Hindus and persons treated as Hindu (Buddhists, Sikhs, and Jains).",
        ],
      },
      {
        id: "ch4-q4",
        question: "What is the primary legislation governing Wills in India?",
        answer:
          "The Indian Succession Act, 1925 governs Wills executed by Hindus, Buddhists, Sikhs, and Jains (whether Resident Indian, Resident or Ordinary Resident, or NRI). Muslims, Christians, and Parsis are governed by their respective personal laws.",
        paragraphs: [
          "The Indian Succession Act, 1925 governs Wills executed by Hindus, Buddhists, Sikhs, and Jains—whether residing in India or abroad (i.e., Resident Indian, Resident or Ordinary Resident, and Non-Resident Indian / NRI). Muslims, Christians, and Parsis are governed by their respective personal laws.",
        ],
      },
    ],
  },

  // CHAPTER 5 — 2 SELECTED FAQs (Page 48)
  {
    chapterNumber: 5,
    chapterTitle: "Digital Legacy – Virtual Assets",
    bookPage: 48,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch5-q1",
        question:
          'What is the legal status of "Digital Assets" under the current Indian legislative framework?',
        answer:
          "While the Indian Succession Act, 1925 does not define 'Digital Assets' explicitly, they are legally categorized as intangible movable property, and electronic records carry legal validity under the Information Technology Act, 2000.",
        paragraphs: [
          'While the Indian Succession Act, 1925 does not provide a statutory definition for "Digital Assets," they are legally categorized as intangible movable property. Under the Information Technology Act, 2000, electronic records are recognized as legal equivalents to paper records.',
          "Consequently, assets such as cryptocurrency, domain names, and digitally stored intellectual property form part of a Testator's estate and can be validly bequeathed to specific beneficiaries.",
        ],
      },
      {
        id: "ch5-q2",
        question:
          "From a security perspective, how should a Testator disclose access credentials (User IDs and Passwords) within the Will?",
        answer:
          "Never write passwords or private keys inside the Will itself—a Will becomes a public record upon probate. Reference a Confidential Digital Asset Memorandum kept privately and accessible to the Executor upon demise.",
        paragraphs: [
          "A Testator must NEVER disclose passwords or private keys within the body of the Will. A Will becomes a public document once submitted for probate or registration inspection, and exposing credentials inside the document puts the estate at risk of cyber-theft. The professional approach is:",
        ],
        numberedItems: [
          {
            title: "Reference a Memorandum",
            body: 'Incorporate a clause in the Will referring to a "Confidential Digital Asset Memorandum".',
          },
          {
            title: "Separate Maintenance",
            body: "Maintain that memorandum as a separate, private document (or via a secure Password Manager).",
          },
          {
            title: "Executor Instruction",
            body: "Provide the Executor with the means to access this separate document only upon the Testator's demise.",
          },
        ],
      },
    ],
  },

  // CHAPTER 6 — 2 SELECTED FAQs (Page 59)
  {
    chapterNumber: 6,
    chapterTitle:
      "Probate – And Probate to Possession: The Executor's Final Act",
    bookPage: 59,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch6-q1",
        question:
          "Since Probate is now optional in Kolkata / Mumbai / Chennai, whether a Will will satisfy the Banker?",
        answer:
          "Under the changed legal framework, the Executor should approach the Bank Manager with the original Will, Death Certificate, and KYC documents of the Executor and beneficiaries. Where a nomination exists, transmission is immediate; otherwise the bank may ask for an Indemnity Bond signed by legal heirs.",
        paragraphs: [
          "In the changed scenario, the Executor should approach the Bank Manager with the original Will, Death Certificate, and KYC documents of themselves and the beneficiaries.",
          "If there is an active nomination, the process is instant; if not, the Bank may ask for an Indemnity Bond signed by all legal heirs in order to process asset transmission without Probate.",
        ],
      },
      {
        id: "ch6-q2",
        question: "How to start the process to obtain a Probate?",
        answer:
          "After seven days from the Testator's death, the Executor files a probate petition before the competent High Court (e.g., Calcutta, Chennai, Mumbai) or District Judge enclosing the annexed original Will, Death Certificate, legal heirs list, and witness verification.",
        paragraphs: [
          "The Executor must file a petition before the High Court (Calcutta, Chennai, Mumbai) or District Judge as early as possible after seven days from the death of the Testator, declaring that the Will annexed is the last testament and enclosing the death certificate and list of legal heirs.",
          "The Executor signs the petition along with at least one attesting witness to the Will. Thereafter the court issues notices to legal heirs to ascertain if there are any objections, and a general citation is often published in leading newspaper(s) to invite public objections.",
        ],
      },
    ],
  },

  // CHAPTER 7 — 2 SELECTED FAQs (Page 77)
  {
    chapterNumber: 7,
    chapterTitle: "The nuances of Intestate Succession",
    bookPage: 77,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch7-q1",
        question:
          "What is the path of intestate succession for an unmarried Hindu son who dies leaving behind self-acquired movable and immovable properties?",
        answer:
          "The Mother is the sole surviving Class I heir and inherits 100% of his movable and immovable property exclusively—completely excluding the father and siblings. Only if the mother is predeceased does the estate devolve to Class II heirs (Father first, then siblings).",
        paragraphs: [
          "Since the son is unmarried, the Mother is the Sole Surviving Class I Heir. If the son's mother is alive at the time of his death, she inherits 100% of his movable and immovable property absolutely and exclusively—completely excluding his father and siblings.",
          "However, where the mother has predeceased the son, the estate moves to Class II: Entry I (The Father), who inherits 100% of the property excluding the brothers and sisters. If both parents are deceased, the property passes under Class II: Entry II and is distributed equally among his surviving brothers and sisters.",
        ],
      },
      {
        id: "ch7-q2",
        question:
          "Does a Mother-in-law have a legal right to her daughter-in-law's property?",
        answer:
          "No. Under the Hindu Succession Act, 1956, a mother-in-law is not a direct legal heir to her daughter-in-law's estate (whereas she is a Class I heir to her own son's estate).",
        paragraphs: [
          "No. Under the Hindu Succession Act, 1956, a mother-in-law is not a legal heir to her daughter-in-law's estate. However, a Mother is a Class I heir to her own son's estate and is entitled to a share of her son's property if he dies intestate.",
        ],
      },
    ],
  },

  // CHAPTER 8 — 2 SELECTED FAQs (Page 85)
  {
    chapterNumber: 8,
    chapterTitle: "The Sunset of Mandatory Probate: A New Era",
    subtitle: "A New Era in Succession Law",
    bookPage: 85,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch8-q1",
        question:
          "What was the primary legal hurdle for residents of Kolkata, Mumbai, and Chennai regarding Wills before 2025?",
        answer:
          "Under old Section 213 of the Indian Succession Act, 1925, executors or legatees in Kolkata, Mumbai, and Chennai could not legally establish rights under Wills made by Hindus, Buddhists, Sikhs, Jains, or Parsis without obtaining a court 'Grant of Probate'.",
        paragraphs: [
          'Under the old Section 213 of the Indian Succession Act, 1925, it was legally impossible to establish any right as an executor or legatee in these three former Presidency cities without a formal "Grant of Probate" from a competent court.',
          "This mandatory compulsion applied specifically to Wills made by Hindus, Buddhists, Sikhs, Jains, and Parsis if the Will was executed within Kolkata, Mumbai, or Chennai, or involved immovable property situated therein.",
        ],
      },
      {
        id: "ch8-q2",
        question:
          "How has the Repealing and Amending Act, 2025 changed this situation?",
        answer:
          "The Repealing and Amending Act, 2025 (effective December 21, 2025) omitted Section 213, removing mandatory Probate as a statutory precondition and allowing validly executed Wills to be acted upon across Kolkata, Mumbai, and Chennai at par with the rest of India.",
        paragraphs: [
          'The 2025 Act has omitted Section 213 from the Indian Succession Act, 1925. Consequently, obtaining Probate is no longer a "mandatory statutory precondition."',
          "A validly executed Will can now be presented directly to banks, housing societies, and statutory authorities without a court-certified Probate, bringing Kolkata, Mumbai, and Chennai at par with the rest of India (notified via Gazette on December 21, 2025 after Presidential assent on December 20, 2025).",
        ],
      },
    ],
  },

  // CHAPTER 9 — 2 SELECTED CASE STUDIES (Page 90)
  {
    chapterNumber: 9,
    chapterTitle: "From Will to Verdict: Supreme Court Insights on Probate Law",
    bookPage: 90,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch9-q1",
        question:
          "H. Venkatachala Iyengar vs. B.N. Thimmajamma & Ors. (AIR 1959 SC 443)",
        answer:
          "The foundational 3-judge Supreme Court verdict holding that the propounder bears the initial burden of proving due execution, testamentary capacity, and satisfying the 'judicial conscience' when suspicious circumstances exist.",
        paragraphs: [
          "Decided November 13, 1958 by a 3-Judge Bench of the Supreme Court (Justice Gajendragadkar, Justice A.K. Sarkar, and Justice T.L. Venkatarama).",
          'Synopsis Note: This judgment remains the bedrock of Indian testamentary jurisprudence. The Supreme Court crystallized the doctrine that the propounder carries the initial burden to prove due execution, testamentary capacity, and the absence of suspicious circumstances. It introduced the test that probate must satisfy the "judicial conscience," elevating proof beyond mere procedural compliance to balance formal validity with substantive genuineness.',
        ],
      },
      {
        id: "ch9-q2",
        question:
          "Jaswant Kaur vs. Amrit Kaur & Ors. (1977) 1 SCC 369",
        answer:
          "Strengthened the 'suspicious circumstances' doctrine: every legitimate doubt must be completely dispelled by the propounder to the court's full judicial satisfaction before probate is granted.",
        paragraphs: [
          "Decided October 25, 1976 (1977) 1 SCC 369 — Bench Note: Justice Sanjay Karol, Justice Joymalya Bagchi.",
          "Synopsis Note: The Court deepened the doctrine of suspicious circumstances, holding that any legitimate doubt—such as exclusion of natural heirs or factual inconsistencies—must be fully dispelled by the propounder. Probate is never granted as routine formality, only upon complete judicial satisfaction. Further, the two attesting witnesses should be trustworthy and known to the Testator, and the named executor should be a competent person capable of testifying before the court.",
        ],
      },
    ],
  },

  // CHAPTER 10 — 2 SELECTED FAQs (Page 96)
  {
    chapterNumber: 10,
    chapterTitle: "Taxation – Assessment on Legal Representatives & Executors",
    bookPage: 96,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch10-q1",
        question:
          "Is a Legal Representative deemed to be an assessee under the Act?",
        answer:
          "Yes. Under Section 159(3) of the Income-Tax Act, 1961 [corresponding to Section 302 of the Income-Tax Act, 2025], the Legal Representative of a deceased person is deemed to be an 'assessee' for all purposes of the Act.",
        paragraphs: [
          'Yes. Under Section 159(3) [Section 302 of the Income-Tax Act, 2025], the Legal Representative of the deceased is deemed to be an "assessee" for all purposes of the Income-Tax Act.',
        ],
      },
      {
        id: "ch10-q2",
        question:
          "Can a penalty be levied on a Legal Representative for a default committed by the deceased?",
        answer:
          "Yes. Because the Legal Representative steps into the shoes of the deceased, penalty proceedings eligible to be initiated against the deceased may be levied and recovered from the Legal Representative—strictly restricted to the value of the inherited estate.",
        paragraphs: [
          "Yes. Since the Legal Representative steps into the shoes of the deceased, any penalty proceedings eligible to be initiated against the deceased for concealment or default of income can be levied on and recovered from the Legal Representative—restricted strictly to the value of the estate.",
        ],
      },
    ],
  },

  // CHAPTER 11 — 2 SELECTED FAQs (Page 108)
  {
    chapterNumber: 11,
    chapterTitle: "Capital Gains – Movable Legacies",
    subtitle: "Acquisition, Valuation & Sale",
    bookPage: 108,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch11-q1",
        question: "Is indexation benefit available to NRIs?",
        answer:
          "No. Indexation benefit is not available to Non-Resident Indians (NRIs) on sale of property effected on or after July 23, 2024 following the Finance (No. 2) Act, 2024 amendment to Section 112 (corresponding to Section 197 of the Income-Tax Act, 2025).",
        paragraphs: [
          "Indexation benefit is not available to NRIs on sale of property on or after 23rd July, 2024. The Finance (No. 2) Act, 2024 amended Section 112 of the Income-Tax Act, 1961 in this regard.",
          "Under the new Income-Tax Act, 2025 (effective 01-04-2026), provisions corresponding to Section 112 of the 1961 Act are contained in Section 197 of the 2025 Act, with no significant changes regarding capital gains provisions.",
        ],
      },
      {
        id: "ch11-q2",
        question:
          "What is the option available to a resident Indian with regard to indexation?",
        answer:
          "For properties acquired by a resident Indian on or before July 23, 2024 and sold on or after July 23, 2024, the resident taxpayer can choose between 20% with indexation or 12.5% without indexation—whichever is more beneficial (plus applicable surcharge and 4% cess) under Section 197(1) of the 2025 Act.",
        paragraphs: [
          "In the case of properties acquired by a resident Indian on or before 23rd July, 2024 and sold on or after 23rd July, 2024, the resident taxpayer has the option of adopting either the basic capital gains tax rate of 20% with indexation benefits OR the basic rate of 12.5% without indexation, whichever is more beneficial.",
          "This option is not available to an NRI (who is liable at 12.5% without indexation). Apart from basic tax, applicable surcharge and 4% health & education cess apply. This resident option continues under Section 197(1) of the Income-Tax Act, 2025.",
        ],
      },
    ],
  },

  // CHAPTER 12 — 2 SELECTED FAQs (Page 115)
  {
    chapterNumber: 12,
    chapterTitle: "H.U.F. Through Will",
    bookPage: 115,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch12-q1",
        question:
          "How can a Testator create an HUF for a son who is newly married or has no children?",
        answer:
          "Under Hindu Law and Supreme Court rulings (Narendranath & Gowli Buddanna), an HUF does not require two male coparceners—it can consist of a single male coparcener with female members/wife. A Testator may bequeath assets explicitly to 'the benefit of the HUF of my son (Name) and not for his individual benefit'.",
        paragraphs: [
          "Yes. Under Hindu Law, an HUF does not require two male members. The Supreme Court in C.W.T. v. N.V. Narendranath (1969) 74 ITR 190 (SC) held that a joint Hindu family can consist of a single male member and his wife and daughters without needing two male members to be recognized as a taxable unit.",
          'Similarly, in C.I.T. v. Gowli Buddanna (1966) 60 ITR 293 (SC), the Supreme Court held that "Hindu Undivided Family" is much wider than a "coparcenary". Accordingly, a Testator may bequeath property for the benefit of a newly married son\'s HUF even before any child is born, provided the Will states the intention clearly—e.g.: "That the amount of Rs. ......... is bequeathed for the benefit of the HUF of my son (Name) and not for his individual benefit".',
        ],
      },
      {
        id: "ch12-q2",
        question:
          "Can a Testator transfer individual property to an existing HUF of a Son?",
        answer:
          "Yes. A Testator can bequeath self-acquired/individual property to a son's existing HUF via a Will—clubbing rules for lifetime transfers do not apply to testamentary bequests, and the bequest is exempt u/s 56(2)(x) (CIT v. Ghanshyam Das Mukim).",
        paragraphs: [
          "Yes, a Testator can bequeath individual property to a son's existing HUF through a Will, as income-tax clubbing provisions apply to lifetime transfers, not inheritance/bequest by Will.",
          "Further, an HUF can validly receive a gift under a Will of a deceased (CIT v. Ghanshyam Das Mukim, 118 ITR 930 P&H), in which case there is no tax on the HUF under Section 56(2)(x) of the Income-Tax Act.",
        ],
      },
    ],
  },

  // CHAPTER 13 — 2 SELECTED FAQs (Page 131)
  {
    chapterNumber: 13,
    chapterTitle: "Trust Through Will",
    subtitle: "By Resident Testator and Non-Resident Indian",
    bookPage: 131,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch13-q1",
        question:
          "What will be the taxability of long term capital gain when the income of a discretionary trust is taxable at MMR?",
        answer:
          "Even when income of a discretionary trust is taxable at the Maximum Marginal Rate (MMR), long-term capital gains remain taxable at the concessional statutory rate of 12.50% u/s 112 [Section 197] (SAE Office Trust, 271 ITR 159 Del).",
        paragraphs: [
          "As held in SAE Office Trust [271 ITR 159 (Del)], long-term capital gains are taxed at 12.50% under the special capital gains rate in Section 112 of the 1961 Act [Section 197 of the 2025 Act], even when the other income of a discretionary trust is taxable at the Maximum Marginal Rate (MMR).",
        ],
      },
      {
        id: "ch13-q2",
        question:
          "What other laws must be taken care of while forming a Foreign Trust?",
        answer:
          "When creating or evaluating taxability of a Foreign Trust, compliance with FEMA, applicable DTAA treaties, foreign inheritance taxes (if any), and the foreign jurisdiction's exchange control laws must be examined.",
        paragraphs: [
          "While forming—or determining the taxability of—foreign trusts, one must carefully review and comply with provisions of the Foreign Exchange Management Act (FEMA), Double Taxation Avoidance Agreements (DTAA), inheritance tax laws in the foreign jurisdiction (if applicable), and any equivalent foreign exchange/FEMA-like statutes abroad.",
        ],
      },
    ],
  },

  // CHAPTER 14 — 2 SELECTED FAQs (Page 153)
  {
    chapterNumber: 14,
    chapterTitle: "Testamentary Trust & Succession Planning",
    subtitle: "Securing Legacy and Minimizing Tax Liability",
    bookPage: 153,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch14-q1",
        question:
          "Can the Testator create a single testamentary trust for his two sons and transfer the business to that trust?",
        answer:
          "Yes. The Testator may create one testamentary trust under the Will vesting the business in trustees to continue running the business for the benefit of both sons in accordance with the Will and trust terms.",
        paragraphs: [
          "Yes. The Testator may create a single testamentary trust under the Will and direct that the business shall vest in the trustees for the benefit of his two sons.",
          "The trustees may thereafter continue operating the business strictly in accordance with the terms laid down in the Will and the Trust.",
        ],
      },
      {
        id: "ch14-q2",
        question: "Is a Private Trust required to obtain a PAN?",
        answer:
          "Yes. Under Section 139A of the Income Tax Act, 2025, a Private Trust must mandatorily obtain its own separate PAN—it cannot reuse the Testator's or Trustees' personal PANs—to open a trust bank account, transact financially, and file ITRs.",
        paragraphs: [
          "Yes, a Private Trust must mandatorily obtain its own separate PAN card. Under Section 139A of the Income Tax Act, 2025, a trust cannot reuse the PAN of the Testator or the personal PANs of the individual Trustees.",
          "A dedicated PAN is mandatory not merely when the trust earns taxable income, but as an essential prerequisite to open a trust bank account, execute financial transactions, and file statutory Income Tax Returns (ITRs) under the status of an Association of Persons (AOP) / Trust.",
        ],
      },
    ],
  },

  // CHAPTER 15 — 2 SELECTED FAQs (Page 156)
  {
    chapterNumber: 15,
    chapterTitle: "NRI Succession & Inheritance",
    bookPage: 156,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch15-q1",
        question:
          "Who is an NRI and how does this status differ from an OCI?",
        answer:
          "An NRI is an Indian Citizen holding an Indian Passport residing outside India (generally >182 days in a year), whereas an OCI (Overseas Citizen of India) is a foreign passport holder of Indian origin carrying a lifelong Indian visa/OCI card.",
        paragraphs: [
          "It is essential to distinguish between residency and citizenship:",
        ],
        bullets: [
          "Non-Resident Indian (NRI): An Indian Citizen who resides outside India (generally for more than 182 days in a year) for employment, business, or education, holding an Indian Passport. Section 6 of the Income-Tax Act, 2025 determines Resident status.",
          "Overseas Citizen of India (OCI): A foreign citizen (e.g., holding a US or UK passport) who is of Indian origin. They do not hold an Indian Passport, but hold an OCI Card allowing a lifelong visa and right to live and work in India.",
        ],
      },
      {
        id: "ch15-q2",
        question:
          "Is it better for an NRI to have one global Will or a separate Will for Indian assets?",
        answer:
          "It is highly recommended to execute a Separate (Concurrent) Will specifically for Indian assets so Indian probate/administration is not delayed by legal formalities in the foreign country of residence.",
        paragraphs: [
          "It is highly recommended to have a Separate Will for Indian Assets (a Concurrent Will).",
          "This prevents Indian asset transmission or probate proceedings from being stalled or complicated by legal requirements, court procedures, or delays in the foreign country where the NRI resides.",
        ],
      },
    ],
  },

  // CHAPTER 16 — 2 SELECTED FAQs (Page 165)
  {
    chapterNumber: 16,
    chapterTitle: "Islamic Will (Wasiyat)",
    bookPage: 165,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch16-q1",
        question:
          "Does the Indian Succession Act apply to Muslim Wills?",
        answer:
          "Substantive rules of the Indian Succession Act, 1925 do not apply to Muslims in matters of testamentary succession (which are governed by Muslim Personal Law), though procedural rules such as probate or letters of administration may apply.",
        paragraphs: [
          "The substantive provisions of the Indian Succession Act, 1925 do NOT apply to Muslims in matters of testamentary succession.",
          "However, procedural provisions—such as applying for probate and letters of administration where needed—may still apply.",
        ],
      },
      {
        id: "ch16-q2",
        question:
          "What are the essential conditions for a valid Wasiyat?",
        answer:
          "A valid Wasiyat requires testator capacity, clear testamentary intention, adherence to the one-third bequest ceiling (unless heirs consent), consent of heirs where required, and proper proof under law.",
        paragraphs: ["A valid Wasiyat must satisfy the following five essentials:"],
        bullets: [
          "Capacity of the testator",
          "Clear testamentary intention",
          "Compliance with the one-third (1/3) limitation rule",
          "Consent of legal heirs (where required under personal law)",
          "Proper proof in accordance with law",
        ],
      },
    ],
  },

  // CHAPTER 17 — 2 SELECTED LANDMARK JUDGEMENTS (Page 167)
  {
    chapterNumber: 17,
    chapterTitle:
      "The Judicial Pillars (Golden Rules) of Supreme Court Judgements",
    bookPage: 167,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected Judgements",
    faqs: [
      {
        id: "ch17-q1",
        question: "Kavita Kanwar Vs. Mrs. Pamela Mehta (2020) — (2021) 11 SCC 209",
        answer:
          "Supreme Court set aside an 'unnatural Will' where the beneficiary daughter took a prominent part in drafting and execution while excluding other natural heirs—creating a 'thick cloud of suspicion'.",
        paragraphs: [
          "Citation: (2021) 11 SCC 209 | Coram: Justice A.M. Khanwilkar and Justice Dinesh Maheshwari | Date of Decision: May 19, 2020.",
          "Issue: Whether a Will providing almost everything to one daughter while excluding others (including a widowed sister) is valid when the beneficiary daughter played a key role in drafting it.",
          "Facts & Conclusion: The Testatrix made a Will favouring one daughter. Siblings challenged it, showing the beneficiary daughter participated in drafting/execution with highly unequal distribution. The Supreme Court set aside the Will.",
          'Principle Decided: While a testator enjoys testamentary freedom, if an active beneficiary takes a "prominent part" in execution and distribution is "grossly lopsided," it creates a "thick cloud of suspicion" that the propounder must clear with extraordinary evidence.',
        ],
        noteTitle: "LRS View",
        noteBody:
          'This is a critical recent judgement regarding "Unnatural Wills" where one legal heir is given a massive share and other rightful heirs are totally excluded.',
      },
      {
        id: "ch17-q2",
        question:
          "V. Kalyanaswamy Vs. L.S. Bakthavatsalam (2020) — (2021) 16 SCC 546",
        answer:
          "Landmark Supreme Court ruling addressing how to legally prove an older Will when all original attesting witnesses are no longer alive—upholding the Will.",
        paragraphs: [
          "Citation: (2021) 16 SCC 546 | Coram: Justice Navin Sinha and Justice Krishna Murari | Date of Decision: July 17, 2020.",
          "Issue: How to prove a Will when all attesting witnesses have passed away?",
          "Facts & Conclusion: The Will in question was decades old; by the time it reached court, none of the attesting witnesses were alive. Upon evaluating secondary statutory proof under law, the Supreme Court upheld the Will.",
        ],
      },
    ],
  },

  // CHAPTER 18 — 2 SELECTED FAQs (Page 175)
  {
    chapterNumber: 18,
    chapterTitle: "Core Legal Principles & Safeguards",
    bookPage: 175,
    displayRule: "2-faqs",
    ruleLabel: "2 Selected FAQs",
    faqs: [
      {
        id: "ch18-q1",
        question:
          'What does the "Doctrine of Approbation and Reprobation" mean in simple terms? Explain with an Example.',
        answer:
          "A beneficiary who accepts a benefit under a Will must also accept any attached conditions or burdens—they cannot 'approbate' (accept) beneficial clauses and 'reprobate' (reject) burdensome clauses.",
        paragraphs: [
          'The term "Doctrine of Approbation and Reprobation" means that if a beneficiary chooses to accept a benefit under a specific document (like a Will, deed, or contract), they must also accept any burdens or conditions attached to it. A beneficiary cannot "approbate" (accept) the favourable parts and simultaneously "reprobate" (reject) the conditions that impose an obligation.',
          "Example: Suppose a Will bequeaths you a house subject to the condition that you pay Rs. 10,000 to a named charity from your own funds. Once you take the house, you are legally bound to pay Rs. 10,000—you cannot claim the house and refuse the payment by challenging that clause.",
        ],
      },
      {
        id: "ch18-q2",
        question: "Is it mandatory to register a Will in India?",
        answer:
          "No. Under Section 18 of the Registration Act, 1908, registering a Will is optional; an unwitnessed plain-paper Will properly signed and attested is equally valid. However, registration is strongly advisable—especially after the repeal of Section 213—as a shield against forgery or undue influence claims.",
        paragraphs: [
          "No. Under Section 18 of the Registration Act, 1908, registration of a Will is purely optional. A Will written on plain paper and properly executed and witnessed is as legally valid as a registered Will.",
          "However, registration is highly recommended because it provides strong evidentiary proof of genuineness in court. Particularly in light of the repeal of Section 213 of the Indian Succession Act, 1925 (where obtaining probate is no longer mandatory in former Presidency cities), registering a Will acts as a powerful safeguard against future allegations of forgery or undue influence.",
        ],
      },
    ],
  },

  // CHAPTER 19 — LISTING ONLY WITH LINKS TO BUY THE BOOK (Pages 182–261)
  {
    chapterNumber: 19,
    chapterTitle: "36 Model Drafts – Practical & Ready to Use",
    subtitle: "Practical & Ready-to-Use Specimen Templates",
    bookPage: 182,
    displayRule: "listing-only",
    ruleLabel: "Available in Complete Book",
    faqs: [],
    draftTopics: [
      "Includes 36 practical, ready-to-use Model Will & Bequest Specimen Drafts covering individual, family, HUF, trust, and NRI requirements.",
      "Contributing Specimen Drafters: Adv. Himadri Mukhopadhyay, Adv. Ramakant Surelia, Adv. B.K. Upadhya, Adv. Dyuti Roy & Adv. Sudha Sharma.",
      "Full specimen drafts are published inside the complete edition of Wills & Bequests: Vision to Action (₹900/-) — order via the LRS Portal or Official Google Order Form.",
    ],
  },
];
