export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Rental', 'Refund', 'Gift'],
  expense: ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Bills & Utilities', 'Healthcare', 'Education', 'Travel', 'Subscriptions', 'Groceries'],
}

export const ALL_CATEGORIES = [...CATEGORIES.income, ...CATEGORIES.expense]

export const mockTransactions = [
  // January 2026
  { id: 1, date: '2026-01-02', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 2, date: '2026-01-03', description: 'Grocery Store', amount: 89.50, category: 'Groceries', type: 'expense' },
  { id: 3, date: '2026-01-05', description: 'Electric Bill', amount: 142.30, category: 'Bills & Utilities', type: 'expense' },
  { id: 4, date: '2026-01-07', description: 'Netflix Subscription', amount: 15.99, category: 'Subscriptions', type: 'expense' },
  { id: 5, date: '2026-01-08', description: 'Freelance Web Design', amount: 850, category: 'Freelance', type: 'income' },
  { id: 6, date: '2026-01-10', description: 'Restaurant Dinner', amount: 65.40, category: 'Food & Dining', type: 'expense' },
  { id: 7, date: '2026-01-12', description: 'Gas Station', amount: 48.20, category: 'Transportation', type: 'expense' },
  { id: 8, date: '2026-01-15', description: 'Online Shopping - Clothes', amount: 129.99, category: 'Shopping', type: 'expense' },
  { id: 9, date: '2026-01-18', description: 'Movie Tickets', amount: 32.00, category: 'Entertainment', type: 'expense' },
  { id: 10, date: '2026-01-20', description: 'Dividend Payment', amount: 120.00, category: 'Investments', type: 'income' },
  { id: 11, date: '2026-01-22', description: 'Pharmacy', amount: 28.75, category: 'Healthcare', type: 'expense' },
  { id: 12, date: '2026-01-25', description: 'Uber Rides', amount: 36.50, category: 'Transportation', type: 'expense' },

  // February 2026
  { id: 13, date: '2026-02-01', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 14, date: '2026-02-03', description: 'Grocery Store', amount: 112.30, category: 'Groceries', type: 'expense' },
  { id: 15, date: '2026-02-05', description: 'Internet Bill', amount: 79.99, category: 'Bills & Utilities', type: 'expense' },
  { id: 16, date: '2026-02-07', description: 'Spotify Premium', amount: 9.99, category: 'Subscriptions', type: 'expense' },
  { id: 17, date: '2026-02-09', description: 'Freelance Logo Design', amount: 400, category: 'Freelance', type: 'income' },
  { id: 18, date: '2026-02-11', description: 'Lunch with Friends', amount: 42.80, category: 'Food & Dining', type: 'expense' },
  { id: 19, date: '2026-02-13', description: 'Valentine Dinner', amount: 95.00, category: 'Food & Dining', type: 'expense' },
  { id: 20, date: '2026-02-15', description: 'Online Course - React', amount: 49.99, category: 'Education', type: 'expense' },
  { id: 21, date: '2026-02-17', description: 'Gas Station', amount: 52.10, category: 'Transportation', type: 'expense' },
  { id: 22, date: '2026-02-20', description: 'Rental Income', amount: 1200, category: 'Rental', type: 'income' },
  { id: 23, date: '2026-02-22', description: 'Concert Tickets', amount: 85.00, category: 'Entertainment', type: 'expense' },
  { id: 24, date: '2026-02-25', description: 'Grocery Store', amount: 98.45, category: 'Groceries', type: 'expense' },

  // March 2026
  { id: 25, date: '2026-03-01', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 26, date: '2026-03-03', description: 'Water Bill', amount: 45.60, category: 'Bills & Utilities', type: 'expense' },
  { id: 27, date: '2026-03-05', description: 'Grocery Store', amount: 134.20, category: 'Groceries', type: 'expense' },
  { id: 28, date: '2026-03-07', description: 'Gym Membership', amount: 39.99, category: 'Healthcare', type: 'expense' },
  { id: 29, date: '2026-03-09', description: 'Freelance Consulting', amount: 1200, category: 'Freelance', type: 'income' },
  { id: 30, date: '2026-03-10', description: 'Amazon Shopping', amount: 215.40, category: 'Shopping', type: 'expense' },
  { id: 31, date: '2026-03-12', description: 'Coffee Shop', amount: 18.50, category: 'Food & Dining', type: 'expense' },
  { id: 32, date: '2026-03-14', description: 'Flight Tickets - Weekend Trip', amount: 320.00, category: 'Travel', type: 'expense' },
  { id: 33, date: '2026-03-16', description: 'Hotel Booking', amount: 189.00, category: 'Travel', type: 'expense' },
  { id: 34, date: '2026-03-18', description: 'Tax Refund', amount: 680, category: 'Refund', type: 'income' },
  { id: 35, date: '2026-03-20', description: 'Streaming Bundle', amount: 24.99, category: 'Subscriptions', type: 'expense' },
  { id: 36, date: '2026-03-22', description: 'Parking Fees', amount: 25.00, category: 'Transportation', type: 'expense' },
  { id: 37, date: '2026-03-25', description: 'Birthday Gift Received', amount: 150, category: 'Gift', type: 'income' },
  { id: 38, date: '2026-03-27', description: 'Grocery Store', amount: 76.80, category: 'Groceries', type: 'expense' },

  // April 2026
  { id: 39, date: '2026-04-01', description: 'Monthly Salary', amount: 5200, category: 'Salary', type: 'income' },
  { id: 40, date: '2026-04-02', description: 'Rent Payment', amount: 1500, category: 'Bills & Utilities', type: 'expense' },
  { id: 41, date: '2026-04-03', description: 'Grocery Store', amount: 105.60, category: 'Groceries', type: 'expense' },
  { id: 42, date: '2026-04-04', description: 'Uber Eats', amount: 38.90, category: 'Food & Dining', type: 'expense' },
  { id: 43, date: '2026-04-05', description: 'Dividend Payment', amount: 135.00, category: 'Investments', type: 'income' },
  { id: 44, date: '2026-04-05', description: 'Phone Bill', amount: 65.00, category: 'Bills & Utilities', type: 'expense' },
  { id: 45, date: '2026-04-06', description: 'Book Purchase', amount: 24.99, category: 'Education', type: 'expense' },
  { id: 46, date: '2026-04-06', description: 'Freelance App Development', amount: 1800, category: 'Freelance', type: 'income' },
  { id: 47, date: '2026-04-06', description: 'Grocery Store', amount: 67.30, category: 'Groceries', type: 'expense' },
  { id: 48, date: '2026-04-06', description: 'Gaming Subscription', amount: 14.99, category: 'Subscriptions', type: 'expense' },
]
