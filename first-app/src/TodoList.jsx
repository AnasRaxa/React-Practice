import React, { useContext } from 'react'
import { todoContext } from './App'
import TodoItem from './TodoItem'

const TodoList = () => {
      const {todos} = useContext(todoContext)
  return (
    <div>{
            todos.map((todo) => (
                  <TodoItem key={todo.id} {...todo} />
            ))
      }</div>
  )
}

export default TodoList