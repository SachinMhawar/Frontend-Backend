
import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const  [jock, setJock] = useState([])

  useEffect(() => {

    axios.get("/api/jocks")
    .then((res) => {
      setJock(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
  }, [])
    

    
  return (
    <>
      <h1>Hello he i am Sachin</h1>
      <p>jock:{jock.length}</p>

<div>
        {jock.map((jockItem, index) => (
          <div key={index}>
            <p>ID: {jockItem.id}</p>
            <h2>Name: {jockItem.name}</h2>
          </div>

          ))
        }
      </div>
    </>
  )
}

export default App
