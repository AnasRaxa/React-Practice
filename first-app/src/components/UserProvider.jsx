import React, { createContext, useState } from 'react'


const UserContext = createContext()


const UserProvider = ({children}) => {


      const [name,setName] = useState("A")

      const updateName = (newName)=>{
            setName(newName)
      }




  return (
    <UserContext.Provider value={{name,updateName}}>
            {children}
    </UserContext.Provider>
  )
}

export {UserContext, UserProvider}