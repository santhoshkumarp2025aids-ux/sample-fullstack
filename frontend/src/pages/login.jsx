import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { registerSchema } from '../components/formschema/registerschema';
import API from "../components/api";
import {jwtDecode} from "jwt-decode"

function Login() {

  const navigate=useNavigate()
  const location = useLocation()
  const registerdata=location.state;
  const [logindata, setLogindata] = useState({
    email:"",
    password:""
  });

  function handlechange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value,
    });
  }

  const handlesubmit = async (event) => {
    event.preventDefault();
    try{
      const response = await API.post("/api/users/login", logindata)
      console.log("Login Response:",response.data);
      if(response.data.success === true){
        
        localStorage.setItem("token", response.data.token);
        const decoded = jwtDecode(response.data.token);

        if(decoded.role == "admin"){
          alert("login success");
        navigate("/admin/admindashboard", {state: response.data.user})
      
        }else{
          alert("login success");
        navigate("/dashboard", {state: response.data.user})
    
        }
      }

    } catch(error){
      console.log(error.response.data);
    }
  };

  return (
    <>
      <div className="min-h-screen flex justify-center items-center">
        <form onSubmit={handlesubmit}>
          <label className="block text-black text-blue-500">Email :</label>
          <input placeholder="Enter your email" required type="email"
          name='email' onChange={handlechange}
          className="border p-1 rounded"/>
          <br />

          <label className="block text-black text-blue-500">Password :</label>
          <input placeholder="Enter your password" required type="password" 
          name='password' onChange={handlechange}
          className="border p-1 rounded"/>
          <br/>
          <br/>
          <button type="submit" className=" bg-purple-600 text-white p-3
          rounded-lg font-bold hover:bg-purple-800">Submit</button>
        </form>
      </div>
    </>
  )
}

export default Login