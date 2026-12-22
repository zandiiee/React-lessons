import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Text} from './components/Text/Text'
import {Navbar} from './Navbar/Navbar'
import { Footer } from './components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div id='app-container'> 
    <div id='scrollable'>
      <Navbar />
      <Text variant='h1'> helloo</Text>
      <Text variant='h2'> This is zandiiee</Text>
      <Text variant='p'>it's tezember and im working mxm</Text>
      <Text variant='span'> send help</Text>
    </div>
      <Footer />
    </div>
  )
}

export default App
