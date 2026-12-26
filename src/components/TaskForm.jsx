
import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../Styles/TaskForm.css'
import { useEffect, useState } from 'react'

const TaskForm = ({ addTask,editTask,updateTask }) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
  if (editTask) {
    setTitle(editTask.title)
    setDesc(editTask.desc)
    setDate(editTask.date)
    setPriority(editTask.priority)
    setStatus(editTask.status)
  }
}, [editTask])

  function handleSubmit(e) {
    e.preventDefault()
    // console.log(title);
    // console.log(desc);
    // console.log(date);
    // console.log(priority);
    // console.log(status);
    if(editTask){
          updateTask({id: editTask.id, title, desc, date, priority, status })

    }else{
    addTask({id:Date.now(), title, desc, date, priority, status })
    }
    setTitle("")
    setDesc("")
    setDate("")
    setPriority("")
    setStatus("Pending")

    navigate('/tasks')
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>Add New Task</h1>
        <p>Create and manage your tasks easily.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Task Title</label>
            <input required type="text" placeholder="Enter task title" value={title} onChange={(e) => {
              setTitle(e.target.value);
            }} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea required placeholder="Enter task description" rows="4" value={desc} onChange={(e) => {
              setDesc(e.target.value);
            }} />
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input type="date" required value={date} onChange={(e) => {
              setDate(e.target.value);
            }}
            />
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select required value={priority} onChange={(e) => { setPriority(e.target.value) }}>
              <option value="" disabled>Select Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select required value={status} onChange={(e) => { setStatus(e.target.value) }}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn"
              onClick={() => navigate('/tasks')}>
              Cancel
            </button>

            <button type="submit" className="save-btn">
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskForm
