import React, { useRef, useState } from 'react'
import "./style.css"

const App = () => {

  const [todos, setTodos] = useState([])
  const inputRef = useRef()



  const handleSubmit = ()=>{
    setTodos( todo => {
      return todo.concat({
        text: inputRef.current.value,
        id: Math.random()
      })
    })

    
  }

  const removeTodo = (id) =>{
    setTodos(todo =>  todo.filter(td => td.id != id))
  }

  return (
    <div className="container">
      <input
        type="text"
        ref={inputRef}
        placeholder="New Todo"
      />

      <button onClick={handleSubmit}>Submit</button>

      <ul className="todos-list">
        {todos.map(({ text, id }) => (
          <li key={id} className="todo">
            <span>{text}</span>
            <button className="close" onClick={() => removeTodo(id)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App