import React from 'react'
import innerStyles from './innerstyles.module.css'
import { useState } from 'react'
import axios from 'axios'
const ContactUs = () => {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [subject,setSubject]=useState("");
  const [message,setMessage]=useState("");
  const contactUsData=(e)=>{
    e.preventDefault();
    axios.post("https://mern4pmseptbackend.onrender.com/contactus",{
      name,email,phone,subject,message}).then((res)=>{
        if(res.data.status){
          alert(res.data.message);
          setName("");
          setEmail("");
          setPhone("");
          setSubject("");
          setMessage("");
          console.log(res.data);
          
        }else{
          alert(res.data.message);
        }
      }).catch((err)=>{
        console.log(err);
      })

  }
  return (
    <main>
          <section className={innerStyles.bread}>
              <div className="container">
                  <div className="row">
                      <div className="col-md-12">
                          <h1>Contact Us</h1>
                      </div>
                  </div>
            </div>
          </section>
          <section className={`pt-5 ${innerStyles}`}>
              <div className="container">
                  <div className="row">
                      <div className="col-md-7">
                          <form className={`${innerStyles.bx_shadow}`} onSubmit={contactUsData}>                     
                            <div className='row'>
                                <div className='col-md-6 mb-4'>
                                  <input type='text' name='name' className='form-control' placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)} />
                              </div>                            
                              <div className='col-md-6 mb-4'>
                                  <input type='text' name='email' className='form-control' placeholder='Email'
                                  value={email}
                                  onChange={(e)=>setEmail(e.target.value)}  />
                              </div>
                              </div>
                            <div className='row'>
                              <div className='col-md-6 mb-4'>
                                  <input type='text' name='phone' className='form-control' placeholder='Phone'
                                  value={phone} onChange={(e)=>setPhone(e.target.value)}  />
                              </div>
                               <div className='col-md-6 mb-4'>
                                  <input type='text' name='subject' className='form-control' placeholder='Subject' value={subject} onChange={(e)=>setSubject(e.target.value)}  />
                              </div>
                            </div>
                            <div className='row'>
                              <div className='col-md-12 mb-4'>                              
                                  <textarea name='message' className='form-control' placeholder='Message' rows="6" value={message} onChange={(e)=>setMessage(e.target.value)}></textarea>
                              </div>
                              <input type='submit' className='btn btn-success' value='Send Message' />
                            </div>
                          </form>
                      </div>
                      <div className='col-md-1'></div>
                      <div className='col-md-4'>
                        <h6 className='mb-4'>Sigma Infotech</h6>
                        <p>House No 40, Third Floor, </p>
                        <p>Vittalrao Nagar, Madhapur, </p>
                        <p>Hitech City Main Road, </p>
                        <p>Hyderabad, Telangana- 081</p>
                        <p>+91 81439 56849</p>
                        <p>info@hyderabadittrainings.com</p>
                        <p>hr@hyderabadittrainings.com</p>
                      </div>
                  </div>
            </div>          
              <div className="container-fluid pt-5">
                  <div className="row">
                      <div className="col-md-12 p-0">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.325685046523!2d78.3821418749361!3d17.444119183452813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91ed2dea4c17%3A0xd49a55db035ba737!2sElearn%20Infotech%20-%20MERN%20Java%20Python%20Fullstack%20%7C%20UI%20Development%20React%20JS%20%7C%20PHP%20Web%20Development%20UI%20UX%20Courses%20Training%20Hyderabad!5e0!3m2!1sen!2sin!4v1757676219183!5m2!1sen!2sin" title='Elearn Google Map'></iframe>
                      </div>                          
                  </div>
            </div>
          </section>
        </main>
  )
}

export default ContactUs