import React from "react";
import adminStyles from "./adminstyles.module.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const adminLogin = (e) => {
    e.preventDefault();
    axios
      .post("https://mern4pmseptbackend.onrender.com/login", {
        email,
        password,
      })
      .then((res) => {
        if (res.data.message === "User not found") {
          alert("User not found");
        } else if (res.data.message === "Incorrect password") {
          alert("Incorrect password");
        } else {
          navigate("/admindashboard");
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
              <h1>Admin Login</h1>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className={`col-md-4 mx-auto ${adminStyles.bx_shadow}`}>
              <form className="" onSubmit={adminLogin}>
                <div className="mb-4">
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="submit"
                    className="btn btn-success"
                    value="Admin Login"
                  />
                </div>
              </form>
              <div className="mt-3 d-flex justify-content-between">
                <div>
                  <NavLink to="/forgotpassword">Forgot Password?</NavLink>
                </div>
                <div>
                  <NavLink to="/register">Create an Account</NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admin;
