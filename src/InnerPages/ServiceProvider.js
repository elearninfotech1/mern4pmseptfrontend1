import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import innerStyles from "./innerstyles.module.css";
import axios from "axios";
const ServiceProvider = () => {
  const { sname, subsname } = useParams();
  const [data, setData] = useState([]);
  useEffect(() => {
    axios
      .get(
        `https://mern4pmseptbackend.onrender.com/serviceprovider/${sname}/${subsname}`
      )
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  });
  return (
    <main>
      <section className={innerStyles.bread}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>
                {sname}/{subsname}
              </h1>
            </div>
          </div>
        </div>
      </section>
      <section className={`py-5 ${innerStyles.services}`}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              {data.map((provider) => {
                return (
                  <div
                    className="border-bottom d-flex justify-content-between border-2 p-3 mb-4"
                    key={provider._id}
                  >
                    <div key={provider._id}>
                      <h5>{provider.sprovider}</h5>
                      <h6>Name: {provider.name}</h6>
                      <h6>Email: {provider.email}</h6>
                      <h6>Phone: {provider.phone}</h6>
                      <p>{provider.description}</p>
                    </div>
                    <div>
                      <NavLink
                        to={`/bookservice/${provider.sname}/${provider.subsname}/${provider.sprovider}`}
                      >
                        <button className="btn btn-success">
                          Book Service
                        </button>
                      </NavLink>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceProvider;
