import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/TaskList.css'

const TaskList = ({ tasks, setTasks,setEditTask }) => {
  const navigate = useNavigate()
  // console.log(tasks);

  function handleDelete(id) {
    const remainTasks = tasks.filter((task) => {
      return task.id !== id
    })
    
    setTasks(remainTasks)
  }

  function handleEdit(id) {
    const editTask= tasks.find((task)=>{
      return task.id === id
    })
    setEditTask(editTask);
    navigate('/add-task')

  }
  return (
    <div className="task-container">
      <div className="task-header">
        <h1>My Tasks</h1>
        <button onClick={() => navigate('/add-task')}>
          + Add Task
        </button>
      </div>
      {tasks.map((task) => {
        return (

          <div className="card" key={task.id} >
            <h2>{task.title}</h2>
            <p>{task.desc}</p>
            <h5>Due Date : {task.date}</h5>
            <h5>Priority : {task.priority}</h5>
            <h5>Status : {task.status}</h5>

            <div className="task-actions">
              <button className="edit-btn" onClick={() => handleEdit(task.id)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                Delete
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default TaskList