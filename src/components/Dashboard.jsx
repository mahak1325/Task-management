import React from 'react'
import '../Styles/Dashboard.css'

const Dashboard = ({tasks}) => {
  const pendingTasks=tasks.filter((task)=>{
    return task.status==="Pending"
  })

  const completedTasks=tasks.filter((task)=>{
    return task.status==="Completed"
  })
  return (
    <div>
      {/* Welcome Section */}
      <h1 className="welcome">
        Welcome back! Manage your tasks.
      </h1>

       {/* summary */}
      <div className="summary">
        <div className="summary-card">
          <h3>Total Tasks</h3>
          <h1>{tasks.length}</h1>
        </div>

        <div className="summary-card">
          <h3>Pending Tasks</h3>
          <h1>{pendingTasks.length}</h1>
        </div>

        <div className="summary-card">
          <h3>Completed Tasks</h3>
          <h1>{completedTasks.length}</h1>
        </div>
      </div>

      {/* Recent tasks */}
      <div className="recent-tasks">
        <h2>Recent Tasks</h2>

        {tasks.map((task) => (
          <div className="task-item">
             <h3>{task.title}</h3>
             <span>{task.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
