import React,{useEffect, useState} from "react";



const App = () => {

 const [name, setName] = useState(()=>{
    const savedName = localStorage.getItem("name")
    return savedName? JSON.parse(savedName) : "A"
 })


 useEffect(()=>{
  localStorage.setItem("name",name)
 },[name])

 const changeName = (e)=>{
  setName(e.target.value)
 }

 const clearName = ()=>{
  setName("")
 }
  


  return <div>

  <h1>Name: {name}</h1>

  <input type="text" value={name} onChange={changeName} placeholder="Enter your name" />
  <button onClick={clearName}>clear name</button>
    
  </div>

  
};








export default App;
