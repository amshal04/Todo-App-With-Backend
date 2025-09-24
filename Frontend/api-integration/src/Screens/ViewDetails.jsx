import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { BASE_URI } from "../utils/uri";

const ViewDetails = () => {
  const { id } = useParams();
  const [employeesData, setEmployeesData] = useState(null);

    useEffect(() => {
    axios.get(`${BASE_URI}api/employees/${id}`)
      .then(res => setEmployeesData(res.data))
      .catch(err => console.log(err));
  }, [id]);


  return (
    <div className="container mt-4">
      <h2>Employee Details</h2>

      {employeesData ? (
        <div className="details">
          <p>
            <strong>ID:</strong> {employeesData.id}
          </p>
          <p>
            <strong>First Name:</strong> {employeesData.firstName}
          </p>
          <p>
            <strong>Last Name:</strong> {employeesData.lastName}
          </p>
          <p>
            <strong>Email:</strong> {employeesData.email}
          </p>
          <p>
            <strong>Username:</strong> {employeesData.username}
          </p>
        </div>
      ) : (
        <p>Loading employee details...</p>
      )}

      <Link to="/" className="btn btn-primary">
        Back
      </Link>
    </div>
  );
};

export default ViewDetails;
