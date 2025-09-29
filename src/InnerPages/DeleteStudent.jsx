import React, { useEffect, useState } from "react";
import innerStyles from "./innerstyles.module.css";
import {Table, Button} from "react-bootstrap";
import axios from "axios";
const DeleteStudent = () => {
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
  const deleteStudentData=(sid)=>{
    //alert(sid);
    axios.delete(`http://localhost:4000/student/${sid}`)
    .then((res)=>{
      alert("Student Deleted Successfully");
    })
    .catch((err)=>{
      alert("Unable to delete student");
    })
  }
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Delete Student</h1>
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
                          <Button variant="danger" onClick={()=>deleteStudentData(stu._id)}>
                            Delete
                          </Button>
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

export default DeleteStudent;
