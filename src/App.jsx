import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/header'
import Footer from './component/footer'
import Checkout from './pages/checkout'
import DetailedOrder from './pages/DetailedOrder'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header></Header>
      <DetailedOrder></DetailedOrder>
      <Footer></Footer>
    </>
  )
}

export default App
