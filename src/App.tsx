import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {Text} from './components/Text/Text'
import {Navbar} from './Navbar/Navbar'
import { Footer } from './components/Footer/Footer'
import { Search } from './components/Search/Search'
import { ContentContainer } from './components/ContentContainer'

import IMac from './assets/tutotrials.imac.webp'
import IPhone7 from './assets/tutorials.iphone7.jpeg'
import LatestMac from './assets/tutorials.latestmac.jpeg'
import { StockContainer } from './components/Stock/StockContainer'
import { Login } from './components/Auth/Login'




function App() {
  const [count, setCount] = useState(0)
  const [stock, setStock] = useState([
    {name: "Mac", imgLink:IMac, description:"Just a Mac", price:21000, id:1},
    {name: "IPhone 7 ", imgLink:IPhone7, description:"IPhone with highest specs", price:12300, id:2},
    {name: "Mac", imgLink:LatestMac, description:"Latest Mac with impressive specs", price:31000, id:3},
    {name: "IPhone 7 ", imgLink:IPhone7, description:"IPhone with highest specs", price:12300, id:4},
    {name: "Mac", imgLink:LatestMac, description:"Latest Mac with impressive specs", price:31000, id:5},
    {name: "Mac", imgLink:IMac, description:"Just a Mac", price:21000, id:6}


  ])

  return (
    <div id='app-container'> 
    <Login />
    <div id='scrollable'>
      <Navbar />
      <Search />
      <StockContainer stock={stock}/>
     
     
    </div>
      <Footer />
    </div>
  )
}

export default App
