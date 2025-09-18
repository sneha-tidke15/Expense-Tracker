import React from 'react';

const Summary = ({ data }) => (
  <div className="card p-3 shadow">
    <h5>Summary by Category</h5>
    <ul className="list-group">
      {data.map(item => (
        <li key={item._id} className="list-group-item d-flex justify-content-between">
          <span>{item._id}</span>
          <span>₹{item.total}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Summary;