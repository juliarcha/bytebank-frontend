'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import VisibilityIcon from './components/icons/VisibilityIcon';
import VisibilityOffIcon from './components/icons/VisibilityOffIcon';
import TransactionForm from './components/TransactionForm';
import { useTransactions } from '@/context/TransactionsContext';
import { type Transaction } from '@/data/transactions';

type TransactionFormData = Omit<Transaction, 'id' | 'idUnico' | 'status'>;

export default function HomePage() {
  const [dataAtual, setDataAtual] = useState('');
  const [isBalanceVisible, setIsBalanceVisible] = useState(false);
  
  const { transactions, finalBalance, addTransaction } = useTransactions();

  const DADOS_EXTRATO_PREVIEW = transactions.slice(0, 5);

  React.useEffect(() => {
    const hoje = new Date();
    const diaDaSemana = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(hoje);
    const dataFormatada = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(hoje);
    const diaCapitalizado = diaDaSemana.charAt(0).toUpperCase() + diaDaSemana.slice(1);
    setDataAtual(`${diaCapitalizado}, ${dataFormatada}`);
  }, []);
  
  const handleHomepageSubmit = (formData: TransactionFormData) => {
    addTransaction(formData);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 xl:gap-6">

      <div className="xl:col-span-2 space-y-8 xl:space-y-6">

        <section className="relative bg-brand-primary-dark text-brand-text-secondary p-8 rounded-brand shadow-lg h-[720px] xl:h-[400px] flex flex-col justify-between">
          <Image
            src="/images/balance-illustration-desktop.svg"
            alt=""
            fill
            className="hidden xl:block object-cover z-0 opacity-25"
          />
          <Image
            src="/images/balance-illustration-mobile.svg"
            alt=""
            width={300}
            height={200}
            className="block xl:hidden absolute bottom-0 left-1/2 -translate-x-1/2 z-0 opacity-50"
          />

          <div className="relative z-10 flex flex-col items-center xl:items-start h-full">
            
            <div className="text-center xl:text-left">
              <h1 className="text-heading">Olá, Joana! :)</h1>
              <p className="text-small text-brand-text-secondary/80 mt-4">{dataAtual}</p>
            </div>
            <div className="flex flex-col mt-12 xl:mt-0 xl:absolute xl:bottom-8 xl:right-8 xl:w-60 w-60">
              <div className="flex items-center gap-2">
                <span className="text-body font-bold">Saldo</span>
                <button onClick={() => setIsBalanceVisible(!isBalanceVisible)}>
                  {isBalanceVisible ? (
                    <VisibilityIcon className="w-6 h-6" />
                  ) : (
                    <VisibilityOffIcon className="w-6 h-6" />
                  )}
                </button>
              </div>
              <div className="w-full h-0.5 bg-brand-text-red-highlight my-2"></div>
              <span className="text-body text-brand-text-secondary opacity-80 mt-1">Conta corrente</span>
              <p className="text-heading my-2">
                {isBalanceVisible 
                  ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(finalBalance)
                  : 'R$ ******'
                }
              </p>
            </div>
          </div>
        </section>

        <section className="relative bg-brand-primary-light/70 p-8 rounded-brand h-[820px] xl:h-auto overflow-visible xl:overflow-hidden">
          <h2 className="text-heading mb-8 xl:text-left">Nova transação</h2>
          <TransactionForm
            onSubmit={handleHomepageSubmit}
            selectClassName="w-full"
            inputClassName="w-full xl:w-2/3"
            dateInputClassName="w-full xl:w-1/2"
            buttonClassName="w-full mx-auto xl:mx-0 xl:w-1/2"
          />
          <Image
            src="/images/transaction-illustration.svg"
            alt=""
            width={230}
            height={230}
            className="hidden xl:block absolute bottom-0 right-8 z-0"
          />
          <Image
            src="/images/transaction-illustration.svg"
            alt=""
            width={300}
            height={300}
            className="block xl:hidden absolute -bottom-0 left-1/2 -translate-x-1/2 z-0"
          />
        </section>
      </div>

      <aside className="bg-white p-8 rounded-brand shadow-sm">
        <h2 className="text-heading mb-4">Extrato</h2>
        <ul className="space-y-4">
          {DADOS_EXTRATO_PREVIEW.map((transacao) => (
            <li key={transacao.id} className="flex justify-between items-start border-b border-gray-200 py-4 last:border-b-0">
              
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-small text-brand-text-primary/80 font-semibold capitalize">
                  {new Date(transacao.data).toLocaleDateString('pt-BR', { month: 'long' })}
                </span>
                <span className="text-body text-brand-text-primary mt-1 break-words">
                  {transacao.tipo}
                </span>
                <span className={`text-body font-bold mt-1 ${transacao.valor > 0 ? 'text-brand-text-green-highlight' : 'text-brand-text-red-highlight'}`}>
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(transacao.valor)}
                </span>
              </div>
              
              <div className="text-small text-gray-500 flex-shrink-0 ml-4">
                {new Date(transacao.data).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
              </div>
            </li>
          ))}
        </ul>
        <div className="my-4 flex justify-center pt-4">
          <Link 
            href="/transactions"
            className="text-small px-8 py-4 font-semibold rounded-brand text-brand-text-primary/80 bg-brand-text-green-highlight/15 hover:bg-brand-text-green-highlight/25 focus:bg-brand-text-green-highlight/40 hover:text-brand-text-primary/80 transition-colors whitespace-nowrap"
          >
            Ver todas as transações
          </Link>
        </div>
      </aside>
    </div>
  );
}