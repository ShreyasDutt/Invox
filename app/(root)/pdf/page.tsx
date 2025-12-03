'use client';

import dynamic from "next/dynamic";

const PdfPage = dynamic(() => import("@/components/pdf/PdfRenderer"), {
  ssr: false,
});

export default function Page() {
  return (
    <div className="h-screen">
      <PdfPage />
    </div>
  );
}
