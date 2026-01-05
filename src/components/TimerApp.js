import React, { useState,useEffect } from 'react'

function TimerApp() {
  const[Seconds,setSeconds]=useState(0);
  const[Running,setRunning]=useState(false);
  useEffect(()=>{
    let Timer;
    if(Running)
    {
      Timer=setInterval(()=>{
        setSeconds()
      })
    }
  })
  return (
    <div className="App">
      <h2>Timer Application</h2>
      <p>0 Seconds</p>
      
    </div>
  )
}

export default TimerApp