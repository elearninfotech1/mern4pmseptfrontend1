import React from 'react'
import innerStyles from './innerstyles.module.css'
import { useState } from 'react'
import { useEffect } from 'react';
import axios from 'axios';
import { NavLink, useParams } from 'react-router-dom';
const SubServices = () => {
  const [data,setData]=useState("");
  const [data1,setData1]=useState([]);
  const { sid, sname } = useParams();
  useEffect(()=>{
    axios.get(`https://mern4pmseptbackend.onrender.com/service/${sid}`)
    .then((res)=>{
      setData(res.data)
    })
    .catch((err)=>{
      console.log(err);
    })

    axios.get(`https://mern4pmseptbackend.onrender.com/subservicename/${sname}`)
    .then((res)=>{
      setData1(res.data)
    })
    .catch((err)=>{
      console.log(err);
    })

  },[])
  return (
    <main>
            <section className={innerStyles.bread}>
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <h1>{sname}</h1>
                        </div>
                    </div>
              </div>
            </section>
            <section className={`py-5 ${innerStyles.services}`}>
                <div className="container">
                    <div className="row">
                      <p className='py-4'>{data.description}</p>
                       {
                          data1.map((subser)=>{
                            return(
                              <div className="col-md-3 mb-4" key={subser._id}>
                                <NavLink to={`/providerdata/${subser.sname}/${subser.subsname}`} className="text-decoration-none text-dark">
                                <div className={innerStyles.serviceBox}>
                                  <h6>{subser.subsname}</h6>
                                </div>
                                </NavLink>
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

export default SubServices