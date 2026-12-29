import { CertificateView } from "@/components/CertificateView";
import { LoadError } from "@/components/LoadError";
import { findRequest } from "@/lib/db";
import { requireViewer } from "@/lib/viewer";

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireViewer(`/certificate/${id}`);
  const request = await findRequest(id);
  return request === null ? <LoadError /> : <CertificateView request={request} />;
}
