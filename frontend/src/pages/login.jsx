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
      <div>Login</div>
      {/*}
      <input type="email" required placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
      <input type="password" required placeholder="Enter your password" value={pass} onChange={(e)=>{setPass(e.target.value)} }/>
      <button type="submit" onClick={()=>console.log(email,pass)}>Submit</button>
      <button type="submit" onClick={()=>print()}>Submit</button>
      */}
      
      <form onSubmit={handlesubmit}>
        <input type="email" required id ="username" placeholder="Enter your email" name="email" onChange={handlechange}/>
        <input type="password" required id = "password" placeholder="Enter your password" name="password" onChange={handlechange }/>
        <button type="submit" >Submit</button>
      </form>
    </>
    
     );
}

export default Login;