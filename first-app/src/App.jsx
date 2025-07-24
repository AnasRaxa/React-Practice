import React,{useState} from "react";



const App = () => {

 
  const [users, setUsers] = useState([
    {name:"A", age: 20},
    {name:"B", age: 21},
    {name:"C", age: 22},
    {name:"D", age: 23},
  ])


  function changeUser(nm, newAge){
    setUsers(users.map(user=> user.name === nm ? {...user, age: newAge} : user))
  }


  return <div>

    {
      users.map(({name,age})=>(
        <li key={Math.random()}>Name: {name}     Age: {age}</li>
      ))
    }

    <button onClick={()=> changeUser("B",30)}>Change User</button>

  </div>

  
};








export default App;
