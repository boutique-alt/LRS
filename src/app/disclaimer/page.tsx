import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Legal Disclaimer",
  description:
    "Educational purpose and legal awareness disclaimer for Legal Relief Society (LRS).",
};

export default function DisclaimerPage() {
  return (
    <>
      <PageBanner
        eyebrow="Compliance"
        title="Legal Disclaimer"
        description="Important information regarding legal awareness content, publications, and consultation facilitation on the Legal Relief Society portal."
        breadcrumbLabel="Disclaimer"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-slate-700 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-stone-200 bg-ivory p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-navy">
              Informational &amp; Educational Purpose Only
            </h2>
            <p>
              Legal Relief Society (LRS) is a Registered Trust established in
              2015 to promote legal awareness, education, access to justice, and
              cyber security guidance. The materials published on this website—including
              book excerpts, chapter summaries, FAQ previews, and newspaper
              articles—are provided strictly for general public awareness and
              educational reference.
            </p>
            <p>
              Nothing contained on this website constitutes unsolicited legal
              advertising, solicitation, or a formal advocate-client relationship
              merely by browsing or downloading information. Any formal Will
              drafting or specialized legal advisory requested through our
              consultation forms is coordinated separately with qualified
              advocates and professionals based on specific facts and applicable
              Indian laws.
            </p>
            <p>
              While every care has been taken in preparing{" "}
              <em>Wills &amp; Bequests: Vision to Action</em> based on judicial
              precedents and statutory provisions, laws and interpretations evolve
              over time; readers are advised to seek independent professional
              verification before executing legal instruments.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
