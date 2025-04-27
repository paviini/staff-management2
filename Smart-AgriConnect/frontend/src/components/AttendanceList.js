import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

//State Variables
const AttendanceList = () => {
  const [attendance, setAttendance] = useState([]); //Stores the list of attendance records fetched from the backend
  const [editRecord, setEditRecord] = useState(null); //Stores the attendance record to be edited
  const [status, setStatus] = useState('');
  const [date, setDate] = useState('');
   

  //Fetching Attendance Records
  useEffect(() => {
    axios.get('http://localhost:5000/attendance')
      .then(response => {
        // Updating the attendance state
        setAttendance(response.data);
      })
      //Error Handling
      .catch(error => {
        console.error('There was an error fetching the attendance!', error);

      });
  }, []);


  //Deleting an Attendance Record
  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/attendance/${id}`)
      .then(response => {
        setAttendance(attendance.filter(record => record._id !== id));
        alert('Attendance record deleted successfully');
      })
      .catch(error => {
        console.error('There was an error deleting the attendance record!', error);
        
      });
  };

  //Editing an Attendance Record
  const handleEdit = (record) => {
    setEditRecord(record);
    setStatus(record.status);
    setDate(record.date);
    
  };

//Updating an Attendance Record
  const handleUpdate = (id) => {
    axios.put(`http://localhost:5000/attendance/${id}`, { status, date })
      .then(response => {
        const updatedRecord = response.data;
        setAttendance(attendance.map(record => record._id === id ? updatedRecord : record));
        setEditRecord(null); 
        alert('Attendance record updated successfully');
      })
      .catch(error => {
        console.error('There was an error updating the attendance record!', error);
        
      });
  };

  //JSX (UI Structure)
  return (
    <div>
      <Navbar />
      <h2>Attendance List</h2>

      

      
      <ul>
  <table>
    <thead>
      <tr>
        <th>Employee Name</th>
        <th>Status</th>
        <th>Date</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {attendance.map(record => (
        <tr key={record._id}>
          <td>{record.employeeName}</td>
          <td>{record.status}</td>
          <td>{new Date(record.date).toLocaleDateString()}</td>
          <td>
            <button className="edit-btn" onClick={() => handleEdit(record)}>Edit</button>
            <button onClick={() => handleDelete(record._id)}>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</ul>


      {editRecord && (
        <div>
          <center><h3>Edit Attendance Record</h3></center>
          <form onSubmit={(e) => { e.preventDefault(); handleUpdate(editRecord._id); }}>
          <select 
              className="custom-select"
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
          >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Leave">Leave</option>
          </select>

            <label className="custom-top-gap"></label>
            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            <div className="custom-top-gap">
              <button type="submit" className="custom-right-gap">Update</button>
              <button type="button" onClick={() => setEditRecord(null)}>Cancel</button> 
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AttendanceList;
