import { useEffect, useState } from "react"


const App = () => {

    const [data, setData] = useState([])

    useEffect(()=>{
        const getData = async ()=>{
        
            const res = await fetch("https://jsonplaceholder.typicode.com/posts")
            const fetchedData = await res.json()

            if(fetchedData){
              setData(fetchedData)
            }

        }

       getData()
    }, [])



  return (
    
      data.length > 0 ? (
        <ul>
              {data.map(item => (
                <li key={item.id}>
                  {item.title}
                </li>
              ))}
          </ul>
      ):(
        <div>Loading</div>
      )

  )
}

export default App