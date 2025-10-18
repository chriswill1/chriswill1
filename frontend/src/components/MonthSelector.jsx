import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const MonthSelector = ({ selectedMonth, onMonthChange }) => {
  const changeMonth = (direction) => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month - 1);
    
    if (direction === 'prev') {
      date.setMonth(date.getMonth() - 1);
    } else {
      date.setMonth(date.getMonth() + 1);
    }
    
    const newMonth = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    onMonthChange(newMonth);
  };

  const formatMonth = (monthStr) => {
    const [year, month] = monthStr.split('-');
    const date = new Date(year, month - 1);
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  const isCurrentMonth = () => {
    const now = new Date();
    const current = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    return selectedMonth === current;
  };

  return (
    <div className="flex items-center justify-center gap-4 mb-8">
      <Button
        variant="outline"
        size="icon"
        onClick={() => changeMonth('prev')}
        className="hover:bg-white hover:shadow-md transition-all duration-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      
      <div className="text-center min-w-[200px]">
        <h2 className="text-2xl font-bold text-gray-800 capitalize">
          {formatMonth(selectedMonth)}
        </h2>
        {isCurrentMonth() && (
          <span className="text-xs text-blue-600 font-medium">Mois actuel</span>
        )}
      </div>
      
      <Button
        variant="outline"
        size="icon"
        onClick={() => changeMonth('next')}
        className="hover:bg-white hover:shadow-md transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default MonthSelector;