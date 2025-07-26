import React, { useContext, useState } from 'react'
import { UserContext } from './UserProvider'

const UpdateProfile = () => {
      const [val, setVal] = useState("")
      const {updateName} = useContext(UserContext)
  return (
    <div>
      

      <input type="text" value={val} onChange={(e)=> setVal(e.target.value)} />
      <button onClick={()=> updateName(val)}>btn</button>

    </div>
  )
}

export default UpdateProfile
