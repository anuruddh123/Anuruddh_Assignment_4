export default function ProductCard({ product, cart, setCart }) {

  const addToCart = () => {
    if (cart.find(i => i.id === product.id)) {
      alert("Item already added to the cart")
    } else {
      setCart([...cart, product])
    }
  }

  return (
    <div className="bg-white shadow-lg p-4 rounded-xl hover:scale-105 transition">
      <img src={product.image} className="h-40 mx-auto" />
      <h2 className="font-bold mt-2 line-clamp-1">{product.title}</h2>
      <p className="text-purple-600 font-bold">₹{product.price}</p>
      <button onClick={addToCart} className="bg-black text-white w-full py-2 rounded mt-2">
        Add to Cart
      </button>
    </div>
  )
}
