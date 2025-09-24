import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Table from "react-bootstrap/Table";
import { FaTrash, FaEdit, FaEye, FaPlus, FaTimes } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from 'axios';
import { BASE_URI } from "../utils/uri";


const EmployeesTable = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const navigate = useNavigate();


    useEffect(() => {
    axios.get(`${BASE_URI}api/employees`)
      .then(res => setEmployees(res.data))
      .catch(err => console.log(err));
  }, []);

  const DisplayDetails = (id) => {
    navigate(`/viewdetails/${id}`);
  };

  const EditDetails = (id) => {
    navigate(`/editemployees/${id}`);
  };

  const RemoveDetails = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      axios.delete(`${BASE_URI}api/employees/${id}`)
        .then(() => {
          alert("Removed Employee Successfully");
          setEmployees(employees.filter(emp => emp._id !== id));
        })
        .catch((err) => console.log(err.message));
    }
  };

  const removeSelected = () => {
    if (selectedIds.length === 0) {
      alert("Please select at least one employee.");
      return;
    }

    if (window.confirm("Delete selected employees?")) {
      Promise.all(selectedIds.map(id => axios.delete(`${BASE_URI}api/employees/${id}`)))
        .then(() => {
          alert("Selected employees deleted!");
          setEmployees(employees.filter(emp => !selectedIds.includes(emp._id)));
          setSelectedIds([]);
        });
    }
  };

  const handleCheckboxChange = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(employees.map(emp => emp._id));
    } else {
      setSelectedIds([]);
    }
  };


  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>
          Manage <strong>Employees</strong>
        </h2>
        <div>
          <button className="btn btn-danger me-2" onClick={removeSelected}>
            <FaTimes className="me-2" /> Delete
          </button>
          <Link to="/CreateEmployees" className="btn btn-success">
            <FaPlus className="me-2" /> Add New Employee
          </Link>
        </div>
      </div>

      <Table bordered striped hover responsive>
        <thead className="table-dark">
          <tr>
            <th>
              <input
                type="checkbox"
                checked={
                  selectedIds.length === employees.length &&
                  employees.length > 0
                }
                onChange={handleSelectAll}
              />
            </th>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Username</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(emp._id)}
                  onChange={() => handleCheckboxChange(emp._id)}
                />
              </td>
              <td>{emp._id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.username}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => EditDetails(emp._id)}
                >
                  <FaEdit />
                </button>
                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => DisplayDetails(emp._id)}
                >
                  <FaEye />
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => RemoveDetails(emp._id)}
                >
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default EmployeesTable;
