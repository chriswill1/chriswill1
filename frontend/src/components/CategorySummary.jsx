import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const CategorySummary = ({ transactions }) => {
  const categoryData = useMemo(() => {
    const expenses = {};
    const income = {};

    transactions.forEach((t) => {
      if (t.type === 'expense') {
        expenses[t.category] = (expenses[t.category] || 0) + t.amount;
      } else {
        income[t.category] = (income[t.category] || 0) + t.amount;
      }
    });

    const totalExpenses = Object.values(expenses).reduce((sum, val) => sum + val, 0);
    const totalIncome = Object.values(income).reduce((sum, val) => sum + val, 0);

    return { expenses, income, totalExpenses, totalIncome };
  }, [transactions]);

  const renderCategoryBars = (data, total, colorClass) => {
    if (Object.keys(data).length === 0) {
      return <p className="text-center text-gray-500 py-8">Aucune donnée pour ce mois</p>;
    }

    const sortedData = Object.entries(data).sort((a, b) => b[1] - a[1]);

    return (
      <div className="space-y-4">
        {sortedData.map(([category, amount]) => {
          const percentage = total > 0 ? (amount / total) * 100 : 0;
          return (
            <div key={category} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{category}</span>
                <span className="text-sm font-bold text-gray-800">
                  {amount.toFixed(2)} € ({percentage.toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full ${colorClass} transition-all duration-500 rounded-full`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg">
      <CardHeader>
        <CardTitle>Répartition par catégorie</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="expenses" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger 
              value="expenses"
              className="data-[state=active]:bg-red-500 data-[state=active]:text-white transition-all duration-200"
            >
              Dépenses
            </TabsTrigger>
            <TabsTrigger 
              value="income"
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white transition-all duration-200"
            >
              Revenus
            </TabsTrigger>
          </TabsList>
          <TabsContent value="expenses" className="mt-0">
            {renderCategoryBars(
              categoryData.expenses,
              categoryData.totalExpenses,
              'bg-gradient-to-r from-red-400 to-red-500'
            )}
          </TabsContent>
          <TabsContent value="income" className="mt-0">
            {renderCategoryBars(
              categoryData.income,
              categoryData.totalIncome,
              'bg-gradient-to-r from-green-400 to-green-500'
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default CategorySummary;