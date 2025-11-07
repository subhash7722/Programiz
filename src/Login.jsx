import React from 'react'
import { useNavigate } from 'react-router-dom'
function Login(){
    var Navigate=useNavigate()
  return(
    <div>
        <label htmlFor="">Email</label>
        <input placeholder='enter user Email' type="email" />
        <label htmlFor="">Password</label>
        <input placeholder='enter user password' type="password" />
        <button onClick={()=>Navigate('/')}>Login</button>
    </div>
  )
}
export default Login