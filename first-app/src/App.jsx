
import {UserProvider} from "./components/UserProvider"
import Profile from "./components/Profile"
import UpdateProfile from "./components/UpdateProfile"




const App = () => {

    



  return (
    
      <UserProvider>
          <Profile/>
          <UpdateProfile/>
      </UserProvider>


  )
}

export default App