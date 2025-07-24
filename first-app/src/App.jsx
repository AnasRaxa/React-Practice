import React from "react";



const App = () => {

  const users = [
    {
      name:"A",
      email:"A@gmail.com",
      age: 20
    },
    {
      name:"B",
      email:"B@gmail.com",
      age: 21
    },
    {
      name:"C",
      email:"C@gmail.com",
      age: 22
    },
    {
      name:"D",
      email:"D@gmail.com",
      age: 23
    },
  ]

  return <div>

    {
      users.map((user,index)=>(
        <div key={index}>
          <h1>User: {index+1}</h1>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Age: {user.age}</p>
          
        </div>
      ))
    }


  </div>

  
};

export default App;
