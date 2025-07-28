import React, { createContext, useEffect, useReducer, useState } from "react";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import FilterTodo from "./FilterTodo";

export const LOCAL_STORAGE_KEY = "todos";

export const todoContext = createContext();

const reducer = (todos, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...todos,
        {
          id: Date.now(),
          text: action.payload.text,
          completed: false,
        },
      ];
    case "REMOVE_TODO":
      return todos.filter((todo) => todo.id != action.payload.id);
    case "TOGGLE_TODO":
      return todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "EDIT_TODO":
      return todos.map((todo) =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );

    default:
      throw new Error("No todo find")
  }
};

const App = () => {

  const [searchText, setSearchText] = useState("");
  const [hideCompleted, setHideCompleted] = useState(false)



  const [todos, dispatch] = useReducer(reducer, [], initialValue => {
    const fetchedTodods = localStorage.getItem(LOCAL_STORAGE_KEY);

    if(fetchedTodods == null) return initialValue

    

    return JSON.parse(fetchedTodods);
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {

    
    dispatch({type : "ADD_TODO", payload: {
      text,
    }});
  }

  function removeTodo(id) {
    dispatch({ type : "REMOVE_TODO", payload :{
      id,
    }});
  }

  function toggleTodo(id) {
    dispatch({type: "TOGGLE_TODO", payload: {
      id,
    }});
  }

  function editTodo(id, text) {
    dispatch({type: "EDIT_TODO",payload: {
      id,
      text,
    }});
  }




  const filteredTodos = todos.filter( todo =>{
    if(todo.completed && hideCompleted) return false

    return todo.text.toLowerCase().includes(searchText.toLowerCase())
  })

  return (
    <todoContext.Provider value={{todos:filteredTodos, addTodo, editTodo, removeTodo, toggleTodo }}>
      <FilterTodo name={searchText} setName={setSearchText} hideCompleted={hideCompleted} setHideCompleted={setHideCompleted}/>
      <TodoForm />
      <TodoList/>
    </todoContext.Provider>
  );
};

export default App;
