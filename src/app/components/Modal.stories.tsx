import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Modal from './Modal';
import TransactionForm from './TransactionForm';
import { type Transaction } from '@/data/transactions';
import EditIcon from './icons/EditIcon';
import DetailsIcon from './icons/DetailsIcon';

type TransactionFormData = Omit<Transaction, 'id' | 'idUnico' | 'status'>;

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  argTypes: {
    isOpen: { control: false },
    onClose: { action: 'closed' },
    children: { control: false },
    title: { control: 'text' },
  },
  args: {
    title: 'Título padrão do modal', 
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const AddTransaction: Story = {
  name: "AddTransaction",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const mockSubmit = (data: TransactionFormData) => {
      console.log('Formulário de adição enviado:', data);
      setIsOpen(false);
    };

    return (
      <div className="p-8">
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-brand-primary-dark text-white p-3 rounded-brand"
        >
          Nova transação
        </button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        >
          <TransactionForm onSubmit={mockSubmit} />
        </Modal>
      </div>
    );
  },
  args: {
    title: "Adicionar transação",
  },
};

const mockEditTransaction: Transaction = {
  id: 5,
  idUnico: 'trn_d9j3l7o2',
  tipo: 'Pagamento',
  valor: -210.30,
  data: '2025-09-18',
  descricao: 'Conta de luz',
  status: 'Concluída'
};

export const EditTransaction: Story = {
  name: "EditTransaction",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const mockEditSubmit = (data: TransactionFormData) => {
      console.log('Formulário de edição enviado:', data);
      setIsOpen(false);
    };

    return (
      <div className="p-8">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-brand-primary-dark transition-colors"
          aria-label="Abrir modal de edição"
        >
          <EditIcon className="w-8 h-8" />
        </button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        >
          <TransactionForm 
            onSubmit={mockEditSubmit} 
            initialData={mockEditTransaction} 
          />
        </Modal>
      </div>
    );
  },
  args: {
    title: 'Editar transação',
  },
};

const mockDetailsTransactionData: Transaction = {
  id: 8,
  idUnico: 'trn_g3b5c4d6',
  tipo: 'Pagamento',
  valor: -129.90,
  data: '2025-09-10',
  descricao: '',
  status: 'Concluída'
};

export const DetailsTransactionDefault: Story = {
  name: "DetailsTransactionDefault",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const [storyDescriptionInput, setStoryDescriptionInput] = useState(''); 
    
    const [viewingTransaction, setViewingTransaction] = 
        useState<Transaction>(mockDetailsTransactionData); 

    const handleStorySaveDescription = () => {
       console.log('Descrição salva:', storyDescriptionInput);
       const updatedTransaction = { 
         ...viewingTransaction, 
         descricao: storyDescriptionInput 
       };
       setViewingTransaction(updatedTransaction);
       setStoryDescriptionInput('');
    }

    return (
      <div className="p-8">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-brand-primary-dark transition-colors"
          aria-label="Abrir modal de detalhes"
        >
          <DetailsIcon className="w-8 h-8" />
        </button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
        >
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
                    value={storyDescriptionInput}
                    onChange={(e) => setStoryDescriptionInput(e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-brand"
                    placeholder="Adicione uma descrição"
                  />
                  <button 
                    onClick={handleStorySaveDescription} 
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
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${viewingTransaction.status === 'Concluída' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {viewingTransaction.status}
                </span>
              </p>
              
              <div className="col-span-2 border-t pt-2 mt-2 flex justify-between items-center">
                <p className="font-medium text-gray-500">ID da transação</p>
                <p className="font-mono text-gray-500">{viewingTransaction.idUnico}</p>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    );
  },
  args: {
    title: 'Detalhes da transação', 
  },
};

const mockDetailsWithDesc: Transaction = { 
  id: 8,
  idUnico: 'trn_g3b5c4d7',
  tipo: 'Pagamento',
  valor: -129.90,
  data: '2025-09-10',
  descricao: 'Assinatura - Internet/TV',
  status: 'Pendente'
};

export const DetailsTransactionVariant: Story = {
  name: "DetailsTransactionVariant",
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
       <div className="p-8">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-brand-primary-dark transition-colors"
          aria-label="Abrir modal de detalhes"
        >
          <DetailsIcon className="w-8 h-8" />
        </button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        >
          <div className="space-y-4 text-small">
            <div className="p-4 rounded-brand bg-gray-50 border">
               <p className={`text-heading mb-1 ${mockDetailsWithDesc.valor > 0 ? 'text-brand-text-green-highlight' : 'text-brand-text-red-highlight'}`}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(mockDetailsWithDesc.valor)}
              </p>
              <p className="text-body font-semibold text-brand-text-primary">{mockDetailsWithDesc.descricao}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
              <p className="font-medium text-gray-500">Data</p>
              <p className="text-right font-medium text-brand-text-primary">{new Date(mockDetailsWithDesc.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</p>

              <p className="font-medium text-gray-500">Tipo</p>
              <p className="text-right font-medium text-brand-text-primary">{mockDetailsWithDesc.tipo}</p>

              <p className="font-medium text-gray-500">Status</p>
              <p className="text-right font-medium">
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${mockDetailsWithDesc.status === 'Concluída' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {mockDetailsWithDesc.status}
                </span>
              </p>
              
              <div className="col-span-2 border-t pt-2 mt-2 flex justify-between items-center">
                <p className="font-medium text-gray-500">ID da Transação</p>
                <p className="font-mono text-gray-500">{mockDetailsWithDesc.idUnico}</p>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    );
  },
  args: {
    title: 'Detalhes da transação',
  },
}