import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/header'
import Footer from './component/footer'
import Checkout from './pages/checkout'
import DetailedOrder from './pages/DetailedOrder'
import { Route, Routes } from 'react-router-dom'
import Cart from './pages/cart'
import HomeTeam from './pages/HomeTeam'
import DetailTeam from './pages/DetailTeam'
import ProductList from './pages/product'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header></Header>
      <Routes>
        <Route path='/' Component={HomeTeam}></Route>
        <Route path='/detailedOrder' Component={DetailedOrder}></Route>
        <Route path='/cart' Component={Cart}></Route>
        <Route path='/detail' Component={DetailTeam}></Route>
        <Route path='/product' Component={ProductList}></Route>
        <Route path='/checkOut' Component={Checkout}></Route>
      </Routes>
      <Footer></Footer>
    </>
  )
}

export default App
