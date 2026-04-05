import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const SummaryCards = () => {
  const { transactions } = useFinance();

  const { income, expense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach(t => {
      if (t.type === 'income') income += t.amount;
      if (t.type === 'expense') expense += t.amount;
    });

    return { income, expense, balance: income - expense };
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="card p-6 bg-gradient-to-br from-primary-600 to-primary-700 text-white border-none shadow-lg shadow-primary-500/30">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-primary-100 font-medium">Total Balance</h3>
          <div className="p-2 bg-white/20 rounded-lg">
            <DollarSign size={20} />
          </div>
        </div>
        <div className="text-3xl font-bold tracking-tight mb-1">
          {formatCurrency(balance)}
        </div>
        <div className="text-primary-100 text-sm">
          Updated just now
        </div>
      </div>

      <div className="card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-slate-500 dark:text-slate-400 font-medium">Total Income</h3>
          <div className="p-2 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-lg">
            <ArrowUpRight size={20} />
          </div>
        </div>
        <div className="text-3xl font-bold tracking-tight mb-1 text-slate-900 dark:text-white">
          {formatCurrency(income)}
        </div>
        <div className="text-emerald-600 dark:text-emerald-400 text-sm font-medium flex items-center gap-1">
          <span>+2.5%</span> <span className="text-slate-500 dark:text-slate-400 font-normal">from last month</span>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-slate-500 dark:text-slate-400 font-medium">Total Expenses</h3>
          <div className="p-2 bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 rounded-lg">
            <ArrowDownRight size={20} />
          </div>
        </div>
        <div className="text-3xl font-bold tracking-tight mb-1 text-slate-900 dark:text-white">
          {formatCurrency(expense)}
        </div>
        <div className="text-rose-600 dark:text-rose-400 text-sm font-medium flex items-center gap-1">
          <span>+4.1%</span> <span className="text-slate-500 dark:text-slate-400 font-normal">from last month</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
