import React, { useEffect, useState } from 'react';
import { getExpenses, addExpense, deleteExpense, getSummary } from '../services/api';
import ExpenseList from '../components/ExpenseList';
import AddExpenseForm from '../components/AddExpenseForm';
import Summary from '../components/Summary';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);

  const fetchExpenses = async () => {
    const res = await getExpenses();
    setExpenses(res.data.expenses);
  };

  const fetchSummary = async () => {
    const res = await getSummary();
    setSummary(res.data);
  };

  const handleAdd = async (data) => {
    await addExpense(data);
    fetchExpenses();
    fetchSummary();
  };

  const handleDelete = async (id) => {
    await deleteExpense(id);
    fetchExpenses();
    fetchSummary();
  };

  useEffect(() => {
    fetchExpenses();
    fetchSummary();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Expense Dashboard</h2>
      <AddExpenseForm onAdd={handleAdd} />
      <div className="row mt-4">
        <div className="col-md-8">
          <ExpenseList expenses={expenses} onDelete={handleDelete} />
        </div>
        <div className="col-md-4">
          <Summary data={summary} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;