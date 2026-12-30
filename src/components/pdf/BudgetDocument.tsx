import { Document, Page, Text, View, StyleSheet, Image, Link } from '@react-pdf/renderer';

// Tipagens (Clean Code: Definição clara do domínio)
export interface BudgetItem {
  descricao: string;
  qtd: number;
  un: string;
  unitario: number;
  total: number;
  tipo: 'material' | 'servico';
}

export interface BudgetData {
  logo?: string;
  numero: string;
  emissao: string;
  validade: string;
  cliente: {
    nome: string;
    endereco1: string;
    endereco2: string;
    telefone: string;
  };
  itens: BudgetItem[];
  pagamento: string;
  prazo: string;
  garantia: string;
  observacoes: string;
  pix: {
    chave: string;
    valor: number;
    descricao?: string;
    payload?: string;
    qrCodeBase64?: string;
  };
}

// Estilos baseados em propriedades absolutas
const styles = StyleSheet.create({
  page: { padding: 20, fontFamily: 'Helvetica' },
  container: {
    borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 20, height: '100%', display: 'flex', flexDirection: 'column'
  },
  // Header Empresa
  companyBox: {
    backgroundColor: '#041527',
    borderRadius: 8,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  companyInfoRight: {
    alignItems: 'flex-end',
  },
  logoCircle: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', marginRight: 15
  },
  logoText: { fontSize: 14, fontWeight: 'bold', color: '#3b4351' },
  logoImage: {
    width: 150,
    height: 45,
    objectFit: 'contain'
  },
  companyName: { fontSize: 14, fontWeight: 'bold', color: '#ffffff', marginBottom: 2 },
  companyDetails: { fontSize: 9, color: '#9ca3af' },
  // Título e Datas
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#000', paddingBottom: 5, marginBottom: 15 },
  titleMain: { fontSize: 18, fontWeight: 'bold' },
  titleSub: { fontSize: 10, color: '#4b5563', marginTop: 2 },
  dateCol: { alignItems: 'flex-start', marginLeft: 20 },
  dateLabel: { fontSize: 8, color: '#6b7280', textTransform: 'uppercase' },
  dateValue: { fontSize: 10, fontWeight: 'bold' },
  // Cliente
  clientBox: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 4, padding: 10, flexDirection: 'row', marginBottom: 15 },
  clientCol1: { flex: 2 },
  clientCol2: { flex: 1 },
  label: { fontSize: 8, color: '#6b7280', marginBottom: 2, textTransform: 'uppercase' },
  clientName: { fontSize: 11, fontWeight: 'bold', marginBottom: 2 },
  clientText: { fontSize: 9, color: '#4b5563' },
  // Tabela
  table: { width: '100%', marginBottom: 15 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#f3f4f6', paddingVertical: 5, paddingHorizontal: 5, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  thDesc: { flex: 4, fontSize: 8, fontWeight: 'bold', color: '#4b5563' },
  thQtd: { flex: 1, fontSize: 8, fontWeight: 'bold', color: '#4b5563', textAlign: 'center' },
  thUn: { flex: 1, fontSize: 8, fontWeight: 'bold', color: '#4b5563', textAlign: 'center' },
  thUnit: { flex: 2, fontSize: 8, fontWeight: 'bold', color: '#4b5563', textAlign: 'right' },
  thTotal: { flex: 2, fontSize: 8, fontWeight: 'bold', color: '#4b5563', textAlign: 'right' },
  sectionTitle: { fontSize: 9, color: '#6b7280', marginTop: 10, marginBottom: 5, textTransform: 'uppercase' },
  tableRow: { flexDirection: 'row', paddingVertical: 5, paddingHorizontal: 5, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  tdDesc: { flex: 4, fontSize: 9, color: '#374151' },
  tdQtd: { flex: 1, fontSize: 9, color: '#6b7280', textAlign: 'center' },
  tdUn: { flex: 1, fontSize: 9, color: '#6b7280', textAlign: 'center' },
  tdUnit: { flex: 2, fontSize: 9, color: '#6b7280', textAlign: 'right' },
  tdTotal: { flex: 2, fontSize: 9, fontWeight: 'bold', color: '#111827', textAlign: 'right' },
  // Rodapé e Totais
  bottomSection: { flexDirection: 'row', justifyContent: 'space-between', gap: 15, marginTop: 'auto' },
  leftPanel: { flex: 1.5 },
  rightPanel: { flex: 1 },
  // Caixas esquerdas
  infoBox: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 4, padding: 8, marginBottom: 10 },
  gridRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  gridBox: { flex: 1, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 4, padding: 8 },
  boldValue: { fontSize: 10, fontWeight: 'bold', marginTop: 2 },
  pixBox: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 8, padding: 10, flexDirection: 'row', alignItems: 'center' },
  qrPlaceholder: { width: 50, height: 50, borderWidth: 1, borderStyle: 'dashed', borderColor: '#000', marginRight: 10, justifyContent: 'center', alignItems: 'center' },
  pixTitle: { fontSize: 8, color: '#6b7280' },
  pixSub: { fontSize: 8, color: '#6b7280', marginBottom: 2 },
  pixValue: { fontSize: 12, fontWeight: 'bold', marginBottom: 2 },
  pixKey: { fontSize: 7, color: '#9ca3af' },
  // Caixas direitas
  subtotals: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  subtotalLabel: { fontSize: 9, color: '#9ca3af' },
  subtotalValue: { fontSize: 9, color: '#4b5563' },
  totalBox: { backgroundColor: '#041527', borderRadius: 8, padding: 12, marginTop: 10, marginBottom: 10 },
  totalLabel: { fontSize: 9, color: '#9ca3af', marginBottom: 4 },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: '#ffffff', marginBottom: 4 },
  totalSub: { fontSize: 8, color: '#9ca3af' },
  whatsappBox: { backgroundColor: '#16a34a', borderRadius: 8, padding: 12 },
  waLabel: { fontSize: 8, color: '#bbf7d0', marginBottom: 4, textTransform: 'uppercase' },
  waTitle: { fontSize: 12, fontWeight: 'bold', color: '#ffffff', marginBottom: 4 },
  waSub: { fontSize: 8, color: '#bbf7d0' },
  // Assinaturas
  signatures: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30, paddingHorizontal: 20 },
  sigLine: { borderTopWidth: 1, borderTopColor: '#d1d5db', width: '40%', paddingTop: 5, alignItems: 'center' },
  sigText: { fontSize: 8, color: '#9ca3af' },
  // Footer page
  pageFooter: { position: 'absolute', bottom: 10, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' },
  pageFooterText: { fontSize: 8, color: '#9ca3af' }
});

const formatCurrency = (value: number) => `R$ ${value.toFixed(2).replace('.', ',')}`;

export const BudgetDocument = ({ data }: { data: BudgetData }) => {
  const materiais = data.itens.filter(i => i.tipo === 'material');
  const servicos = data.itens.filter(i => i.tipo === 'servico');
  const totalMateriais = materiais.reduce((acc, curr) => acc + curr.total, 0);
  const totalServicos = servicos.reduce((acc, curr) => acc + curr.total, 0);
  const valorTotal = totalMateriais + totalServicos;
  const telefoneEmpresa = "5543996235122"; // Substitua pelo número real
  const mensagemBpadrao = encodeURIComponent(`Olá, gostaria de aprovar o orçamento Nº ${data.numero} no valor de R$ ${valorTotal.toFixed(2)}.`);
  const linkWhatsApp = `https://wa.me/${telefoneEmpresa}?text=${mensagemBpadrao}`;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>

          {/* Header Empresa */}

          <View style={styles.companyBox}>
            {data.logo ? (
              <Image src={data.logo} style={styles.logoImage} />
            ) : (
              <View style={styles.logoCircle}><Text style={styles.logoText}>LE</Text></View>
            )}

            <View style={styles.companyInfoRight}>
              <Text style={styles.companyName}>Luciano Eletrotécnica</Text>
              <Text style={styles.companyDetails}>CNPJ: 36.243.220/0001-67</Text>
              <Text style={styles.companyDetails}>(43) 9 9623-5122</Text>
            </View>
          </View>

          {/* Título do Documento */}
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.titleMain}>ORÇAMENTO</Text>
              <Text style={styles.titleSub}>Nº {data.numero}</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <View style={styles.dateCol}>
                <Text style={styles.dateLabel}>EMISSÃO</Text>
                <Text style={styles.dateValue}>{data.emissao}</Text>
              </View>
              <View style={styles.dateCol}>
                <Text style={styles.dateLabel}>VÁLIDO ATÉ</Text>
                <Text style={styles.dateValue}>{data.validade}</Text>
              </View>
            </View>
          </View>

          {/* Dados do Cliente */}
          <View style={styles.clientBox}>
            <View style={styles.clientCol1}>
              <Text style={styles.label}>CLIENTE</Text>
              <Text style={styles.clientName}>{data.cliente.nome}</Text>
              <Text style={styles.clientText}>{data.cliente.endereco1}</Text>
              <Text style={styles.clientText}>{data.cliente.endereco2}</Text>
            </View>
            <View style={styles.clientCol2}>
              <Text style={styles.label}>CONTATO</Text>
              <Text style={styles.clientText}>{data.cliente.telefone}</Text>
            </View>
          </View>

          {/* Tabela de Itens */}
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.thDesc}>DESCRIÇÃO</Text>
              <Text style={styles.thQtd}>QTD</Text>
              <Text style={styles.thUn}>UN</Text>
              <Text style={styles.thUnit}>UNITÁRIO</Text>
              <Text style={styles.thTotal}>TOTAL</Text>
            </View>

            {materiais.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>MATERIAIS</Text>
                {materiais.map((item, index) => (
                  <View key={`mat-${index}`} style={styles.tableRow}>
                    <Text style={styles.tdDesc}>{item.descricao}</Text>
                    <Text style={styles.tdQtd}>{item.qtd}</Text>
                    <Text style={styles.tdUn}>{item.un}</Text>
                    <Text style={styles.tdUnit}>-</Text>
                    {/* <Text style={styles.tdTotal}>-</Text> */}
                    <Text style={styles.tdTotal}>{formatCurrency(item.total)}</Text>
                    {/* <Text style={styles.tdUnit}>{formatCurrency(item.unitario)}</Text>
                    <Text style={styles.tdTotal}>{formatCurrency(item.total)}</Text> */}
                  </View>
                ))}
              </>
            )}

            {servicos.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>SERVIÇOS E MÃO DE OBRA</Text>
                {servicos.map((item, index) => (
                  <View key={`srv-${index}`} style={styles.tableRow}>
                    <Text style={styles.tdDesc}>{item.descricao}</Text>
                    <Text style={styles.tdQtd}>{item.qtd}</Text>
                    <Text style={styles.tdUn}>{item.un}</Text>
                    <Text style={styles.tdUnit}>-</Text>
                    <Text style={styles.tdTotal}>{formatCurrency(item.total)}</Text>
                    {/* <Text style={styles.tdTotal}>-</Text> */}
                    {/* <Text style={styles.tdUnit}>{formatCurrency(item.unitario)}</Text>
                    <Text style={styles.tdTotal}>{formatCurrency(item.total)}</Text> */}
                  </View>
                ))}
              </>
            )}
          </View>

          {/* Painéis Inferiores (Condições e Valores) */}
          <View style={styles.bottomSection}>

            {/* Esquerda */}
            <View style={styles.leftPanel}>
              <View style={styles.infoBox}>
                <Text style={styles.label}>PAGAMENTO</Text>
                <Text style={styles.boldValue}>{data.pagamento}</Text>
              </View>

              <View style={styles.gridRow}>
                <View style={styles.gridBox}>
                  <Text style={styles.label}>PRAZO</Text>
                  <Text style={styles.boldValue}>{data.prazo}</Text>
                </View>
                <View style={styles.gridBox}>
                  <Text style={styles.label}>GARANTIA</Text>
                  <Text style={styles.boldValue}>{data.garantia}</Text>
                </View>
                <View style={styles.gridBox}>
                  <Text style={styles.label}>VALIDADE</Text>
                  <Text style={styles.boldValue}>{data.validade}</Text>
                </View>
              </View>

              <View style={{ marginBottom: 15 }}>
                <Text style={styles.label}>OBSERVAÇÕES</Text>
                <Text style={styles.clientText}>{data.observacoes}</Text>
              </View>

              <View style={styles.pixBox}>
                {data.pix.qrCodeBase64 ? (
                  <Image src={data.pix.qrCodeBase64} style={{ width: 55, height: 55, marginRight: 10 }} />
                ) : (
                  <View style={styles.qrPlaceholder}>
                    <Text style={{ fontSize: 6 }}>QR CODE</Text>
                  </View>
                )}
                <View>
                  <Text style={styles.pixTitle}>DADOS PARA PAGAMENTO</Text>
                  {data.pix.descricao && <Text style={styles.pixSub}>{data.pix.descricao}</Text>}
                  <Text style={styles.pixValue}>{formatCurrency(data.pix.valor)}</Text>
                  <Text style={styles.pixKey}>Chave: {data.pix.chave}</Text>
                </View>
              </View>
            </View>

            {/* Direita */}
            <View style={styles.rightPanel}>
              <View style={styles.subtotals}>
                <Text style={styles.subtotalLabel}>Materiais</Text>
                <Text style={styles.subtotalValue}>{formatCurrency(totalMateriais)}</Text>
              </View>
              <View style={styles.subtotals}>
                <Text style={styles.subtotalLabel}>Serviços</Text>
                <Text style={styles.subtotalValue}>-</Text>
              </View>

              <View style={styles.totalBox}>
                <Text style={styles.totalLabel}>VALOR TOTAL</Text>
                <Text style={styles.totalValue}>-</Text>
                <Text style={styles.totalSub}>Consulte condições para parcelamento</Text>
              </View>

              <Link src={linkWhatsApp} style={{ textDecoration: 'none' }}>
                <View style={styles.whatsappBox}>
                  <Text style={styles.waLabel}>GOSTOU? APROVE AQUI</Text>
                  <Text style={styles.waTitle}>Aprovar pelo WhatsApp</Text>
                  <Text style={styles.waSub}>Toque aqui e a mensagem de aprovação já vai pronta</Text>
                </View>
              </Link>
            </View>
          </View>

          {/* Assinaturas */}
          <View style={styles.signatures}>
            <View style={styles.sigLine}>
              <Text style={styles.sigText}>Assinatura do cliente</Text>
            </View>
            <View style={styles.sigLine}>
              <Text style={styles.sigText}>Luciano Eletrotécnica</Text>
            </View>
          </View>

        </View>

        {/* Numeração e Rodapé */}
        <View style={styles.pageFooter} fixed>
          <Text style={styles.pageFooterText}>Luciano Eletrotécnica</Text>
          <Text style={styles.pageFooterText} render={({ pageNumber, totalPages }) => (`Página ${pageNumber} de ${totalPages}`)} />
        </View>

      </Page>
    </Document>
  );
};