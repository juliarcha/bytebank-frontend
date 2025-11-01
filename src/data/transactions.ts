export type Transaction = {
  id: number;
  idUnico: string;
  descricao: string;
  tipo: string;
  status: 'Concluída' | 'Pendente';
  valor: number;
  data: string;
};

const mockTransactions: Transaction[] = [
  { id: 1, idUnico: 'trn_1h9z3x8j', descricao: 'Salário', tipo: 'Depósito', status: 'Concluída', valor: 7500.00, data: '2025-09-28' },
  { id: 2, idUnico: 'trn_a4f8e2p1', descricao: 'Aluguel', tipo: 'Pagamento', status: 'Concluída', valor: -1800.00, data: '2025-09-25' },
  { id: 3, idUnico: 'trn_b7k2m5n8', descricao: 'PIX Enviado - Angélica Ribeiro', tipo: 'Transferência', status: 'Concluída', valor: -180.00, data: '2025-09-22' },
  { id: 4, idUnico: 'trn_c1g6h9q4', descricao: 'Projeto freelance', tipo: 'Depósito', status: 'Concluída', valor: 1200.00, data: '2025-09-20' },
  { id: 5, idUnico: 'trn_d9j3l7o2', descricao: 'Conta de luz', tipo: 'Pagamento', status: 'Concluída', valor: -210.30, data: '2025-09-18' },
  { id: 6, idUnico: 'trn_e5s4t6u9', descricao: 'Venda de item usado', tipo: 'Depósito', status: 'Concluída', valor: 300.00, data: '2025-09-15' },
  { id: 7, idUnico: 'trn_f2v8w1x7', descricao: 'Supermercado', tipo: 'Pagamento', status: 'Concluída', valor: -650.45, data: '2025-09-12' },
  { id: 8, idUnico: 'trn_g3b5c4d6', descricao: 'Assinatura - Internet/TV', tipo: 'Pagamento', status: 'Pendente', valor: -129.90, data: '2025-09-10' },
  { id: 9, idUnico: 'trn_h8i9j0k1', descricao: 'PIX Enviado - João Carlos Andrade', tipo: 'Transferência', status: 'Concluída', valor: -250.00, data: '2025-09-05' },
  { id: 10, idUnico: 'trn_k7m6n5p3', descricao: 'Presente de aniversário', tipo: 'Pagamento', status: 'Concluída', valor: -150.00, data: '2025-09-02' },
];

export const sortedTransactions = mockTransactions.sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());