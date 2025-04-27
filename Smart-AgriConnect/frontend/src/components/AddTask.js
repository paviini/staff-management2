import React, { useState } from 'react';
import axios from 'axios';
import "../css/style.css";
import Navbar from './Navbar';

//State Variables
const AddTask = () => {
  //Each state variable manages one form field or error message
  const [employeeName, setEmployeeName] = useState(''); 
  const [taskName, setTaskName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Not Started');
  const [error, setError] = useState('');
  
  
  //Form Submission Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    //Validation
    if (!employeeName || !taskName || !dueDate) {
      setError("All fields are required");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(employeeName)) {
      setError("Name must contain only letters and spaces");
      return;
    }

    if (employeeName.length > 20) {
      setError("Name must be at most 20 characters");
      return;
    }

    if (taskName.length > 20) {
      setError("Role must be at most 20 characters");
      return;
    }

   

    //Creating an object with form data
    const newTask = { employeeName, taskName, dueDate, status }; 

    //Sending a POST request to the server
    axios.post('http://localhost:5000/tasks', newTask)
      .then((response) => {
        //Success message
        alert('Task Added successfully');
        setEmployeeName(''); 
        setTaskName('');
        setDueDate('');
        setStatus('Not Started');
        setError('');
      })
      //Error Handling
      .catch((error) => {
        console.error('There was an error adding the task:', error);
        setError('Error adding task. Please try again.');
      });
  };


  //JSX (UI Structure
  return (
    <div>
       <Navbar />
       <center><h3>Add New Task</h3></center>
       {error && <p style={{ color: 'red', textAlign: 'center'}}>{error}</p>}
    <form onSubmit={handleSubmit}>      
      <div>
        <label>Employee Name:</label> 
        <input type="text" value={employeeName} onChange={(e) => setEmployeeName(e.target.value)} /> {/* Updated field */}
      </div>
      <div>
        <label>Task Name:</label>
        <input type="text" value={taskName} onChange={(e) => setTaskName(e.target.value)} />
      </div>
      <div>
        <label>Due Date:</label>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </div>
      <div>
        <label>Status:</label>
        <select 
            className="custom-select-button"
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
        >
            <option value="Not Started">Not Started</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>

      </div>
      <div className="center-container">
    <button type="submit" className="custom-top-gap">Add Task</button>
</div>

    </form>
      </div>
  );
};

export default AddTask;
