import React from "react";



const App = () => {



  return <div>

   {/* <Weather temperature={20}/> */}
   {/* <UserStatus user={{isLoggedIn: true, admin:true}}/> */}
   <Greetings time="Morning"/>



  </div>

  
};




const Weather = ({temperature})=>{

  if(temperature<15) return <h1>its cold outside</h1>
  else if(temperature < 25) return <h1>its nice outside</h1>
  else return <h1>its hot outside</h1>


}



function UserStatus({user:{isLoggedIn, admin}}){
  if(isLoggedIn && admin) return <h1>Welcome Admin</h1>
  else if(isLoggedIn) return <h1>Welcome User</h1>
}


function Greetings({time}){
  return time === "Morning" ? <h1>Good Morning</h1> : <h1>Good Aftrernoon</h1>
}




export default App;
