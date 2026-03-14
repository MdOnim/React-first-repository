import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Count from './counter'
import Batman from './batsnam'

function App() {

 



  function handleClick (){
    alert(" I am button one")
  }

  const handleClick2=()=>{
    alert("I am button click two")
  }


  const handleClick5=(num)=>{
    const newNum = num+5
    alert(newNum)
  }

  

  return (
     

    <>
      <Batman></Batman>
      <Count></Count>
    

    {/* <button onClick={handleClick} >Click Me</button>
    <button onClick={handleClick2}> Click Me</button>

    <button onClick={()=> alert("I am button 4 ")}>click Me 4</button>
    <button onClick={()=>alert ("I am button 5")} > I am 5</button>
    <button onClick={()=>handleClick5(30)}>Multyfly 5</button>

     */}
    
     
       
    </>
  )
}

export default App
