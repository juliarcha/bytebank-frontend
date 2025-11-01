'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { sortedTransactions, type Transaction } from '@/data/transactions';

interface TransactionsContextType {
  transactions: Transaction[];
  finalBalance: number;
  addTransaction: (data: Omit<Transaction, 'id' | 'idUnico' | 'status'>) => void;
  deleteTransaction: (id: number) => void;
  editTransaction: (id: number, data: Omit<Transaction, 'id' | 'idUnico' | 'status'>) => void;
}

const TransactionsContext = createContext<TransactionsContextType | null>(null);

export const TransactionsProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>(sortedTransactions);

  const finalBalance = transactions.reduce(
    (total, transaction) => total + transaction.valor,
    0
  );

  const addTransaction = (formData: Omit<Transaction, 'id' | 'idUnico' | 'status'>) => {
    const newTransaction: Transaction = {
      id: Date.now(),
      idUnico: `trn_${Math.random().toString(36).substring(2, 9)}`,
      status: 'Concluída',
      ...formData,
    };
    setTransactions(prevTransactions => [newTransaction, ...prevTransactions]);
  };

  const deleteTransaction = (idToDelete: number) => {
    setTransactions(prevTransactions =>
      prevTransactions.filter(transaction => transaction.id !== idToDelete)
    );
  };

  const editTransaction = (idToEdit: number, formData: Omit<Transaction, 'id' | 'idUnico' | 'status'>) => {
    setTransactions(prevTransactions =>
      prevTransactions.map(transaction =>
        transaction.id === idToEdit
          ? { ...transaction, ...formData }
          : transaction
      )
    );
  };

  const value = {
    transactions,
    finalBalance,
    addTransaction,
    deleteTransaction,
    editTransaction,
  };

  return (
    <TransactionsContext.Provider value={value}>
      {children}
    </TransactionsContext.Provider>
  );
};

export const useTransactions = () => {
  const context = useContext(TransactionsContext);
  if (!context) {
    throw new Error('useTransactions deve ser usado dentro de um TransactionsProvider');
  }
  return context;
};