import PDFViewer from '@/components/PDFViewer';

export const metadata = {
  title: 'Cardápio (Português) | Forneria 1983',
  description: 'Confira nosso cardápio completo em português.',
};

export default function CardapioPtPage() {
  return (
    <PDFViewer
      pdfPath="/pdfs/cardapio-pt.pdf"
      title="Cardápio (Português)"
      downloadName="cardapio-pt-forneria1983.pdf"
    />
  );
}
