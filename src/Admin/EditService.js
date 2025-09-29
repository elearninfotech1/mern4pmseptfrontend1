import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import adminStyles from "./adminstyles.module.css";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
const EditService = () => {
  const [sname, setSname] = useState("");
  const [description, setDescription] = useState("");
  const { sid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://mern4pmseptbackend.onrender.com/service/${sid}`)
      .then((res) => {
        setSname(res.data.sname);
        setDescription(res.data.description);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [sid]);

  const editServiceData = (e) => {
    e.preventDefault();
    axios
      .put(`https://mern4pmseptbackend.onrender.com/service/${sid}`, {
        sname,
        description,
      })
      .then((res) => {
        if (res.data === "Service Updated") {
          alert("Service Updated Successfully");
          navigate("/admindashboard/deleteservice");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <main>
      <section className={adminStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>Edit Service</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className={`col-md-6 ${adminStyles.bx_shadow} mx-auto`}>
              <form className="" onSubmit={editServiceData}>
                <div className="mb-4">
                  <input
                    type="text"
                    name="sname"
                    className="form-control"
                    placeholder="Service Name"
                    value={sname}
                    onChange={(e) => setSname(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <textarea
                    name="description"
                    className="form-control"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>
                <div>
                  <input
                    type="submit"
                    className="btn btn-success"
                    value="Edit Service"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EditService;
