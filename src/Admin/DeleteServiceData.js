import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
//import adminStyles from "./adminstyles.module.css";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import DataTable from "datatables.net-dt/js/dataTables.dataTables.min.js";
import "jquery/dist/jquery.min.js";
import $ from "jquery";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import { NavLink } from "react-router-dom";

const DeleteServiceData = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get("https://mern4pmseptbackend.onrender.com/bookservice")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    setTimeout(() => {
      $(function () {
        new DataTable("#myTable");
      });
    }, 1000);
  });

  const deleteBookServiceData = (sid) => {
    axios
      .delete(`http://localhost:4000/bookservice/${sid}`)
      .then((res) => {
        alert("Data Deleted Successfully");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="table-responsive">
              <table className="table table-bordered display" id="myTable">
                <thead>
                  <tr>
                    <th>Service Name</th>
                    <th>Sub Service Name</th>
                    <th>Service Provider</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((ser) => {
                    return (
                      <tr>
                        <td>{ser.sname}</td>
                        <td>{ser.subsname}</td>
                        <td>{ser.sprovider}</td>
                        <td>{ser.name}</td>
                        <td>{ser.email}</td>
                        <td>{ser.phone}</td>
                        <td>{ser.message}</td>
                        <td className="d-flex justify-content-around">
                          <button
                            className="btn btn-danger me-2"
                            onClick={() => deleteBookServiceData(ser._id)}
                          >
                            Delete
                          </button>
                          <NavLink to={`/editservice/${ser._id}`}>
                            <Button variant="contained">
                              <EditIcon />
                            </Button>
                          </NavLink>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeleteServiceData;
