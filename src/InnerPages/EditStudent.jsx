import React, { useEffect, useState } from "react";
import innerStyles from "./innerstyles.module.css";
import {Table, Button} from "react-bootstrap";
import {NavLink} from "react-router-dom";
import axios from "axios";
const EditStudent = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/student/`)
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        alert("Unable to get Student Data");
      });
  });
  
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Edit Student</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <Table responsive bordered striped hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((stu) => {
                    return (
                      <tr key={stu._id}>
                        <td>{stu.name}</td>
                        <td>{stu.email}</td>
                        <td>{stu.phone}</td>
                        <td>{stu.address}</td>
                        <td>
                            <NavLink to={`/studentedit/${stu._id}`}>
                            <Button> 
                              Edit
                            </Button>
                            </NavLink>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EditStudent;
