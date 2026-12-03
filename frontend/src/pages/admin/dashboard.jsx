import { useEffect } from "react";
import { useState } from "react";
import API from "../../components/api";

function AdminDashboard(){

    const[userdata,setUserdata]=useState([])
    useEffect(()=>{
        const getUser = async ()=>{
            try{
                const token = localStorage.getItem("token");
                const response = await API.get("/api/users/getusers",{
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                })
                if(response.data.success===true){
                    setUserdata(response.data.data);
                }else{
                    console.log("No Data")
                }
            }catch(error){
                console.log(error.response.data.message)
            }
        }
        getUser()
    },[])
    return(
        <div>
            <h1> Admim dashboard</h1>
            <table>
                <thead>
                    <tr>
                    <th>S.no</th>
                    <th>id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key = {user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
export default AdminDashboard;