import React from 'react';
import { useDrag } from 'react-dnd';

const ItemTypes = {
  TASK: 'task',
};

const TaskCard = ({ task }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TASK,
    item: { id: task.id, fromColumn: task.column },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        padding: '8px',
        margin: '4px 0',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: '4px',
        cursor: 'move',
      }}
    >
      <strong>{task.title}</strong>
      <p style={{ margin: 0, fontSize: '0.85em' }}>{task.description}</p>
    </div>
  );
};

export default TaskCard;
export { ItemTypes };
