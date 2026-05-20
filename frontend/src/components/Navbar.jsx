function Navbar() {
  return (
    <nav className="bg-white shadow-sm px-24 py-4 flex items-center justify-between sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">
        FurniHome
      </h1>

      <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
        <li className="cursor-pointer hover:text-black">Home</li>
        <li className="cursor-pointer hover:text-black">Products</li>
        <li className="cursor-pointer hover:text-black">About</li>
        <li className="cursor-pointer hover:text-black">Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar