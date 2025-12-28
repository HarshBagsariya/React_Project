import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  const [name, setName] = useState(" ")

  const submitHandler = (e) => {
    e.preventDefault()
    setName(" ")
  }

  return (
    <div>
      <h1>{num}</h1>
      <button className="button button1" onClick={() => setNum(num + 1)}>Increment ++</button>
      <button className="button button3" onClick={() => setNum(num - 1)}>Decrement --</button>
      <button className="button button2" onClick={() => setNum(0)}>Set Zero</button>


      <div className='form_handlaer'>
        <form onSubmit={(e) => {
          submitHandler(e)
        }}>
          <input type="text" placeholder='Enter Your Name' value={name} onChange={(e) => setName(e.target.value)} />
          <button>Submit</button>
        </form>
      </div>

    </div>
  )
}

export default App
