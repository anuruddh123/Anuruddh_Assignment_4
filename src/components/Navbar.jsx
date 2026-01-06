export default function Navbar({ cart, setOpen }) {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">🛍 FakeStore</h1>
      <button onClick={() => setOpen(true)} className="bg-purple-600 px-4 py-1 rounded">
        Cart ({cart.length})
      </button>
    </nav>
  )
}
