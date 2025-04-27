import React, { useState } from 'react';
import axios from 'axios';
import "../css/style.css";
import Navbar from './Navbar';

const AddAttendance = () => {
  const [employeeName, setEmployeeName] = useState(''); //Stores the entered employee's name. //Updates the employeeName state.
  const [status, setStatus] = useState('Present'); //tracks the attendance status (default value: "Present"). //Updates the status state.
  const [error, setError] = useState('');

  //Form Submission Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    //Validation
    if (!employeeName || !status) {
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

    const newAttendance = { employeeName, status }; // Creating an object with form data.

    axios.post('http://localhost:5000/attendance', newAttendance)
      .then((response) => {
        alert('Attendance added successfully'); //Success message
        setEmployeeName(''); // Resets the input field
        setStatus('Present'); // Resets the status to 'Present'
        setError(''); // Resets the error message
      })
      //Error Handling
      .catch((error) => {
        console.error('There was an error adding the attendance:', error);
        setError('Error adding attendance. Please try again.');
      });
  };


  //JSX (UI Structure)
  return (
    <div>
       <Navbar />

       <center><h3>Add Attendance</h3></center>
       {error && <p style={{ color: 'red', textAlign: 'center'}}>{error}</p>} 
    <form onSubmit={handleSubmit}>
      <div>
        
        <label>Employee Name:</label>
        <input 
          type="text" 
          value={employeeName} 
          onChange={(e) => setEmployeeName(e.target.value)} //updates the state whenever the user types.
          placeholder="Enter employee's name"
        />
      </div>
      <div>
        <label>Status:</label>
        <select 
            className="custom-select-button"
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
        >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Leave">Leave</option>
        </select>

      </div>
      <div className="button-container custom-top-gap">
        <button type="submit" className="centered-button">
          Add Attendance
        </button>
      </div>
    </form>
    </div>
  );
};

export default AddAttendance;
