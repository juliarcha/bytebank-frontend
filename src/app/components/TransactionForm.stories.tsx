import type { Meta, StoryObj } from '@storybook/react';
import TransactionForm from './TransactionForm';
import { type Transaction } from '@/data/transactions';

const meta: Meta<typeof TransactionForm> = {
  title: 'Components/TransactionForm',
  component: TransactionForm,
  decorators: [(Story) => <div className="p-8 max-w-lg mx-auto"><Story /></div>],

  argTypes: {
    onSubmit: { action: 'submitted' },
    initialData: { control: false },
    containerClassName: { control: 'text' },
    selectClassName: { control: 'text' },
    inputClassName: { control: 'text' },
    dateInputClassName: { control: 'text' },
    buttonClassName: { control: 'text' },
  },
  
  args: {
    onSubmit: (data) => {
        console.log('Dados enviados:', data); 
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const AddForm: Story = {
  name: "AddForm",
  args: {
    initialData: null,
    buttonClassName: 'w-full',
  },
};

const mockEditData: Transaction = {
  id: 5,
  idUnico: 'trn_d9j3l7o2',
  tipo: 'Pagamento',
  valor: -210.30,
  data: '2025-09-18',
  descricao: 'Conta de luz',
  status: 'Concluída'
};

export const EditForm: Story = {
  name: "EditForm",
  args: {
    initialData: mockEditData,
    buttonClassName: 'w-full',
    onSubmit: (data) => {
        console.log('Dados enviados:', data); 
    },
  },
};