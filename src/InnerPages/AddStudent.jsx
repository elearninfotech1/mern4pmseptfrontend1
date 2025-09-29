import React, { useState } from 'react'
import innerStyles from './innerstyles.module.css'
import axios from 'axios';
const AddStudent = () => {
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [phone,setPhone]=useState("");
    const [address,setAddress]=useState("");

    const addStudentData=(e)=>{
        axios.post(`http://localhost:4000/student/`,{name,email,phone,address})
        .then((res)=>{
            alert("Student Data Added Succ..");
            setName("");
            setEmail("");
            setPhone("");
            setAddress("");
        })
        .catch(err=>{
            alert("Unable to Save Student Data")
        })
    }

  return (
    <main>
        <section className={innerStyles.bread}>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <h1>Add Student</h1>
                    </div>
                </div>
          </div>
        </section>
         <section className='py-5'>
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mx-auto">
                        <form>
                            <div className='mb-4'>
                                <input type='text' name='name' className='form-control' placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)} />
                            </div>
                            <div className='mb-4'>
                                <input type='text' name='email' className='form-control' placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)} />
                            </div>
                            <div className='mb-4'>
                                <input type='text' name='phone' className='form-control' placeholder='Phone' value={phone} onChange={(e)=>setPhone(e.target.value)} />
                            </div>
                            <div className='mb-4'>
                                <input type='text' name='address' className='form-control' placeholder='Address' value={address} onChange={(e)=>setAddress(e.target.value)} />
                            </div>
                             <div className='mb-1'>
                                <input type='button' className='btn btn-success' value='Add Student' onClick={addStudentData} />
                            </div>
                        </form>
                    </div>
                </div>
          </div>
        </section>
    </main>
  )
}

export default AddStudent