import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

//State Variables
const TaskList = () => {
  const [tasks, setTasks] = useState([]); //Stores the list of tasks fetched from the backend
  const [editTask, setEditTask] = useState(null);//Stores the task to be edited
  const [taskName, setTaskName] = useState('');
  const [employeeName, setEmployeeName] = useState(''); 
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('');

  
  //Fetching Tasks from the backend
  useEffect(() => {
    axios.get('http://localhost:5000/tasks')
      .then(response => {
        //Updating the tasks state
        setTasks(response.data);
      })
      //Error Handling
      .catch(error => {
        console.error('There was an error fetching the tasks!', error);
      });
  }, []);

  
  //Deleting a Task
  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(response => {
        setTasks(tasks.filter(task => task._id !== id));//Remove the deleted task from the tasks state
        alert('Task deleted successfully');
      })
      .catch(error => {
        console.error('There was an error deleting the task!', error);
      });
  };

  
  //Editing a Task
  const handleEdit = (task) => {
    setEditTask(task); //Stores the task to be edited
    setEmployeeName(task.employeeName); //
    setTaskName(task.taskName);
    setDueDate(task.dueDate);
    setStatus(task.status);
  };

  
  //Updating a Task
  const handleUpdate = (id) => {
    axios.put(`http://localhost:5000/tasks/${id}`, { employeeName, taskName, dueDate, status })
      .then(response => {
        const updatedTask = response.data;
        setTasks(tasks.map(task => task._id === id ? updatedTask : task)); //Updates the tasks in the list
        setEditTask(null); //Close the edit form
        alert('Task updated successfully');
      })
      .catch(error => {
        console.error('There was an error updating the task!', error);
      });
  };


  //JSX (UI Structure)
  return (
    <div>
      <Navbar />
      <h2>Task List</h2>
         
      
      <ul>
      <table>
  <thead>
    <tr>
      <th>Employee Name</th>
      <th>Task Name</th>
      <th>Due Date</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {tasks.map(task => (
      <tr key={task._id}>
        <td>{task.employeeName}</td>
        <td>{task.taskName}</td>
        <td>{new Date(task.dueDate).toLocaleDateString()}</td>
        <td>{task.status}</td>
        <td>
          <button className="edit-btn" onClick={() => handleEdit(task)}>Edit</button>
          <button onClick={() => handleDelete(task._id)}>Delete</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      </ul>

    
      {editTask && (
        <div>
         <center><h3>Edit Task</h3></center> 
          <form onSubmit={(e) => { e.preventDefault(); handleUpdate(editTask._id); }}>
            <input
              type="text"
              placeholder="Employee Name"
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)} 
            />
            <input
              type="text"
              placeholder="Task Name"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
            />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
            <div>
              <select
              className="custom-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="custom-top-gap">
              <button type="submit" className="custom-right-gap">Update</button>
              <button type="button" onClick={() => setEditTask(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default TaskList;
