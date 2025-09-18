import React from 'react';

const ExpenseList = ({ expenses, onDelete }) => (
  <div className="card p-3 shadow">
    <h5>Expenses</h5>
    <ul className="list-group">
      {expenses.map(exp => (
        <li key={exp._id} className="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <strong>{exp.title}</strong> - ₹{exp.amount} ({exp.category})
          </div>
          <button className="btn btn-sm btn-danger" onClick={() => onDelete(exp._id)}>Delete</button>
        </li>
      ))}
    </ul>
  </div>
);

export default ExpenseList;