import React from 'react'
import axios from 'axios'
import { useState } from 'react';


const App = () => {

  const [print, setPrint] = useState([]);


  async function fetchData() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await response.json()
  }

// Axios code will go here
  const dataAxios = async () => {
    // Axios code will go here
    const records = await axios.get('https://jsonplaceholder.typicode.com/posts')
    setPrint(records.data)
  }


  return (
    <div>
      <button onClick={fetchData}>Fetch data</button>

      <button onClick={dataAxios}>Fetch data with Axios</button>

      <div>
        {
          print.map(function (elem, idx) {
            return <h3>{elem.title}</h3>
          })
        }
      </div>
    </div>
  )
}

export default App
