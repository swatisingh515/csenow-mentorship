import { PageBanner } from "@/components/site/PageBanner";
import { CoursesView, type ProgramView } from "@/components/site/CoursesView";
import { getPrograms, getPdfs, pdfPublicUrl } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  let programsView: ProgramView[] = [];
  try {
    const [programs, pdfs] = await Promise.all([getPrograms(), getPdfs()]);
    programsView = programs.map((p, idx) => {
      const pdf = p.pdf_id ? pdfs.find((d) => d.id === p.pdf_id) : null;
      return {
        ...p,
        idx,
        pdf: pdf ? { name: pdf.name, url: pdfPublicUrl(pdf.storage_path) } : null,
      };
    });
  } catch {
    programsView = [];
  }

  return (
    <>
      <PageBanner
        chip="Programs & Pricing"
        title="Mentorship Programs"
        subtitle="Personal mentorship — not recorded lectures. Just you and your mentor, 24×7."
      />
      <section className="sec">
        <div className="wrap">
          <CoursesView programs={programsView} />
        </div>
      </section>
    </>
  );
}
