import PDFViewer from '@/components/PDFViewer';

export const metadata = {
  title: 'Menú (Español) | Forneria 1983',
  description: 'Consulta nuestro menú completo en español.',
};

export default function CardapioEsPage() {
  return (
    <PDFViewer
      pdfPath="/pdfs/cardapio-es.pdf"
      title="Menú (Español)"
      downloadName="cardapio-es-forneria1983.pdf"
    />
  );
}
