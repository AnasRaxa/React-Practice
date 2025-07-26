import UserInfo from './components/UserInfo'
import AdminInfo from './components/AdminInfo'

import type { userType } from './components/UserInfo'
import type { adminType } from './components/AdminInfo'

const App = () => {

  const user:userType = {
    name:"A",
    email: "A@gmail.com",
    location:["a","b","c"]
  }
  const admin: adminType = {
    name:"A",
    email: "A@gmail.com",
    location:["a","b","c"],
    role:"admin"
  }


  return (
    <div>
      <UserInfo user={user}/>
      <AdminInfo admin={admin}/>
    </div>
  )
}

export default App