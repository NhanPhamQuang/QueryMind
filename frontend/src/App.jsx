import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    axios.get('http://localhost:8000/api/hello/')
      .then(response => setMessage(response.data.message))
      .catch(error => console.error(error))
  }, [])

  return (
    <>
      <h1>QueryMind</h1>
      <p>Backend says: {message}</p>
    </>
  )
}

export default App
