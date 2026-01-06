import { useEffect, useState } from "react"
import axios from "axios"
import ProductCard from "../components/ProductCard"
import Loader from "../components/Loader"

export default function Home({ cart, setCart }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then(res => {
      setProducts(res.data)
      setLoading(false)
    })
  }, [])

  if (loading) return <Loader />

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      {products.map(p => (
        <ProductCard key={p.id} product={p} cart={cart} setCart={setCart} />
      ))}
    </div>
  )
}
