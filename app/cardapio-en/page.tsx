import PDFViewer from '@/components/PDFViewer';

export const metadata = {
  title: 'Menu (English) | Forneria 1983',
  description: 'Check out our complete menu in English.',
};

export default function CardapioEnPage() {
  return (
    <PDFViewer
      pdfPath="/pdfs/cardapio-en.pdf"
      title="Menu (English)"
      downloadName="cardapio-en-forneria1983.pdf"
    />
  );
}
