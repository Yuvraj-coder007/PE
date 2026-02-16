import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserCard from './Usercard'
import Wrapper from './Wrapper'
import EventToDo from './EventToDo'
import Event from './Event'
import Counter from './Counter'
import './EventToDo.css'
import './index.css'



function App() {
  const [count, setCount] = useState(0)
  const user=[{Name : "Virat",Country : "India",Role : "Batsman",photo:<img src="https://www.bing.com/th/id/OIP.iXBthaoRB82ujj9-PMNw8QHaKg?w=160&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2" alt="User Photo" />},{
    Name : "Rohit",Country : "India",Role : "Batsman",photo:<img src="https://www.bing.com/th/id/OIP.oCv5cP-LXbhhPfvFTdE_qQHaNK?w=166&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2" alt="User Photo" />
  }]
  return (
    <div className='mainbox1'>
      <EventToDo />
      <Counter />
      <Event />
      <Wrapper title="Learning React">
        <UserCard user={user[0]} />
      </Wrapper>
    </div>
  )
}

export default App
