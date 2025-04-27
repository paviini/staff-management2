import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import "../css/emp.css";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [salary, setSalary] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/employees')
      .then(response => {
        setEmployees(response.data);
      })
      .catch(error => {
        console.error('Error fetching employees:', error);
      });
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/employees/${id}`)
      .then(() => {
        setEmployees(employees.filter(emp => emp._id !== id));
        alert('Employee deleted successfully');
      })
      .catch(error => {
        console.error('Error deleting employee:', error);
      });
  };

  const handleEdit = (employee, e) => {
    e.stopPropagation();
    setEditEmployee(employee);
    setName(employee.name);
    setRole(employee.role);
    setSalary(employee.salary);
    setJoinDate(employee.joinDate);
  };

  const handleUpdate = (id) => {
    axios.put(`http://localhost:5000/employees/${id}`, { name, role, salary, joinDate })
      .then(response => {
        const updatedEmployee = response.data;
        setEmployees(employees.map(emp => emp._id === id ? updatedEmployee : emp));
        setEditEmployee(null);
        alert('Employee updated successfully');
      })
      .catch(error => {
        console.error('Error updating employee:', error);
      });
  };

  const handleGeneratePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text('SmartAgriConnect', 20, 20);
    doc.setFontSize(10);
    doc.text('123 /3 Magammana road, Kuliyapitiya, Sri Lanka', 20, 28);
    doc.text('Phone: 071 777 4445', 20, 34);
    doc.text('Email: contact@smartagriconnect.com', 20, 40);

    doc.setFontSize(14);
    doc.text('Attendance Details - Employee Name', 20, 55);
    const formattedDate = new Date().toLocaleDateString();
    doc.setFontSize(12);
    doc.text(`Date: ${formattedDate}`, 20, 65);

    const tableColumn = ["Employee Name", "Employee Role", "Status"];
    const tableRows = [];

    employees.filter(emp =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).forEach(emp => {
      const status = Math.random() > 0.5 ? "Present" : "Leave";
      tableRows.push([emp.name, emp.role, status]);
    });

    autoTable(doc, {
      startY: 75,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 10 },
      didParseCell: function (data) {
        if (data.section === 'body' && data.column.index === 2) {
          if (data.cell.text[0] === 'Present') {
            data.cell.styles.textColor = [0, 128, 0];
          } else {
            data.cell.styles.textColor = [200, 0, 0];
          }
        }
      }
    });

    doc.save('attendance_employee_list.pdf');
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar />
      <h2>Employee List</h2>

      {/* Search only */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Employee Table */}
      <ul>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(employee => (
              <tr key={employee._id} onClick={() => navigate(`/employee/${employee._id}`)} className="clickable-row">
                <td>{employee.name}</td>
                <td>{employee.role}</td>
                <td>Rs. {employee.salary}</td>
                <td>
                  <button className="edit-btn" onClick={(e) => handleEdit(employee, e)}>Edit</button>
                  <button onClick={(e) => { e.stopPropagation(); handleDelete(employee._id); }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ul>

      {/* Download PDF button moved here */}
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button onClick={handleGeneratePDF} className="green-btn">Download PDF</button>
      </div>

      {/* Edit Form */}
      {editEmployee && (
        <div>
          <center><h3>Edit Employee</h3></center>
          <form onSubmit={(e) => { e.preventDefault(); handleUpdate(editEmployee._id); }}>
            <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
            <input type="number" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
            <input type="date" value={joinDate} onChange={(e) => setJoinDate(e.target.value)} />
            <div className="custom-top-gap">
              <button type="submit" className="custom-right-gap">Update</button>
              <button type="button" onClick={() => setEditEmployee(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
