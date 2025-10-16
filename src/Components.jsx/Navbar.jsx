import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css";
import "./Components.css"
function Navbar(){
    let navigate = useNavigate()
    let useNavi = () =>{
        navigate("/login")
    }
    return <div>
        <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
    <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
      {/* Brand */}
      <h1 className="text-2xl font-bold text-blue-500">
        Varun's<span className="text-gray-800"></span>
      </h1>

      {/* Links */}
      <ul className="hidden md:flex space-x-8 font-medium text-gray-700">
        <Link to="/" className="hover:text-blue-500 cursor-pointer transition"> Home </Link>
        <Link to="/portfolio" className="hover:text-blue-500 cursor-pointer transition">Projects</Link>
        <Link to="/about" className="hover:text-blue-500 cursor-pointer transition">About</Link>
        <Link to="/dashboard" className="hover:text-blue-500 cursor-pointer transition">Dashboard</Link>
      </ul>

      {/* Auth Button */}
      <button onClick={useNavi} className="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition">
        Login
      </button>
    </div>

    {/* Mobile Menu */}
    <div className="md:hidden flex justify-center py-2 border-t text-gray-700 bg-gray-50">
      <ul className="flex gap-6 text-sm">
        <Link to="/" className="hover:text-blue-500 cursor-pointer transition"> Home </Link>
        <Link to="/portfolio" className="hover:text-blue-500 cursor-pointer transition">Portfolio</Link>
        <Link to="/about" className="hover:text-blue-500 cursor-pointer transition">About</Link>
        <Link to="/dashboard" className="hover:text-blue-500 cursor-pointer transition">Dashboard</Link>
      </ul>
    </div>
  </nav>
    </div>
}

export default Navbar