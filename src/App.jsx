import { useState } from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import CartModal from "./components/CartModal"

export default function App() {
  const [cart, setCart] = useState([])
  const [open, setOpen] = useState(false)

  return (
    <>
      <Navbar cart={cart} setOpen={setOpen} />
      <Home cart={cart} setCart={setCart} />
      {open && <CartModal cart={cart} setCart={setCart} setOpen={setOpen} />}
    </>
  )
}
