import React,{ useState} from "react";



const App = () => {

 
    const [todos, setTodos] = useState([])

    const [inputVal, setInputVal] = useState("")


    function handleFarm(e){
      e.preventDefault()
      setTodos([...todos,inputVal])
      setInputVal("")
    }
  


  return <div>


    


    <form onSubmit={handleFarm}>
      <input type="text" value={inputVal} onChange={(e)=> setInputVal(e.target.value)} placeholder="Enter todo..."/>
      <button type="submit">Add Todo</button>
    </form>


    <h1>Todos</h1>
    {todos.map((todo,index) => <li key={index}>{todo}</li>)}

  </div>

  
};








export default App;
