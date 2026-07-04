import { adminPrograms, adminPdfs } from "@/lib/admin";
import { ProgramsManager } from "@/components/admin/ProgramsManager";

export const dynamic = "force-dynamic";

export default async function ProgramsPage() {
  const [programs, pdfs] = await Promise.all([adminPrograms(), adminPdfs()]);
  const withPdf = programs.map((p) => ({
    ...p,
    pdfName: p.pdf_id ? pdfs.find((d) => d.id === p.pdf_id)?.name ?? null : null,
  }));
  return <ProgramsManager programs={withPdf} />;
}
