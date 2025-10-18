// Mock data for budget planner
export const EXPENSE_CATEGORIES = [
  'Alimentation',
  'Transport',
  'Loisirs',
  'Factures',
  'Shopping',
  'Santé',
  'Logement',
  'Autres'
];

export const INCOME_CATEGORIES = [
  'Salaire',
  'Freelance',
  'Investissements',
  'Autres'
];

export const MOCK_TRANSACTIONS = [
  {
    id: '1',
    type: 'expense',
    amount: 45.50,
    category: 'Alimentation',
    description: 'Courses au supermarché',
    date: '2025-07-15'
  },
  {
    id: '2',
    type: 'income',
    amount: 2500,
    category: 'Salaire',
    description: 'Salaire mensuel',
    date: '2025-07-01'
  },
  {
    id: '3',
    type: 'expense',
    amount: 80,
    category: 'Transport',
    description: 'Pass transport mensuel',
    date: '2025-07-05'
  },
  {
    id: '4',
    type: 'expense',
    amount: 120,
    category: 'Factures',
    description: 'Électricité',
    date: '2025-07-10'
  },
  {
    id: '5',
    type: 'expense',
    amount: 55,
    category: 'Loisirs',
    description: 'Cinéma et restaurant',
    date: '2025-07-12'
  },
  {
    id: '6',
    type: 'income',
    amount: 300,
    category: 'Freelance',
    description: 'Projet web',
    date: '2025-07-18'
  },
  {
    id: '7',
    type: 'expense',
    amount: 35,
    category: 'Alimentation',
    description: 'Restaurant',
    date: '2025-07-20'
  },
  {
    id: '8',
    type: 'expense',
    amount: 90,
    category: 'Shopping',
    description: 'Vêtements',
    date: '2025-07-22'
  }
];