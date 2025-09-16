import React, { useState } from 'react'
import "./page1.css"
import { useNavigate } from 'react-router-dom'
const LoginPage = () => {
    const navi = useNavigate();
    

    const [data,setdata] = useState({
        username:"",
        roomid:""
    });
    const handleSubmit = (e)=>{
        e.preventDefault();
        navi(`/home/${data.username}/${data.roomid}`);
    }
  return (
    <div>
        <h2>Please Enter the respective username and roomID you want to enter for...</h2>
        <form className='main-form' onSubmit={handleSubmit}>
            <input
            value={data.username}
            onChange={(e)=>setdata({...data,username:e.target.value})}
            type="text"
             required placeholder='Enter the username' />

            <input
            value={data.roomid}
            onChange={(e)=>setdata({...data,roomid:e.target.value})}
            type="text" required placeholder='Enter the room-id' />
            
            <input type="submit"  />
        </form>
    </div>
  )
}

export default LoginPage