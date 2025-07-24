import React,{ useState} from "react";



const App = () => {

 
   const [user, setUser] = useState({
    name:"",
    age: ""
   })


   function handleChange(e){
    const {name,value} = e.target
    setUser((prevUser)=> {
      return {...prevUser, [name]:value}
    })
   }


  return <div>
    
    <label>
      Name: 
      <input type="text" name="name" value={user.name} onChange={handleChange} placeholder="Enter Name...."/>
    </label>
    <label>
      Name: 
      <input type="text" name="age" value={user.age} onChange={handleChange} placeholder="Enter Age...."/>
    </label>


    <h1>User</h1>
    <p>Name: {user.name}</p>
    <p>Age: {user.age}</p>


  </div>

  
};








export default App;
