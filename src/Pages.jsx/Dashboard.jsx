import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { Auth } from "../Context";
import React from "react";
import "./Pages.css"
function Dashboard(){
  let setAuthentication = useContext(Auth)
    let navigate = useNavigate()
    let logoutBtn = () =>{
        localStorage.removeItem("auth")
        setAuthentication(false)
        navigate("/login")
    }
    return <div>
        <div className="page dashboard p-10 text-center">
    <h1 className="text-3xl font-bold mb-2">
      Welcome back, <span className="text-blue-500">Varun</span> 👋
    </h1>
    <p className="text-gray-600 mb-8">Here’s a quick overview of your activity</p>

    <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-1">Projects</h3>
        <p className="text-gray-600">5 Completed</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-1">Ongoing Tasks</h3>
        <p className="text-gray-600">2 Active</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow">
        <h3 className="text-lg font-semibold mb-1">Blog Posts</h3>
        <p className="text-gray-600">3 Published</p>
      </div>
    </div>

    <button onClick={logoutBtn} className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition">
      Logout
    </button>
  </div>
    </div>
}

export default React.memo(Dashboard)