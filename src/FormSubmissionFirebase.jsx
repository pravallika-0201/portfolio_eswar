import React, { useState } from 'react'
import axios from 'axios';
const FormSubmissionFirebase = () => {
    const[data,setData]=useState({
        username:"",
        email:"",
        password:"",
        confirmpassword:""
})

const{username,email,password,confirmpassword}=data;

const changeHandlere=e=>{
    setData({...data,[e.target.name]:e.target.value});

}

const sumbitHandler=e=>{
    e.preventDefault();
    axios.get('https://reactjsdemo-7d381-default-rtdb.firebaseio.com/register.json',
      data).then(()=>alert("Submitted successfully"))
}
  return (
    <div>
      <form onSubmit={sumbitHandler}>
        <input type='name' placeholder='username' name='username' value={username} onChange={changeHandlere}/><br>
        </br>
        <input type='email' placeholder='Email'name='email' value={email} onChange={changeHandlere}/><br>
        </br>
        <input type='password' placeholder='Password' name='passowrd'  onChange={changeHandlere}/><br>
        </br>
        <input type='password' placeholder='Confirm Password' name='confirmpassword' value={confirmpassword} onChange={changeHandlere}/><br>
        </br>
        <input type='submit' value='Login'/><br>
        </br>
      </form>
    </div>
  )
}

export default FormSubmissionFirebase
