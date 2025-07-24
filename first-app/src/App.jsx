import React from "react";



const App = () => {

  const numbers = [1,2,3,4,5]

  return <div>

    <ul>
      {
        numbers.map((num, index) =>(
          <li key={index}>{num}</li>
        ))
      }
    </ul>


  </div>

  
};

export default App;
