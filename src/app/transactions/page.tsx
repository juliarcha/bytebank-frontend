'use client';

import { useState } from 'react';
import EditIcon from '../components/icons/EditIcon';
import DeleteIcon from '../components/icons/DeleteIcon';
import DetailsIcon from '../components/icons/DetailsIcon';
import Modal from '../components/Modal';
import TransactionForm from '../components/TransactionForm';
import { useTransactions } from '@/context/TransactionsContext';
import { type Transaction } from '@/data/transactions';
import { toast } from 'sonner';

type TransactionFormData = Omit<Transaction, 'id' | 'idUnico' | 'status'>;

export default function TransacoesPage() {
  const { transactions, addTransaction, deleteTransaction, editTransaction } = useTransactions();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [viewingTransaction, setViewingTransaction] = useState<Transaction | null>(null);
  const [descriptionInput, setDescriptionInput] = useState('');

  const handleDelete = (id: number) => {
    toast.error('Tem certeza que deseja excluir esta transação?', {
      action: {
        label: 'Excluir',
        onClick: () => {
          deleteTransaction(id);
          toast.success('Transação excluída com sucesso.');
        },
      },
      cancel: {
        label: 'Cancelar',
        onClick: () => {
          toast.info('Ação cancelada.');
        }
      },
    });
  };

  const handleAddTransaction = (formData: TransactionFormData) => {
    addTransaction(formData);
    setIsAddModalOpen(false); 
  };
  
  const handleOpenEditModal = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsEditModalOpen(true);
  };

  const handleEditTransaction = (formData: TransactionFormData) => {
    if (!editingTransaction) return;
    editTransaction(editingTransaction.id, formData);
    setIsEditModalOpen(false);
    setEditingTransaction(null);
  };

  const handleOpenDetailsModal = (transaction: Transaction) => {
    setViewingTransaction(transaction);
    setIsDetailsModalOpen(true);
  };

  const handleSaveDescription = () => {
    if (viewingTransaction) {
      const formData = {
        descricao: descriptionInput,
        tipo: viewingTransaction.tipo,
        valor: viewingTransaction.valor,
        data: viewingTransaction.data,
      };
      
      editTransaction(viewingTransaction.id, formData);
      
      setViewingTransaction({
        ...viewingTransaction,
        descricao: descriptionInput,
      });

      setDescriptionInput(''); 
    }
  };

  return (
    <>
      <div className="bg-white p-8 md:p-8 rounded-brand shadow-md">
        <div className="flex flex-col xl:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-heading text-brand-text-primary whitespace-nowrap">
            Minhas transações
          </h1>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-brand-primary-dark text-white font-semibold py-3 px-5 rounded-brand hover:brightness-90 transition-opacity w-full xl:w-auto whitespace-nowrap"
          >
            Nova transação
          </button>
        </div>

        <div className="hidden xl:block overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tipo
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Valor
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Ações</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {transactions.map((transacao) => (
                <tr key={transacao.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-small font-medium text-brand-text-primary">{transacao.tipo}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-small text-gray-500">
                      {new Date(transacao.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-small font-semibold ${transacao.valor > 0 ? 'text-brand-text-green-highlight' : 'text-brand-text-red-highlight'}`}>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transacao.valor)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-small">
                    <div className="flex items-center justify-end">
                      <button 
                        className="p-1"
                        onClick={() => handleOpenDetailsModal(transacao)}
                      >
                        <DetailsIcon className="w-6 h-6 text-gray-400 hover:text-brand-primary-dark transition-colors" />
                      </button>
                      <button 
                        className="p-1"
                        onClick={() => handleOpenEditModal(transacao)}
                      >
                        <EditIcon className="w-6 h-6 text-gray-400 hover:text-brand-primary-dark/50 transition-colors" />
                      </button>
                      <button 
                        onClick={() => handleDelete(transacao.id)}
                        className="text-gray-500 hover:text-brand-text-red-highlight p-1"
                      >
                        <DeleteIcon className="w-6 h-6 text-gray-400 hover:text-brand-text-red-highlight transition-colors" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="block xl:hidden space-y-4">
          {transactions.map((transacao) => (
            <div key={transacao.id} className="p-4 border border-gray-200 rounded-lg shadow-sm">
              <div className="flex justify-between items-start">
                <span className="text-body font-semibold text-brand-text-primary">{transacao.tipo}</span>
                <span className={`text-body font-semibold ${transacao.valor > 0 ? 'text-brand-text-green-highlight' : 'text-brand-text-red-highlight'}`}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transacao.valor)}
                </span>
              </div>
              <div className="text-small text-gray-500 mt-1">
                {new Date(transacao.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
              </div>
              <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
                <button 
                  className="p-1"
                  onClick={() => handleOpenDetailsModal(transacao)}
                >
                  <DetailsIcon className="w-5 h-5 text-gray-400 hover:text-brand-primary-dark transition-colors" />
                </button>
                <button 
                  className="p-1"
                  onClick={() => handleOpenEditModal(transacao)}
                >
                  <EditIcon className="w-5 h-5 text-gray-400 hover:text-brand-primary-dark transition-colors" />
                </button>
                <button 
                  onClick={() => handleDelete(transacao.id)}
                  className="text-gray-500 hover:text-brand-text-red-highlight p-1"
                >
                  <DeleteIcon className="w-5 h-5 text-gray-400 hover:text-brand-text-red-highlight transition-colors" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Adicionar transação"
      >
        <TransactionForm onSubmit={handleAddTransaction} />
      </Modal>
      
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        title="Editar transação"
      >
        <TransactionForm 
          onSubmit={handleEditTransaction}
          initialData={editingTransaction}
        />
      </Modal>

      <Modal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        title="Detalhes da transação"
      >
        {viewingTransaction && (
          <div className="space-y-4 text-small">
            <div className="p-4 rounded-brand bg-gray-50 border">
              <p className={`text-heading mb-1 ${viewingTransaction.valor > 0 ? 'text-brand-text-green-highlight' : 'text-brand-text-red-highlight'}`}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(viewingTransaction.valor)}
              </p>

              {viewingTransaction.descricao ? (
                <p className="text-body font-semibold text-brand-text-primary">{viewingTransaction.descricao}</p>
              ) : (
                <div className="flex items-center gap-2 mt-2">
                  <input 
                    type="text"
                    value={descriptionInput}
                    onChange={(e) => setDescriptionInput(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-brand"
                    placeholder="Adicione uma descrição"
                  />
                  <button 
                    onClick={handleSaveDescription}
                    className="bg-brand-text-green-highlight text-white font-semibold px-3 py-2 rounded-brand"
                  >
                    Salvar
                  </button>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
              <p className="font-medium text-gray-500">Data</p>
              <p className="text-right font-medium text-brand-text-primary">{new Date(viewingTransaction.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</p>

              <p className="font-medium text-gray-500">Tipo</p>
              <p className="text-right font-medium text-brand-text-primary">{viewingTransaction.tipo}</p>

              <p className="font-medium text-gray-500">Status</p>
              <p className="text-right font-medium">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${viewingTransaction.status === 'Concluída' ? 'bg-brand-text-green-highlight/15 text-brand-text-green-highlight' : 'bg-yellow-100 text-yellow-800'}`}>
                  {viewingTransaction.status}
                </span>
              </p>
              
              <div className="col-span-2 border-t pt-2 mt-2 flex justify-between items-center">
                <p className="font-medium text-gray-500">ID da transação</p>
                <p className="font-mono text-gray-500">{viewingTransaction.idUnico}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}