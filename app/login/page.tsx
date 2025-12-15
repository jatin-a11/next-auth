'use client'
import React from 'react'
import { useState } from "react";
import axios from "axios";
import { toast } from 'react-hot-toast';
import {useRouter} from "next/navigation";
import { useEffect } from 'react';
import Link from 'next/link';


export default function loginupPage() {
  const router = useRouter();
  const [user, setUser]= useState({
    email:"",
    password:""
  })

  const [buttonDisabled, setButtonDisabled]= useState(false)
  const[loading, setLoading]= useState(false)

  const onLogin = async()=>{
    try {
      setLoading(true)
      const response = await axios.post("/api/users/login", user)
      console.log("login success", response.data)
      router.push("/profile")
      toast.success("login  successful! Please login,")


      
    } catch (error) {
      console.log("signup failed", error);
      toast.error("Signup failed! Please try again.")
      
    }
  }

  useEffect(()=>{
    if(user.email.length>0 && user.password.length>0
    ){
      setButtonDisabled(false)
    }else{
      setButtonDisabled(true)
    }
    })  

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'> signup page
    <h1 >{loading?"Processing" : "Signup"}</h1>
    <hr className="w-full my-4"/>
     <label htmlFor='email'>email</label>
    <input className= ' bg-gray-500 my-2 p-2 rounded-lg' type="text"
    id='username' 
    value={user.email} 
    onChange={(e)=> setUser({...user, email:e.target.value})}
    placeholder='email'
    />
     <label htmlFor='password'>password</label>
    <input className= ' bg-gray-500 my-2 p-2 rounded-lg' type="text"
    id='username' 
    value={user.password} 
    onChange={(e)=> setUser({...user, password:e.target.value})}
    placeholder='password'
    />
    <button onClick={onLogin}
    className='p-2 border border-gray-300
    rounded-lg mb-4 focus:outline-none focus:border-gray-600'>
      {buttonDisabled? "No Login ": "login "}
    </button>
    <Link href= "/signup" className='underline'> signup page</Link>
    </div>
  )
}


