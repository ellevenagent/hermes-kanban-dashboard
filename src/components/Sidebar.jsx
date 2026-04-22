import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';

const Sidebar = () => {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAdd = async () => {
    if (!title) return;
    await addTask({
      title,
      description,
      column: 'Backlog',
      assignee: null,
      priority: 'Medium',
      due_date: null,
    });
    setTitle('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <div style={{ width: '200px', borderRight: '1px solid #ddd', padding: '8px' }}>
      <h3>Commands</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li>
          <button onClick={() => setShowForm(!showForm)} style={{ width: '100%' }}>
            {showForm ? 'Cancel' : 'Add Task'}
          </button>
        </li>
        <li>
          <button onClick={() => navigate('/reports')} style={{ width: '100%', marginTop: '8px' }}>
            Generate Report
          </button>
        </li>
      </ul>
      {showForm && (
        <div style={{ marginTop: '12px' }}>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: '100%', marginBottom: '4px' }}
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ width: '100%', marginBottom: '4px' }}
          />
          <button onClick={handleAdd} style={{ width: '100%' }}>
            Save
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
