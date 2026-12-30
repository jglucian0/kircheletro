import { NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import { BudgetDocument } from '@/components/pdf/BudgetDocument';
import { ServiceNoteDocument } from '@/components/pdf/ServiceNoteDocument';
import QRCode from 'qrcode'; // Importe a biblioteca
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Injeção do Logo
    const logoPath = path.join(process.cwd(), 'public', 'logo.png');
    if (fs.existsSync(logoPath)) {
      const imageBuffer = fs.readFileSync(logoPath);
      data.logo = `data:image/png;base64,${imageBuffer.toString('base64')}`;
    }

    // Geração do QR Code PIX Server-Side
    if (data.pix && data.pix.payload) {
      data.pix.qrCodeBase64 = await QRCode.toDataURL(data.pix.payload, { margin: 1 });
    }

    const DocumentTemplate = data.tipoDocumento === 'nota'
      ? <ServiceNoteDocument data={data} />
      : <BudgetDocument data={data} />;

    const pdfStream = await renderToStream(DocumentTemplate);
    const chunks: Buffer[] = [];

    for await (const chunk of pdfStream as unknown as AsyncIterable<Buffer>) {
      chunks.push(Buffer.from(chunk));
    }

    const pdfBuffer = Buffer.concat(chunks);
    const filename = data.tipoDocumento === 'nota' ? 'nota_servico.pdf' : 'orcamento.pdf';

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${filename}"`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Falha na geração do documento.' }, { status: 500 });
  }
}