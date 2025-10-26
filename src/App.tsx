import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import List from './List'
import ConditionalList from './Conditional/conditionalList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <List/> */}

      <ConditionalList/>
    </>
  )
}

export default App
