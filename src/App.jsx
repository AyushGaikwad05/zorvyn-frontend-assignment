import React, { useState } from 'react';
import { FinanceProvider } from './context/FinanceContext';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import DashboardCharts from './components/DashboardCharts';
import Insights from './components/Insights';
import TransactionList from './components/TransactionList';
import TransactionModal from './components/TransactionModal';

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleAddTransaction = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Financial Dashboard
          </h2>
          <p className="mt-1 flex items-center text-sm text-slate-500 dark:text-slate-400">
            Overview of your financial activity.
          </p>
        </div>

        <SummaryCards />
        
        <DashboardCharts />
        
        <Insights />
        
        <TransactionList 
          onAddTransaction={handleAddTransaction}
          onEditTransaction={handleEditTransaction}
        />
      </main>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingTransaction={editingTransaction}
      />
    </div>
  );
};

const App = () => {
  return (
    <FinanceProvider>
      <Dashboard />
    </FinanceProvider>
  );
};

export default App;
