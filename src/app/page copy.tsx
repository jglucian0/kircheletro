'use client';

export default function Home() {
  const handleGenerate = async (tipoDocumento: 'orcamento' | 'nota') => {
    // Payload unificado: contém dados de ambos os formulários para testes.
    // Em produção, isso virá dos inputs de estado do React.
    const payload = {
      tipoDocumento, // Informa à API qual template processar
      numero: "0523",
      emissao: "23/10/2026",
      validade: "12/10/2026",
      conclusao: "19/10/2026",
      dataExecucao: "19/10/2026",
      status: "Concluído",
      cliente: {
        nome: "Queile Romagnolo",
        endereco1: "Rua Paraná, 209",
        endereco2: "Jardim tadeu - Manoe Ribas/PR",
        telefone: "(43) 9 9959-4022"
      },
      itens: [
        { descricao: "Controle Veicular GTX Car 433,92 MHz", qtd: 1, un: "M", unitario: 60.00, total: 60.00, tipo: "material" },
        { descricao: "Porteiro Residencial Ipr 8010 Intelbras", qtd: 1, un: "M", unitario: 210.00, total: 210.00, tipo: "material" },

        { descricao: "Instalação e Cadastro de GTX Car 433,92 MHz", qtd: 1, un: "UN", unitario: 40.00, total: 40.00, tipo: "servico" },
        { descricao: "Instalação de Porteiro Residencial", qtd: 1, un: "UN", unitario: 200.00, total: 200.00, tipo: "servico" },
        { descricao: "Conversão de tomada tensão 110V para 220V", qtd: 1, un: "UN", unitario: 70.00, total: 70.00, tipo: "servico" },
        { descricao: "Instalação de módulo de tomada 20A em derivação de ponto existente:", qtd: 1, un: "UN", unitario: 70.00, total: 70.00, tipo: "servico" },
        { descricao: "Realocação de módulo de interruptor para outro ponto existente:", qtd: 1, un: "UN", unitario: 60.00, total: 60.00, tipo: "servico" },
      ],
      pagamento: "40% de entrada + saldo na instalação",
      prazo: "12 dias",
      garantia: "90 dias",
      observacoes: "Medidas conferidas na visita / Garantia Técnica (conforme SLA)",
      pix: {
        chave: "pagar@lucianoeletrotecnica.com.br",
        valor: 1019.60,
        descricao: "Pagamento do Saldo",
        payload: "00020126550014br.gov.bcb.pix0133pagar@lucianoeletrotecnica.com.br5204000053039865802BR5914Joao G. L. Luz6002NA62070503***6304D200"
      },
      faturamento: {
        metodo: "Transferência PIX à vista",
        statusPagamento: "Concuído" // ou "Pago"
      }
    };

    const response = await fetch('/api/orcamento', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error('Erro ao gerar PDF');

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = tipoDocumento === 'nota' ? 'nota_servico.pdf' : 'orcamento.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] gap-4 p-24">
      <button
        onClick={() => handleGenerate('orcamento')}
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors w-72"
      >
        Gerar Orçamento em PDF
      </button>

      <button
        onClick={() => handleGenerate('nota')}
        className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700 transition-colors w-72"
      >
        Gerar Nota de Serviço
      </button>
    </main>
  );
};