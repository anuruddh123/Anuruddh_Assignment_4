import { motion } from "framer-motion"

export default function CartModal({ cart, setCart, setOpen }) {

  const remove = id => setCart(cart.filter(i => i.id !== id))

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <motion.div initial={{scale:0}} animate={{scale:1}} className="bg-white w-[90%] md:w-[400px] p-4 rounded-xl">
        <h2 className="text-xl font-bold mb-3">Your Cart</h2>

        {cart.length === 0 && <p>No Items</p>}

        {cart.map(i => (
          <div key={i.id} className="flex justify-between items-center mb-2">
            <img src={i.image} className="h-10"/>
            <span className="text-sm line-clamp-1">{i.title}</span>
            <button onClick={()=>remove(i.id)} className="text-red-500">Remove</button>
          </div>
        ))}

        <button onClick={()=>setOpen(false)} className="bg-black text-white w-full mt-3 py-2 rounded">Close</button>
      </motion.div>
    </div>
  )
}
