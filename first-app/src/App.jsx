import React,{useState} from "react";



const App = () => {

  const [numbers, setNumbers] = useState([1,2,3,4,5])

  function addNumber(num){
    setNumbers([...numbers,num])
  }
  function removeNumber(num){
    setNumbers([...numbers.filter(n=> n!=num)])
  }
  function updateNumber(oldNum, newNum){
    setNumbers(numbers.map(num => num===oldNum ? newNum : num))
  }


  return <div>

    {
      numbers.map(num => <li key={Math.random()}>{num}</li>)
    }

    <button onClick={()=> addNumber(6)}>Add Number</button>
    <button onClick={()=> removeNumber(6)}>Remove Number</button>
    <button onClick={()=> updateNumber(6,7)}>Update Number</button>

  </div>

  
};








export default App;
