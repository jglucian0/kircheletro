'use client';

export default function Home() {
  const handleGenerate = async (tipoDocumento: 'orcamento' | 'nota') => {
    // Payload unificado: contém dados de ambos os formulários para testes.
    // Em produção, isso virá dos inputs de estado do React.
    const payload = {
      tipoDocumento, // Informa à API qual template processar
      numero: "0567",
      emissao: "04/12/2026",
      validade: "05/12/2026",
      conclusao: "05/12/2026",
      dataExecucao: "04/12/2026",
      status: "Pendente",
      cliente: {
        nome: "Stark Soluções em Tecnologia Ltda.",
        endereco1: "Rua Prof. Antônia Reginato Vianna, 485",
        endereco2: "Curitiba - PR",
        telefone: "(41) 9 9950-0032"
      },
      itens: [
        { descricao: "Cabos, conectores RJ45, canaletas e insumos — a definir", qtd: 1, un: "UN", unitario: 0.00, total: 0.00, tipo: "material" },

        { descricao: "Cenário 1 — Instalação em infraestrutura pronta (ponto de tomada existente + Wi-Fi)", qtd: 1, un: "SV", unitario: 165.00, total: 165.00, tipo: "servico" },
        { descricao: "Cenário 2 — Instalação com pequena derivação aparente de tomada + Wi-Fi", qtd: 1, un: "SV", unitario: 240.00, total: 240.00, tipo: "servico" },
        { descricao: "Cenário 3 — Instalação com infraestrutura nova / passagem de circuito para nova tomada + Wi-Fi", qtd: 1, un: "SV", unitario: 300.00, total: 300.00, tipo: "servico" },
        { descricao: "Adicional — Passagem de cabo de rede (Cat5e/Cat6) em tubulação existente", qtd: 1, un: "M", unitario: 4.50, total: 4.50, tipo: "servico" },
        { descricao: "Adicional — Passagem de cabo de rede (Cat5e/Cat6) aparente em canaleta", qtd: 1, un: "M", unitario: 8.00, total: 8.00, tipo: "servico" },
        { descricao: "Adicional — Crimpagem e teste das pontas RJ45 (par)", qtd: 1, un: "SV", unitario: 10.00, total: 10.00, tipo: "servico" }
      ],
      pagamento: "50% de entrada + restante na entrega",
      // pagamento: "40% de entrada + saldo na instalação",
      prazo: "A definir",
      garantia: "2 anos",
      // garantia: "Garantia técnica de execução conforme NBR 5410 (120 dias)",
      observacoes: "Garantia técnica de execução (conforme SLA)",
      pix: {
        chave: "pagar@lucianoeletrotecnica.com.br",
        valor: 0.00,
        descricao: "Pagamento da Entrada",
        payload: "00020126550014br.gov.bcb.pix0133pagar@lucianoeletrotecnica.com.br5204000053039865802BR5914Joao G. L. Luz6002NA62070503***6304D200"
      },
      faturamento: {
        metodo: "Transferência PIX à vista",
        statusPagamento: "Pendente" // ou "Pago"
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