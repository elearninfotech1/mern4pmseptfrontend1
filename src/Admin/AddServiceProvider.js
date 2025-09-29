import React from "react";
import { useState } from "react";
import adminStyles from "./adminstyles.module.css";
import axios from "axios";
const AddServiceProvider = () => {
  const [sname, setSname] = useState("");
  const [subsname, setSubsname] = useState("");
  const [sprovider, setSprovider] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const addServiceProviderData = (e) => {
    e.preventDefault();
    axios
      .post("https://mern4pmseptbackend.onrender.com/serviceprovider", {
        sname,
        subsname,
        sprovider,
        name,
        email,
        phone,
        description,
      })
      .then((res) => {
        if (res.data === "Service Provider Inserted") {
          alert("Service Provider Inserted Successfully");
          setSname("");
          setSubsname("");
          setSprovider("");
          setName("");
          setEmail("");
          setPhone("");
          setDescription("");
        } else {
          alert("Unable to Add Service Provider");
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
          <div className={`col-md-9 ${adminStyles.bx_shadow}`}>
            <form className="p-4" onSubmit={addServiceProviderData}>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <input
                    type="text"
                    name="sname"
                    className="form-control"
                    placeholder="Service Name"
                    value={sname}
                    onChange={(e) => setSname(e.target.value)}
                  />
                </div>
                <div className="col-md-6 mb-4">
                  <input
                    type="text"
                    name="subsname"
                    className="form-control"
                    placeholder="Subservice Name"
                    value={subsname}
                    onChange={(e) => setSubsname(e.target.value)}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <input
                    type="text"
                    name="sprovider"
                    className="form-control"
                    placeholder="Service Provider"
                    value={sprovider}
                    onChange={(e) => setSprovider(e.target.value)}
                  />
                </div>
                <div className="col-md-6 mb-4">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <input
                    type="text"
                    name="email"
                    className="form-control"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-6 mb-4">
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <div className="row">
                <div className="col-md-12 mb-4">
                  <textarea
                    name="message"
                    className="form-control"
                    placeholder="Message"
                    rows="6"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  ></textarea>
                </div>
                <input
                  type="submit"
                  className="btn btn-success"
                  value="Add Service Provider"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddServiceProvider;
