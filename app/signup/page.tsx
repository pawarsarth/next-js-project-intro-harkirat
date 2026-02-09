"use client"

import axios from "axios"
import { useState } from "react"

export default function Signup()
{
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")


  return (
    <div className="flex  flex-col h-screen w-screen items-center justify-center">

      signup page <br />
      <input type="text" placeholder="enter username here" onChange={(e)=>{
          setUsername(e.target.value)
      }} />
      <input type="password" placeholder="enter password" onChange={(e)=>{
        setPassword(e.target.value)
      }} />
      <br />
      <button onClick={()=>{
          axios.post("http://localhost:3000/api/signup",{
            username,
            password
          })
      }}>click here</button>

    </div>
  )
}