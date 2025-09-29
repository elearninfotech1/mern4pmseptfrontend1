import React from 'react'
import innerStyles from './innerstyles.module.css'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
const Services = () => {
  const [data,setData]=useState([]);
  useEffect(()=>{
    axios.get("https://mern4pmseptbackend.onrender.com/service")
    .then((res)=>{
      setData(res.data)
    })
    .catch((err)=>{
      console.log(err);
    })
  })
  return (
    <main>
            <section className={innerStyles.bread}>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <h1>Services</h1>
                        </div>
                    </div>
              </div>
            </section>
            <section className={`py-5 ${innerStyles.services}`}>
                <div className="container">
                    <div className="row">
                        {
                          data.map((ser)=>{
                            return(
                              <div className="col-md-3 mb-4" key={ser._id}>
                                <div className={innerStyles.serviceBox}>
                                  <NavLink to={`/subservice/${ser._id}/${ser.sname}`} className="text-decoration-none text-dark">
                                  <h6>{ser.sname}</h6>
                                  </NavLink>
                                </div>
                              </div>
                            )
                          })
                        }
                    </div>
              </div>
            </section>
          </main>
  )
}

export default Services