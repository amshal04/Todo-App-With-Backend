import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from 'axios';
import { BASE_URI } from "../utils/uri";


const EditEmployees = () => {
  const { id: employeesid } = useParams();
  const [id, setId] = useState("");
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [validation, setValidation] = useState(false);
  const navigate = useNavigate();

useEffect(() => {
  axios.get(`${BASE_URI}api/employees/${employeesid}`)
    .then(res => {
      setId(res.data._id);
      setFirstName(res.data.firstName);
      setLastName(res.data.lastName);
      setEmail(res.data.email);
      setUsername(res.data.username);
    })
    .catch(err => console.log(err));
}, [employeesid]);

const handleSubmit = (e) => {
  e.preventDefault();
  axios.put(`${BASE_URI}api/employees/${employeesid}`, {
    firstName: firstname,
    lastName: lastname,
    email,
    username
  })
  .then(() => {
    alert("Employee updated!");
    navigate("/");
  })
  .catch(err => console.log(err));
};


  return (
    <div className="container mt-5">
      <h2 className="mb-4">Edit Employee Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="id" className="form-label">ID</label>
          <input type="text" className="form-control" id="id" value={id} disabled />
        </div>

        <div className="mb-3">
          <label htmlFor="first-name" className="form-label">First Name</label>
          <input
            type="text"
            className="form-control"
            id="first-name"
            value={firstname}
            onChange={(e) => setFirstName(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="last-name" className="form-label">Last Name</label>
          <input
            type="text"
            className="form-control"
            id="last-name"
            value={lastname}
            onChange={(e) => setLastName(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="username" className="form-label">Username</label>
          <input
            type="text"
            className="form-control"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onMouseDown={() => setValidation(true)}
          />
        </div>

        <div className="d-flex justify-content-between">
          <button type="submit" className="btn btn-primary">Update</button>
          <Link to="/" className="btn btn-secondary">Back</Link>
        </div>
      </form>
    </div>
  );
};

export default EditEmployees;
