'use client'
import { PDFViewer } from "@react-pdf/renderer";
import { DummyInvoicePDF } from "./PDFDocument";


export default function PdfPage() {
  return (
    <div className="h-screen">
      <PDFViewer width="100%" height="100%">
        <DummyInvoicePDF/>
      </PDFViewer>
    </div>
  );
}
