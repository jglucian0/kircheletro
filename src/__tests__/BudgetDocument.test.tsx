import { render } from '@testing-library/react';
import { BudgetDocument } from '../components/pdf/BudgetDocument';

// Isola o @react-pdf/renderer para evitar falhas no JSDOM
jest.mock('@react-pdf/renderer', () => ({
  Document: ({ children }: any) => <div data-testid="pdf-document">{children}</div>,
  Page: ({ children }: any) => <div data-testid="pdf-page">{children}</div>,
  Text: ({ children }: any) => <span>{children}</span>,
  View: ({ children }: any) => <div>{children}</div>,
  StyleSheet: { create: (styles: any) => styles },
}));

describe('Componente BudgetDocument', () => {
  it('deve processar os dados do cliente e o total corretamente', () => {
    const mockData = {
      cliente: 'Luciano Eletrotécnica - Teste',
      total: 1250.00,
    };

    const { getByText } = render(<BudgetDocument data={mockData} />);

    expect(getByText('Cliente: Luciano Eletrotécnica - Teste')).toBeInTheDocument();
    expect(getByText('Valor Total: R$ 1250.00')).toBeInTheDocument();
  });
});