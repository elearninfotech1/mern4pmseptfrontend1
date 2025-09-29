import React from "react";
import { useState } from "react";
import adminStyles from "./adminstyles.module.css";
import axios from "axios";
const AddSubService = () => {
  const [sname, setSname] = useState("");
  const [subsname, setSubsname] = useState("");
  const [description, setDescription] = useState("");
  const addSubServiceData = (e) => {
    e.preventDefault();
    axios
      .post("https://mern4pmseptbackend.onrender.com/subservice", {
        sname,
        subsname,
        description,
      })
      .then((res) => {
        if (res.data === "Sub Service Inserted") {
          alert("Sub Service Inserted Successfully");
          setSname("");
          setSubsname("");
          setDescription("");
        } else {
          alert("Unable to Insert Record");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
    <section className="">
      <div className="container">
        <div className="row">
          <div className={`col-md-6 ${adminStyles.bx_shadow}`}>
            <form className="" onSubmit={addSubServiceData}>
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
                <input
                  type="text"
                  name="subsname"
                  className="form-control"
                  placeholder="Sub Service Name"
                  value={subsname}
                  onChange={(e) => setSubsname(e.target.value)}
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
                  value="Add Sub Service"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddSubService;
