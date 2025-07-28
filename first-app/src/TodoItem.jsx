import React, { useContext, useRef, useState } from 'react'
import { todoContext } from './App'
const TodoItem = ({id,completed,text}) => {

      const {toggleTodo, removeTodo, editTodo} = useContext(todoContext)

      const [isEdit, setIsEdit] = useState(false)
      const editInput = useRef()


      function handleSubmit(e){
        e.preventDefault()
        editTodo(id, editInput.current.value)
        setIsEdit(false)
      }

  return (
    <div>
            {
              isEdit ? (

                <form onSubmit={handleSubmit}>
                    <input autoFocus type="text" defaultValue={text} ref={editInput} />
                    <button data-button-edit>Save</button>
                </form>
                
              ): (

                <>
                
                <input
                  checked={completed}
                  type="checkbox"
                  onChange={e => toggleTodo(id)}
                />
                <span>{text}</span>
                <button onClick={e => removeTodo(id)}>Remove</button>
                <button onClick={e => setIsEdit(true)}>Edit</button>

                </>
              )
            }

            
    </div>
  )
}

export default TodoItem