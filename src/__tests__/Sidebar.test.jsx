import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Sidebar from '../components/Sidebar';
import { MemoryRouter } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';

jest.mock('../hooks/useTasks', () => ({
  useTasks: jest.fn(),
}));

describe('Sidebar', () => {
  const mockAddTask = jest.fn().mockResolvedValue({ id: 1 });
  beforeEach(() => {
    useTasks.mockReturnValue({ addTask: mockAddTask });
  });

  test('renders command buttons', () => {
    render(
    <MemoryRouter>
      <Sidebar />
    </MemoryRouter>
  );
    expect(screen.getByText('Add Task')).toBeInTheDocument();
    expect(screen.getByText('Generate Report')).toBeInTheDocument();
  });

  test('adds a task when form is submitted', async () => {
    render(
    <MemoryRouter>
      <Sidebar />
    </MemoryRouter>
  );
    fireEvent.click(screen.getByText('Add Task'));
    const titleInput = screen.getByPlaceholderText('Title');
    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    const descInput = screen.getByPlaceholderText('Description');
    fireEvent.change(descInput, { target: { value: 'Desc' } });
    fireEvent.click(screen.getByText('Save'));
    // wait for async addTask call
    await new Promise((r) => setTimeout(r, 0));
    expect(mockAddTask).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Test Task', description: 'Desc', column: 'Backlog' })
    );
  });
});
