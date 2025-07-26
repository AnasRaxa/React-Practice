import React, { useContext } from 'react'
import {UserContext} from './UserProvider'

const Profile = () => {
      const {name} = useContext(UserContext)
  return (
    <div>Name: {name}</div>
  )
}

export default Profile