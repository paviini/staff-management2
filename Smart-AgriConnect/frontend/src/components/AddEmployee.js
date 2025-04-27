import React, { useState } from 'react';
import axios from 'axios';
import "../css/style.css"; 
import Navbar from './Navbar';

const AddEmployee = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [salary, setSalary] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validations
    if (!name || !role || !salary || !joinDate) {
      setError("All fields are required");
      return;
    }

    if (!/^[A-Za-z\s]+$/.test(name)) {
      setError("Name must contain only letters and spaces");
      return;
    }

    if (name.length > 20) {
      setError("Name must be at most 20 characters");
      return;
    }

    if (role.length > 20) {
      setError("Role must be at most 20 characters");
      return;
    }

    if (!/^\d+$/.test(salary)) {
      setError("Salary must be numbers only");
      return;
    }

    if (salary.length > 10) {
      setError("Salary must be at most 10 digits");
      return;
    }

    const newEmployee = { name, role, salary, joinDate };

    axios.post('http://localhost:5000/employees', newEmployee)
      .then((response) => {
        alert('Employee Added successfully');
        setName('');
        setRole('');
        setSalary('');
        setJoinDate('');
        setError('');
      })
      .catch((error) => {
        console.error('There was an error adding the employee:', error);
        setError('Error adding employee. Please try again.');
      });
  };

  return (
    <div className="add-employee-form">
      <Navbar />
      <center><h3>Add New Employee</h3></center>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>} 
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter employee's name"
          />
        </div>
        
        <div>
          <label>Role:</label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Enter employee's role"
          />
        </div>
        
        <div>
          <label>Salary:</label>
          <input
            type="text"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="Enter employee's salary"
          />
        </div>
        
        <div>
          <label>Join Date:</label>
          <input
            type="date"
            value={joinDate}
            onChange={(e) => setJoinDate(e.target.value)}
          />
        </div>
        <button type="submit" className="centered-button">Add Employee</button>
      </form>
    </div>
  );
};

export default AddEmployee;
