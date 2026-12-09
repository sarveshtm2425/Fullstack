import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";
import {jwtDecode} from "jwt-decode"

function Login() {
  //const[email, setEmail] = useState("")
  //const[pass, setPass] = useState("")
  const navigate = useNavigate();
  const [logindata, setLogindata] = useState({
    email: "",
    password: "",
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
      
      const response = await API.post("/api/auth/login", logindata)
      if(response.data.success === true){

      const decode=jwtDecode(response.data.token)

      localStorage.setItem("token",response.data.token)

      if (decode.role==="admin"){
         alert("login success");
        navigate("/admin/dashboard",{state: response.data.user})
      }
      else{
        alert("login success");
        navigate("/dashboard",{state: response.data.user})
      }
       
      }
    } catch(error){
      console.log(error.response.data);
    }
  };
    return ( 
    <>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 to-pink-400 p-4">
      <h1 className="text-2xl font-bold text-center mb-4">Login Page</h1>
      
      <form onSubmit={handlesubmit} className="w-full border border-black-300 rounded xl max-w-md bg-white p-8 sm:p-8 rounded-2xl shadow-[0px_0px_25px_13px_rgba(228, 49, 199, 1)] shadow-pink-400 flex flex-col gap-1">
        <input type="email" required id ="username" placeholder="Enter your email" name="email" onChange={handlechange} className="w-full border p-3 rounded-3xl" />
        <input type="password" required id = "password" placeholder="Enter your password" name="password" onChange={handlechange } className="w-full border p-3 rounded-3xl" />
        <button type="submit" className="w-full bg-pink-500 text-black p-3 rounded-4xl " >Submit</button>
      </form>
      </div>
    </>
    
     );
}

export default Login;