import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import Footer from './component/Footer'
import Name from './component/Name'
import './component/Header.css'
export default function App() {
  const [count, setCount] = useState(0)
  const y=[2024,2025]
  const obj={name : "Raj",location : "India"}
  return (
    <>
    <card>
      <h2>Card Title</h2>
    </card>
      <Name firstName="Yuvraj" lastName="Singh" />
      <Header title="React App" />
      <Header title="Thanks" />
      <Footer year={y} company={obj} />
    </>
  )
}


