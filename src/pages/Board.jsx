import React from 'react';
import { useDrop } from 'react-dnd';
import { ItemTypes } from '../components/TaskCard';
import TaskCard from '../components/TaskCard';
import { useTasks } from '../hooks/useTasks';
import { TASK_COLUMNS, updateTask } from '../lib/api';

const Column = ({ title, children, onDrop }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.TASK,
    drop: (item) => {
      if (item.fromColumn !== title) {
        onDrop(item.id, title);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      style={{
        flex: 1,
        margin: '8px',
        padding: '8px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        backgroundColor: isOver ? '#f0f8ff' : '#f9f9f9',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <h3>{title}</h3>
      {children}
    </div>
  );
};

const Board = () => {
  const { tasks, editTask } = useTasks();

  const handleDrop = async (taskId, newColumn) => {
    await editTask(taskId, { column: newColumn });
  };

  return (
    <div style={{ display: 'flex', height: '100%', overflowX: 'auto' }}>
      {TASK_COLUMNS.map((col) => (
        <Column key={col} title={col} onDrop={handleDrop}>
          {tasks
            .filter((t) => t.column === col)
            .map((t) => (
              <TaskCard key={t.id} task={t} />
            ))}
        </Column>
      ))}
    </div>
  );
};

export default Board;
