
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

const App = () => {
  const [tasks, setTasks] = useState([])
  function addTask(newTask) {
    setTasks([...tasks, newTask])
  }

  const [editTask, setEditTask] = useState(null)

  function updateTask(updatedTask) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task
      )
    )
  }
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard tasks={tasks} />} />
        <Route path="/tasks" element={<TaskList tasks={tasks} setTasks={setTasks} setEditTask={setEditTask} />} />
        <Route path="/add-task" element={<TaskForm addTask={addTask} editTask={editTask} updateTask={updateTask} />} />
      </Routes>
    </div>
  )
}

export default App

