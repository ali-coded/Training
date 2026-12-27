import { CertificateView } from "@/components/CertificateView";

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  return <CertificateView id={(await params).id} />;
}
