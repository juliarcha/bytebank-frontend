'use client';

import { useState, useEffect } from 'react';
import CurrencyInput from 'react-currency-input-field';
import { type Transaction } from '@/data/transactions';
import CustomSelect from './CustomSelect';
import { toast } from 'sonner';

type TransactionFormData = Omit<Transaction, 'id' | 'idUnico' | 'status'>;

interface TransactionFormProps {
  onSubmit: (data: TransactionFormData) => void;
  initialData?: Transaction | null;
  containerClassName?: string;
  selectClassName?: string;
  inputClassName?: string;
  dateInputClassName?: string;
  buttonClassName?: string;
}

const TransactionForm = ({ 
  onSubmit, 
  initialData, 
  containerClassName, 
  selectClassName, 
  inputClassName,
  dateInputClassName, 
  buttonClassName 
}: TransactionFormProps) => {
  const [descricao, setDescricao] = useState('');
  const [tipo, setTipo] = useState('Pagamento');
  const [valor, setValor] = useState<string | undefined>('');
  const [data, setData] = useState('');

  useEffect(() => {
    if (initialData) {
      setDescricao(initialData.descricao);
      setTipo(initialData.tipo);
      setValor(Math.abs(initialData.valor).toString().replace('.', ','));
      setData(initialData.data);
    } else {
      setDescricao('');
      setTipo('Pagamento');
      setValor('');
      setData('');
    }
  }, [initialData]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const valorNumerico = parseFloat((valor || '0').replace(',', '.'));

    if (!valorNumerico || isNaN(valorNumerico) || !data) {
      toast.error('Por favor, preencha os campos de tipo, valor e data.');
      return;
    }
    
    const finalValor = tipo === 'Depósito' ? valorNumerico : -valorNumerico;

    onSubmit({
      descricao,
      tipo,
      valor: finalValor,
      data,
    });

    if (!initialData) {
      toast.success('Transação adicionada com sucesso!');
    } else {
      toast.success('Transação atualizada com sucesso!');
    }

    if (!initialData) {
      setDescricao('');
      setTipo('Pagamento');
      setValor('');
      setData('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 ${containerClassName || ''}`}>
      
      {initialData && (
        <div>
          <label htmlFor="description" className="block text-small font-semibold text-brand-text-primary/70 mb-2">Descrição</label>
          <input 
            id="description" 
            type="text"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Adicione uma descrição"
            className={`block p-4 bg-white rounded-brand shadow-sm 
                      border border-brand-primary-dark 
                      focus:outline-none focus:ring-2 focus:ring-brand-text-green-highlight focus:border-transparent w-full`}
          />
        </div>
      )}

      <div>
        <CustomSelect
          label="Tipo de transação"
          options={['Pagamento', 'Transferência', 'Depósito']}
          value={tipo}
          onChange={setTipo}
          className={selectClassName || 'w-full'}
          isRequired={true}
        />
      </div>

      <div>
        <label htmlFor="value" className="block text-small font-semibold text-brand-text-primary/70 mb-2">
          Valor
          <span className="text-brand-text-red-highlight ml-1">*</span>
        </label>
        <CurrencyInput
          id="value"
          name="value"
          placeholder="R$ 0,00"
          value={valor}
          onValueChange={(value) => setValor(value)}
          intlConfig={{ locale: 'pt-BR', currency: 'BRL' }}
          decimalScale={2}
          className={`block p-4 bg-white rounded-brand shadow-sm 
                    border border-brand-primary-dark 
                    focus:outline-none focus:ring-2 focus:ring-brand-text-green-highlight/50 focus:border-transparent ${inputClassName || 'w-full'}`}
        />
      </div>

      <div>
        <label htmlFor="date" className="block text-small font-semibold text-brand-text-primary/70 mb-2">
          Data
          <span className="text-brand-text-red-highlight ml-1">*</span>
        </label>
        <input 
          type="date" 
          id="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
          className={`block p-4 bg-white rounded-brand shadow-sm 
                    border border-brand-primary-dark 
                    focus:outline-none focus:ring-2 focus:ring-brand-text-green-highlight/50 focus:border-transparent ${dateInputClassName || 'w-full'}`}
        />
      </div>

      <div className={`pt-4 ${buttonClassName || 'w-full'}`}>
        <button 
          type="submit"
          
          className={`bg-brand-primary-dark text-brand-text-secondary py-4 rounded-brand font-semibold text-body transition-all hover:brightness-90 w-full`}
        >
          {initialData ? 'Atualizar transação' : 'Salvar transação'}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;