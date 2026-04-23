import TaskList from './components/TaskList'
import TaskForm from './components/TaskForm'
import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(title) {
    const newTask = {
      title: title,
      completed: false
    };
    setTasks([...tasks, newTask]); // ... faz um espelhamento 
  }

  function toggleTask(index) {
    const updateTasks = tasks.map((task, i) => {
      if (i === index) {
        return {
          ...task,
          completed: !task.completed
        };
      }
      return task;
    });
    setTasks(updateTasks);
  }

  function deleteTask(index) {
    const updateTasks = tasks.filter((_, i) => i !== index);
    setTasks(updateTasks);
  }

  return (
    <div className='container'>
      <h1>📋 Tarefas</h1>

      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;