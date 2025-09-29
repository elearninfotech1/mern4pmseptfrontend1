import React, { useState } from 'react'
import innerStyles from './innerstyles.module.css'
import { useParams } from 'react-router-dom';
import axios from 'axios';
const BookServices = () => {
  const { sname1, subsname1, sprovider1 } = useParams();
  const [sname,setSname]=useState(sname1 || "");
  const [subsname,setSubsname]=useState(subsname1 || "");
  const [sprovider,setSprovider]=useState(sprovider1 || "");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [message,setMessage]=useState("");
  const addServiceProviderData=(e)=>{
    e.preventDefault();
    axios.post("https://mern4pmseptbackend.onrender.com/bookservice",{
      sname,
      subsname,
      sprovider,
      name,
      email,
      phone,
      message
    })
    .then((res)=>{
      if(res.data==="Book Service Inserted"){
        alert("Service Booked Successfully");
        setSname("");
        setSubsname("");
        setSprovider("");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
      else{
        alert("Unable to Book Service");
      }
  })
    .catch((err)=>{
      console.log(err);
    })

  }
  return (
    <main>
      <section className={innerStyles.bread}>
          <div className="container">
              <div className="row">
                  <div className="col-md-12">
                      <h1>Book Service</h1>
                  </div>
              </div>
        </div>
      </section>
      <section className={`pt-5 pb-3 ${innerStyles.offers}`}>
          <div className="container">
              <div className="row">
                  <div className="col-md-8 mx-auto">
                      <form className={`p-4 ${innerStyles.bx_shadow}`} onSubmit={addServiceProviderData}>
                        <div className='row'>
                          <div className='col-md-6 mb-4'>
                              <input type='text' name='sname' className='form-control' placeholder='Service Name' value={sname}
                              onChange={(e)=>setSname(e.target.value)}  />
                          </div>
                          <div className='col-md-6 mb-4'>
                              <input type='text' name='subsname' className='form-control' placeholder='Subservice Name'
                              value={subsname} 
                              onChange={(e)=>setSubsname(e.target.value)} />
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-6 mb-4'>
                              <input type='text' name='sprovider' className='form-control' placeholder='Service Provider' 
                              value={sprovider} 
                              onChange={(e)=>setSprovider(e.target.value)}  />
                          </div>
                          <div className='col-md-6 mb-4'>
                              <input type='text' name='name' className='form-control' placeholder='Name' 
                              value={name} 
                              onChange={(e)=>setName(e.target.value)}  />
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-6 mb-4'>
                              <input type='text' name='email' className='form-control' placeholder='Email'
                              value={email} 
                              onChange={(e)=>setEmail(e.target.value)}   />
                          </div>
                          <div className='col-md-6 mb-4'>
                              <input type='text' name='phone' className='form-control' placeholder='Phone' 
                              value={phone} 
                              onChange={(e)=>setPhone(e.target.value)}  />
                          </div>
                        </div>
                        <div className='row'>
                          <div className='col-md-12 mb-4'>                              
                              <textarea name='message' className='form-control' placeholder='Message' rows="6" 
                              value={message} 
                              onChange={(e)=>setMessage(e.target.value)} ></textarea>
                          </div>
                          <input type='submit' className='btn btn-success' value='Book Service' />
                        </div>
                      </form>
                  </div>
              </div>
        </div>
      </section>
    </main>
  )
}

export default BookServices