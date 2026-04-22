import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { TASK_COLUMNS } from '../lib/api';

const Reports = () => {
  const { tasks } = useTasks();

  const total = tasks.length;
  const byColumn = TASK_COLUMNS.reduce((acc, col) => {
    acc[col] = tasks.filter((t) => t.column === col).length;
    return acc;
  }, {});

  const priorityCounts = tasks.reduce((acc, t) => {
    const p = t.priority || 'None';
    acc[p] = (acc[p] || 0) + 1;
    return acc;
  }, {});

  const overdue = tasks.filter((t) => {
    if (!t.due_date) return false;
    return new Date(t.due_date) < new Date();
  }).length;

  return (
    <div style={{ padding: '16px' }}>
      <h2>Task Report</h2>
      <p>Total tasks: {total}</p>
      <h3>By Column</h3>
      <ul>
        {Object.entries(byColumn).map(([col, count]) => (
          <li key={col}>
            {col}: {count}
          </li>
        ))}
      </ul>
      <h3>By Priority</h3>
      <ul>
        {Object.entries(priorityCounts).map(([p, count]) => (
          <li key={p}>
            {p}: {count}
          </li>
        ))}
      </ul>
      <p>Overdue tasks: {overdue}</p>
    </div>
  );
};

export default Reports;
