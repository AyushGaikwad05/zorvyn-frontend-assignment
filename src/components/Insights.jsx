import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { TrendingUp, AlertCircle, ShoppingBag } from 'lucide-react';

const Insights = () => {
  const { transactions } = useFinance();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    if (expenses.length === 0) return null;

    // Highest spending category
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    
    const topCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b);
    
    // Largest single expense
    const largestExpense = [...expenses].sort((a, b) => b.amount - a.amount)[0];

    return {
      topCategory: { name: topCategory, amount: categoryTotals[topCategory] },
      largestExpense
    };
  }, [transactions]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (!insights) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="card p-6 flex items-start gap-4">
        <div className="p-3 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-lg shrink-0">
          <TrendingUp size={24} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Highest Spending Category</h3>
          <p className="text-lg font-semibold mb-1">
            {insights.topCategory.name}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            You've spent <span className="font-medium text-slate-900 dark:text-white">{formatCurrency(insights.topCategory.amount)}</span> in this category.
          </p>
        </div>
      </div>

      <div className="card p-6 flex items-start gap-4">
        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg shrink-0">
          <AlertCircle size={24} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Largest Single Expense</h3>
          <p className="text-lg font-semibold mb-1">
            {insights.largestExpense.description}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <span className="font-medium text-slate-900 dark:text-white">{formatCurrency(insights.largestExpense.amount)}</span> on {new Date(insights.largestExpense.date).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
