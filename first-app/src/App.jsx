import React,{useState} from "react";



const App = () => {

  const [user, setUser] = useState({name:"A", age: 20})


    function changeName(n){
      setUser({...user, name:n})
    }

  return <div>

  <h1>Name: {user.name} </h1>
  <h1>Age: {user.age}</h1>

  <button onClick={()=> changeName("B")}>changeName</button>
    

  </div>

  
};








export default App;
