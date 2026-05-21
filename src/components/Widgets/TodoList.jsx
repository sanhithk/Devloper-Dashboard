import React, { useState } from 'react';
import { Check, Trash2, Plus } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { Button } from '../UI/Button';

export function TodoList() {
  const [todos, setTodos] = useLocalStorage('developer-todos', []);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setTodos([{ id: Date.now(), text: inputValue, completed: false }, ...todos]);
      setInputValue('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="flex flex-col h-full bg-[var(--card)] rounded-xl border border-[var(--border)] overflow-hidden">
      <div className="p-4 border-b border-[var(--border)]">
        <h3 className="text-lg font-semibold mb-4">Task List</h3>
        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button type="submit" className="p-2 h-auto"><Plus size={18} /></Button>
        </form>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {todos.length === 0 ? (
          <div className="h-full flex items-center justify-center text-[var(--muted)] text-sm">
            No tasks yet. You're all caught up!
          </div>
        ) : (
          <ul className="space-y-1">
            {todos.map(todo => (
              <li 
                key={todo.id}
                className="flex items-center gap-3 p-3 hover:bg-[var(--bg)] rounded-lg group transition-colors"
              >
                <button 
                  onClick={() => toggleTodo(todo.id)}
                  className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    todo.completed 
                      ? 'bg-blue-500 border-blue-500 text-white' 
                      : 'border-[var(--muted)] hover:border-blue-500'
                  }`}
                >
                  {todo.completed && <Check size={12} strokeWidth={3} />}
                </button>
                <span className={`flex-1 text-sm transition-all ${todo.completed ? 'text-[var(--muted)] line-through' : 'text-[var(--text)]'}`}>
                  {todo.text}
                </span>
                <button 
                  onClick={() => deleteTodo(todo.id)}
                  className="text-[var(--muted)] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
