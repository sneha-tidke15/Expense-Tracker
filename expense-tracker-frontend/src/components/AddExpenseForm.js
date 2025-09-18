import React, { useState } from 'react';

const AddExpenseForm = ({ onAdd }) => {
  const [form, setForm] = useState({ title: '', amount: '', category: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.title || !form.amount || !form.category) {
      setError('All fields are required');
      return;
    }

    if (form.amount <= 0) {
      setError('Amount must be greater than zero');
      return;
    }

    try {
      await onAdd(form);
      setForm({ title: '', amount: '', category: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add expense');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 shadow">
      <h5>Add New Expense</h5>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-2">
        <input
          name="title"
          placeholder="Title"
          className="form-control"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-2">
        <input
          name="amount"
          placeholder="Amount"
          type="number"
          className="form-control"
          value={form.amount}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-2">
        <input
          name="category"
          placeholder="Category"
          className="form-control"
          value={form.category}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">Add Expense</button>
    </form>
  );
};

export default AddExpenseForm;