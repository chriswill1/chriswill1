import React, { useState, useEffect, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import CategorySummary from '../components/CategorySummary';
import MonthSelector from '../components/MonthSelector';
import { MOCK_TRANSACTIONS } from '../mock';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  useEffect(() => {
    // Load from localStorage or use mock data
    const saved = localStorage.getItem('budget-transactions');
    if (saved) {
      setTransactions(JSON.parse(saved));
    } else {
      setTransactions(MOCK_TRANSACTIONS);
      localStorage.setItem('budget-transactions', JSON.stringify(MOCK_TRANSACTIONS));
    }
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const transactionMonth = t.date.substring(0, 7);
      return transactionMonth === selectedMonth;
    });
  }, [transactions, selectedMonth]);

  const summary = useMemo(() => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    return {
      income,
      expenses,
      balance: income - expenses
    };
  }, [filteredTransactions]);

  const handleAddTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now().toString()
    };
    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    localStorage.setItem('budget-transactions', JSON.stringify(updated));
    setShowForm(false);
  };

  const handleDeleteTransaction = (id) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    localStorage.setItem('budget-transactions', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Mon Budget</h1>
            <p className="text-gray-600">Gérez vos finances simplement</p>
          </div>
          <Button 
            onClick={() => setShowForm(!showForm)}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nouvelle transaction
          </Button>
        </div>

        <MonthSelector 
          selectedMonth={selectedMonth} 
          onMonthChange={setSelectedMonth} 
        />

        {showForm && (
          <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
            <TransactionForm 
              onSubmit={handleAddTransaction}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Revenus</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {summary.income.toFixed(2)} €
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-red-200 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Dépenses</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">
                {summary.expenses.toFixed(2)} €
              </p>
            </CardContent>
          </Card>

          <Card className={`bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 ${
            summary.balance >= 0 ? 'border-blue-200' : 'border-orange-200'
          }`}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Solde</CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${
                summary.balance >= 0 ? 'text-blue-600' : 'text-orange-600'
              }`}>
                {summary.balance.toFixed(2)} €
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CategorySummary transactions={filteredTransactions} />
          <TransactionList 
            transactions={filteredTransactions}
            onDelete={handleDeleteTransaction}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;