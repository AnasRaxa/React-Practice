import React, { useState } from 'react'
import PopupComponents from "./components/PopupComponent"

const App = () => {

    const [inputVal, setInputVal] = useState("")
    const [copied, setCopied] = useState(false)


    function handleCopy(){
      navigator.clipboard.writeText(inputVal).then(()=>{
        setCopied(true)

        setTimeout(()=> setCopied(false), 5000)
      })
    }



  return (
    
      <div>

          <input type="text" value={inputVal} onChange={(e)=> setInputVal(e.target.value)}/>
          <button onClick={handleCopy}>Copy</button>



        <PopupComponents copied={copied}/>

      </div>

  )
}

export default App