'use client'
import React, { use, useEffect, useState } from 'react'
import axios from 'axios'


export default function verifyEmailPage() {

 const [token, setToken]= useState("")
 const [verified, setVerified]= useState(false)
 const [error, setError]= useState(false)
 const onVerify = async()=>{
  try {
    await axios.post("/api/users/verifyemail",{token})
    setVerified(true)
    setError(false)
    console.log("email verified successfully");
  
  } catch (error) {
    setError(true)
    console.log("email verification failed", error);

    
  }
 }

 useEffect(()=>{
  setError(false)
 const urlToken=  window.location.search.split("=")[1]
 setToken(urlToken || "")

 },[])

 useEffect(()=>{
  setError(false)
  if(token.length>0){
    onVerify()
  }
 }, [token])

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2' >
      <h1 className="text-4xl">Verify Email</h1>
      <h2 className='p-2 bg-orange-500 text-black'> {token? `${token}`:"no token"}</h2>
      {verified && <div className="p-2 bg-green-500 text-white mt-4">
        Email verified successfully! you can now 
        <link href="/login" className='underline'>login</link>
        </div>}

        {error && (<div className='p-2 bg-red-500 text-white mt-4'>
          email verifucation failed! please try again
          </div>
        )}     
    </div>
  )
}

