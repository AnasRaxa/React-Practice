import Button from "./components/Button"

const App = () => {

  function handleClick(){
    alert("clicked")
  }
  return (
    <div>
      <Button disabled={false} label="btn" handleClick={handleClick}/>
    </div>
  )
}

export default App