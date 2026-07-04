import { adminPrograms, adminPdfs } from "@/lib/admin";
import { pdfPublicUrl } from "@/lib/queries";
import { PdfManager } from "@/components/admin/PdfManager";

export const dynamic = "force-dynamic";

export default async function PdfsPage() {
  const [programs, pdfs] = await Promise.all([adminPrograms(), adminPdfs()]);
  const pdfViews = pdfs.map((p) => ({
    id: p.id,
    name: p.name,
    file_name: p.file_name,
    size: p.size,
    url: pdfPublicUrl(p.storage_path),
    programName: p.program_id
      ? programs.find((pr) => pr.id === p.program_id)?.name ?? null
      : null,
  }));
  return (
    <PdfManager
      programs={programs.map((p) => ({ id: p.id, name: p.name }))}
      pdfs={pdfViews}
    />
  );
}
