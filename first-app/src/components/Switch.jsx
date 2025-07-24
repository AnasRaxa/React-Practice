import React, { useState } from 'react'

const Switch = () => {
      const [sw, setSw] = useState(false)
  return (
    <div>
            { sw ? <span>dark</span> : <span>light</span>}

            <input type="text" key={sw? "dark":"light"}/>
            <button onClick={()=> setSw((prev)=> !prev)}>Switch</button>
    </div>
  )
}

export default Switch