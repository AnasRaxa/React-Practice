import React, { useContext, useRef } from 'react'
import { todoContext } from './App'


const TodoForm = () => {


      const {addTodo} = useContext(todoContext)

      const inputRef = useRef()


      const handleSubmit = (e)=>{
            e.preventDefault()
            
            if(inputRef.current.value === "") return
      
            
            addTodo(inputRef.current.value)

            inputRef.current.value = ""
      }

  return (
    <div>
      <form onSubmit={handleSubmit}>
            <input type="text" ref={inputRef} placeholder='Enter new todd....'/>
            <button type='submit'>Add todo</button>
      </form>
    </div>
  )
}

export default TodoForm